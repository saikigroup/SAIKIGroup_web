import type { Metadata } from 'next';
import type { Rincian } from '@/content/rincian';
import { getLocalizedPath, type Locale } from './i18n';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://saiki.id';

/** Alamat halaman detail produk atau layanan. */
export const jalurRincian = (r: Pick<Rincian, 'jenis' | 'kunci'>, locale: Locale) =>
  getLocalizedPath(r.jenis === 'produk' ? `produk-${r.kunci}` : r.kunci, locale);

export const jalurProyek = (slug: string, locale: Locale) => `${getLocalizedPath('projects', locale)}/${slug}`;

/** Metadata dengan canonical dan hreflang untuk halaman yang isinya dari data. */
export function metaHalaman(locale: Locale, jalur: Partial<Record<Locale, string>>, title: string, description: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = (l: Locale) => `${BASE_URL}${jalur[l]}`;
  const languages: Record<string, string> = {};
  if (jalur.id) languages.id = languages['x-default'] = url('id');
  if (jalur.en) languages.en = url('en');
  const images = [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url(locale), languages },
    openGraph: { title, description, url: url(locale), siteName: 'SAIKI Group', locale: locale === 'id' ? 'id_ID' : 'en_US', type, images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0].url] },
  };
}

/** JSON-LD yang aman ditaruh di dalam <script>. */
export const jsonLd = (d: unknown) => ({ __html: JSON.stringify(d).replace(/</g, '\\u003c') });

/** JobSeek Studio punya tampilan sendiri, jadi kepala, kaki, dan potongan SAIKI tidak dipasang di sana. */
export const tanpaPotong = (p: string | null) => /^\/(id|en)\/jobseek-studio(\/|$)/.test(p ?? '');
