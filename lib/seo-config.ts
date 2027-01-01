import { cache } from 'react';
import { getSupabaseAdmin, TABLES } from './supabase';
import { seoData } from '@/content/seo';
import { ALAMAT } from './alamat';
import type { Locale } from './i18n';

// ----- Types -----

export interface SeoPageData {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  keywords?: string[];
}

export interface SeoGlobal {
  siteName: string;
  siteUrl: string;
  defaultDescription: string;
  ogImage: string;
  favicon: string;
}

export interface SeoVerification {
  google: string;
  bing: string;
}

export interface SeoOrganization {
  name: string;
  email: string;
  phone: string;
  logo: string;
  socialLinks: string[];
}

export interface SeoRobots {
  disallow: string[];
}

export interface SeoConfig {
  global: SeoGlobal;
  verification: SeoVerification;
  organization: SeoOrganization;
  pages: Record<string, Record<string, SeoPageData>>;
  robots: SeoRobots;
}

// ----- Defaults (matches current static config) -----

export const defaultSeoConfig: SeoConfig = {
  global: {
    siteName: 'SAIKI Group',
    siteUrl: ALAMAT,
    defaultDescription: 'SAIKI membangun software, merancang brand, mendampingi karier, dan menjalankan empat produk digital: CargoGrid, JobSeek Studio, apick, dan LulusCPNS.',
    ogImage: '/og-image.png',
    favicon: '/favicon.svg',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
  },
  organization: {
    name: 'SAIKI Group',
    email: 'info@saiki.id',
    phone: '+6287788980088',
    logo: '/images/logo.svg',
    socialLinks: [],
  },
  pages: Object.fromEntries(
    Object.entries(seoData).map(([page, locales]) => [
      page,
      Object.fromEntries(
        Object.entries(locales).map(([locale, data]) => [locale, data])
      ),
    ])
  ),
  robots: {
    disallow: ['/api/', '/admin/'],
  },
};

/** Isi admin menimpa bawaan per kolom, jadi kolom yang kosong tetap memakai teks bawaan. */
export function gabungSeo(db: Partial<SeoConfig> = {}): SeoConfig {
  const terisi = (o: object = {}) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== '' && !(Array.isArray(v) && !v.length)));
  const pages: SeoConfig['pages'] = {};
  for (const page of new Set([...Object.keys(defaultSeoConfig.pages), ...Object.keys(db.pages ?? {})])) {
    pages[page] = {};
    for (const locale of ['id', 'en']) pages[page][locale] = { ...defaultSeoConfig.pages[page]?.[locale], ...terisi(db.pages?.[page]?.[locale]) } as SeoPageData;
  }
  return {
    global: { ...defaultSeoConfig.global, ...db.global },
    verification: { ...defaultSeoConfig.verification, ...terisi(db.verification) },
    organization: { ...defaultSeoConfig.organization, ...db.organization },
    pages,
    robots: { ...defaultSeoConfig.robots, ...db.robots },
  };
}

/**
 * Konfigurasi SEO dari Supabase, diambil sekali tiap render.
 * Tidak disimpan di memori server, karena halaman statis yang dibuat ulang setelah admin
 * menyimpan bisa ikut membekukan isi yang lama.
 */
export const getSeoConfig = cache(async (): Promise<SeoConfig> => {
  const supabase = getSupabaseAdmin();
  if (!supabase) return defaultSeoConfig;
  try {
    const { data, error } = await supabase.from(TABLES.SEO_CONFIG).select('config').eq('id', 1).single();
    return error || !data?.config ? defaultSeoConfig : gabungSeo(data.config as Partial<SeoConfig>);
  } catch {
    return defaultSeoConfig;
  }
});

/**
 * Get SEO data for a specific page & locale from the config.
 */
export async function getPageSeoFromConfig(
  page: string,
  locale: Locale
): Promise<SeoPageData> {
  const config = await getSeoConfig();
  return (
    config.pages[page]?.[locale] ??
    config.pages.home?.[locale] ??
    defaultSeoConfig.pages.home[locale]
  );
}
