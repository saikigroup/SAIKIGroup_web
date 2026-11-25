import { getSupabaseAdmin } from '@/lib/supabase';
import { PORTFOLIO_BUCKET, PORTFOLIO_TABLE, validPortfolioSlug } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';
// Enforce isolation even if someone opens the raw preview URL directly.
// Inline JS/CSS and embedded assets are allowed. No same-origin privileges or API requests.
const headers = {
  'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive', 'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy': "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'none'; object-src 'none'; frame-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'",
};
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const missing = () => new Response('Portfolio tidak tersedia.', { status: 404, headers });
  if (!validPortfolioSlug(slug)) return missing();
  const db = getSupabaseAdmin();
  if (!db) return new Response('Service unavailable', { status: 503, headers });
  const { data, error } = await db.from(PORTFOLIO_TABLE).select('object_path').eq('slug', slug).eq('published', true).maybeSingle();
  if (error) return new Response('Service unavailable', { status: 503, headers });
  if (!data) return missing();
  const { data: blob, error: downloadError } = await db.storage.from(PORTFOLIO_BUCKET).download(data.object_path);
  if (downloadError || !blob) return new Response('Preview unavailable', { status: 503, headers });
  return new Response(blob.stream(), { headers });
}
