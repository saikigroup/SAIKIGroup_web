export type Blok = { type: string; content: string };
const ENTITAS: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', '#39': "'", ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', nbsp: ' ', hellip: '…' };

/** Artikel dari admin tersimpan sebagai HTML. Ubah ke blok supaya tampil sama dengan artikel statis. */
export function keBlok(isi: string | Blok[]): Blok[] {
  if (typeof isi !== 'string') return isi;
  const blok: Blok[] = [];
  for (const m of isi.matchAll(/<(h2|h3|p|blockquote|ul|ol)(?:\s[^>]*)?>([\s\S]*?)<\/\1>|<hr\s*\/?>/gi)) {
    const tag = m[1]?.toLowerCase();
    if (!tag) { blok.push({ type: 'divider', content: '' }); continue; }
    if (tag === 'ul' || tag === 'ol') { blok.push({ type: 'list', content: m[0] }); continue; }
    const content = m[2].replace(/<[^>]*>/g, '').replace(/&(#?\w+);/g, (a, k: string) => ENTITAS[k] ?? a).trim();
    if (content) blok.push({ type: tag === 'blockquote' ? 'pullquote' : tag === 'p' ? 'paragraph' : 'heading', content });
  }
  return blok;
}
