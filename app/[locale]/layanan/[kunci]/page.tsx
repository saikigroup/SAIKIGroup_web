import { notFound } from 'next/navigation';
import type { Locale } from '@/lib/i18n';
import { LAYANAN, rincian } from '@/content/rincian';
import { jalurRincian } from '@/lib/jalur';
import { generatePageMetadata } from '@/lib/metadata';
import { Rincian } from '@/components/situs/Rincian';

type Props = { params: Promise<{ locale: string; kunci: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => LAYANAN.map((r) => ({ kunci: r.kunci }));

export async function generateMetadata({ params }: Props) {
  const { locale: l, kunci } = await params;
  const locale = l as Locale, r = rincian('layanan', kunci);
  if (!r) return {};
  return generatePageMetadata(r.kunci, locale, { id: jalurRincian(r, 'id'), en: jalurRincian(r, 'en') });
}

export default async function Halaman({ params }: Props) {
  const { locale, kunci } = await params;
  const r = rincian('layanan', kunci);
  if (!r) notFound();
  return <Rincian data={r} locale={locale as Locale} />;
}
