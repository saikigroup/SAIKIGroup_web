/**
 * Alamat utama situs. saiki.id mengalihkan pengunjung ke www.saiki.id, jadi canonical,
 * hreflang, sitemap, dan data terstruktur harus langsung menyebut alamat www.
 */
export const alamatUtama = (alamat?: string | null) =>
  (alamat || process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saiki.id').replace(/\/+$/, '').replace(/^https?:\/\/saiki\.id$/, 'https://www.saiki.id');

export const ALAMAT = alamatUtama();
