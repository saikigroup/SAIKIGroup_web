import { alamatUtama } from '@/lib/alamat';
import { MetadataRoute } from 'next';
import { getSeoConfig } from '@/lib/seo-config';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const config = await getSeoConfig();
  const baseUrl = alamatUtama(config.global.siteUrl);
  const disallow = config.robots.disallow.length > 0
    ? config.robots.disallow
    : ['/api/', '/admin/'];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
