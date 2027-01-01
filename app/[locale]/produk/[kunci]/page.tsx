import { notFound } from 'next/navigation';
import type { Locale } from '@/lib/i18n';
import { PRODUK, rincian } from '@/content/rincian';
import { jalurRincian, metaHalaman } from '@/lib/jalur';
import { HURUF_PRODUK } from '@/components/situs/hurufProduk';
import { Rincian } from '@/components/situs/Rincian';

type Props = { params: Promise<{ locale: string; kunci: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUK.map((r) => ({ kunci: r.kunci }));

export async function generateMetadata({ params }: Props) {
  const { locale: l, kunci } = await params;
  const locale = l as Locale, r = rincian('produk', kunci);
  if (!r) return {};
  return metaHalaman(locale, { id: jalurRincian(r, 'id'), en: jalurRincian(r, 'en') }, r.isi[locale].meta.title, r.isi[locale].meta.description);
}

export default async function Halaman({ params }: Props) {
  const { locale, kunci } = await params;
  const r = rincian('produk', kunci);
  if (!r) notFound();
  return <Rincian huruf={HURUF_PRODUK[r.kunci]} data={r} locale={locale as Locale} />;
}
