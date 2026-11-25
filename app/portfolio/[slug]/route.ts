import { getSupabaseAdmin } from '@/lib/supabase';
import { PORTFOLIO_TABLE, validPortfolioSlug } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';
const headers = {
  'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive', 'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
};
const missing = () => new Response('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Portfolio tidak tersedia</title><body style="font:16px system-ui;padding:40px">Portfolio tidak tersedia.</body></html>', { status: 404, headers });
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c] || c));
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!validPortfolioSlug(slug)) return missing();
  const db = getSupabaseAdmin();
  if (!db) return new Response('Service unavailable', { status: 503, headers });
  const { data, error } = await db.from(PORTFOLIO_TABLE).select('title').eq('slug', slug).eq('published', true).maybeSingle();
  if (error) return new Response('Service unavailable', { status: 503, headers });
  if (!data) return missing();
  return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escapeHtml(data.title)}</title><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#fff}iframe{border:0;width:100%;height:100%;display:block}</style></head><body><iframe title="${escapeHtml(data.title)}" src="/portfolio/${slug}/preview" sandbox="allow-scripts" referrerpolicy="no-referrer" allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'"></iframe></body></html>`, { headers });
}
