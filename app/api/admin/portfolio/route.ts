import { NextRequest, NextResponse } from 'next/server';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { getSupabaseAdmin } from '@/lib/supabase';
import { MAX_PORTFOLIO_BYTES, PORTFOLIO_BUCKET, PORTFOLIO_TABLE, validPortfolioPath, validPortfolioSlug } from '@/lib/portfolio';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store' };
const fail = (error: string, status = 400) => NextResponse.json({ success: false, error }, { status, headers });
const ok = (data: unknown) => NextResponse.json({ success: true, data }, { headers });
function authorized(req: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;
  const supplied = req.headers.get('x-admin-password');
  if (!expected || !supplied) return false;
  const a = Buffer.from(expected), b = Buffer.from(supplied);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  if (!authorized(req)) return fail('Unauthorized', 401);
  const db = getSupabaseAdmin();
  if (!db) return fail('Supabase not configured', 503);
  const { data, error } = await db.from(PORTFOLIO_TABLE).select('*').order('updated_at', { ascending: false });
  if (error) return fail('Gagal mengambil portfolio. Pastikan SQL setup sudah dijalankan.', 500);
  return ok(data);
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) return fail('Unauthorized', 401);
  const db = getSupabaseAdmin();
  if (!db) return fail('Supabase not configured', 503);
  try {
    const body = await req.json();
    const { slug, action } = body;
    if (!validPortfolioSlug(slug)) return fail('Slug tidak valid. Gunakan huruf kecil, angka, atau tanda hubung.');
    const { data: current, error: readError } = await db.from(PORTFOLIO_TABLE).select('*').eq('slug', slug).maybeSingle();
    if (readError) return fail('Database portfolio belum siap.', 500);
    // Optimistic concurrency prevents overwriting changes made in a different tab.
    if ((current?.updated_at ?? null) !== (body.expected_updated_at ?? null)) return fail('Slug sudah digunakan atau data telah berubah. Refresh lalu coba lagi.', 409);
    const storage = db.storage.from(PORTFOLIO_BUCKET);
    if (action === 'prepare') {
      if (typeof body.filename !== 'string' || body.filename.length > 255 || !/\.html?$/i.test(body.filename)) return fail('Pilih file .html atau .htm.');
      if (!Number.isInteger(body.size_bytes) || body.size_bytes < 1 || body.size_bytes > MAX_PORTFOLIO_BYTES) return fail('Ukuran file maksimal 20 MiB.');
      const path = `${slug}/${randomUUID()}.html`;
      const { data, error } = await storage.createSignedUploadUrl(path, { upsert: false });
      if (error || !data) return fail('Gagal menyiapkan upload. Pastikan bucket portfolio-html tersedia.', 500);
      return ok({ path, token: data.token });
    }
    if (action !== 'save') return fail('Aksi tidak valid.');
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const client_name = typeof body.client_name === 'string' ? body.client_name.trim() : '';
    if (!title || title.length > 160 || client_name.length > 160 || typeof body.published !== 'boolean') return fail('Periksa judul, nama client, dan status publikasi.');
    let fileFields = {};
    const path = body.object_path;
    if (path !== undefined) {
      if (!validPortfolioPath(slug, path) || path === current?.object_path || typeof body.filename !== 'string' || body.filename.length > 255 || !/\.html?$/i.test(body.filename)) return fail('File upload tidak valid.');
      const { data: blob, error } = await storage.download(path);
      if (error || !blob || blob.size < 1 || blob.size > MAX_PORTFOLIO_BYTES) return fail('File belum berhasil diunggah atau ukurannya tidak valid.');
      const prefix = await blob.slice(0, 8192).text();
      if (!/<(?:!doctype\s+html|html(?:\s|>)|head(?:\s|>)|body(?:\s|>))/i.test(prefix)) return fail('File harus berupa dokumen HTML.');
      fileFields = { object_path: path, filename: body.filename, size_bytes: blob.size };
    } else if (!current) return fail('File HTML wajib diunggah untuk portfolio baru.');
    const values = { title, client_name, published: body.published, updated_at: new Date().toISOString(), ...fileFields };
    const result = current
      ? await db.from(PORTFOLIO_TABLE).update(values).eq('slug', slug).eq('updated_at', current.updated_at).select('*').maybeSingle()
      : await db.from(PORTFOLIO_TABLE).insert({ slug, ...values }).select('*').single();
    if (result.error || !result.data) return fail('Gagal menyimpan. Slug mungkin sudah digunakan atau data telah berubah.', 409);
    // Never remove the old object until the new version is committed.
    if (current && path && path !== current.object_path) {
      const { error } = await storage.remove([current.object_path]);
      if (error) console.warn('Portfolio old object cleanup failed:', current.object_path);
    }
    return ok(result.data);
  } catch (err) {
    console.error('Portfolio save:', err);
    return fail('Gagal memproses permintaan.', 500);
  }
}

export async function DELETE(req: NextRequest) {
  if (!authorized(req)) return fail('Unauthorized', 401);
  const db = getSupabaseAdmin();
  if (!db) return fail('Supabase not configured', 503);
  try {
    const { slug, expected_updated_at } = await req.json();
    if (!validPortfolioSlug(slug) || typeof expected_updated_at !== 'string') return fail('Data tidak valid.');
    const { data, error } = await db.from(PORTFOLIO_TABLE).delete().eq('slug', slug).eq('updated_at', expected_updated_at).select('object_path').maybeSingle();
    if (error || !data) return fail('Gagal menghapus. Refresh data lalu coba lagi.', 409);
    const cleanup = await db.storage.from(PORTFOLIO_BUCKET).remove([data.object_path]);
    return ok({ warning: cleanup.error ? 'Link sudah dinonaktifkan, tetapi file storage perlu dibersihkan manual.' : null });
  } catch { return fail('Gagal menghapus portfolio.', 500); }
}
