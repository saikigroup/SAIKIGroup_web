import { JobSeekLanding } from '@/components/jobseek/JobSeekLanding';
import { isValidLocale } from '@/lib/i18n';
import { generatePageMetadata } from '@/lib/metadata';
import { getPageSeo } from '@/content/seo';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return generatePageMetadata('jobseek', locale);
}

export default async function JobSeekPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const schema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'JobSeek Studio', applicationCategory: 'BusinessApplication', operatingSystem: 'Windows', description: getPageSeo('jobseek', locale).description, inLanguage: locale, publisher: { '@type': 'Organization', name: 'SAIKI', url: 'https://www.saiki.id/' } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><JobSeekLanding key={locale} locale={locale} /></>;
}
