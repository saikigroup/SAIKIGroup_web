import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalizedPath, locales, type Locale } from '@/lib/i18n';
import { getAllProjectSlugs, getProjectDetail } from '@/content/projects';
import { jalurProyek, metaHalaman } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { rincian } from '@/content/rincian';
import { Adegan, Ajakan, Judul, Lembar } from '@/components/situs/Dasar';
import { IsiProyek } from '@/components/situs/IsiProyek';

type Props = { params: Promise<{ locale: string; slug: string }> };
export const generateStaticParams = () => getAllProjectSlugs().flatMap((slug) => locales.map((locale) => ({ locale, slug })));

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProjectDetail(slug, locale as Locale);
  return p ? metaHalaman(locale as Locale, { id: jalurProyek(slug, 'id'), en: jalurProyek(slug, 'en') }, `${p.title} | SAIKI`, p.overview) : {};
}

export default async function Halaman({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale, p = getProjectDetail(slug, locale);
  if (!p) notFound();
  const t = teks(locale), layanan = rincian('layanan', p.category);
  const berikut = p.nextProject && getProjectDetail(p.nextProject.slug, locale);
  return (
    <>
      <Adegan pose={layanan?.pose ?? 'tertutup'} tempat={layanan?.tempat === 'kiri' ? 'kiri' : 'kanan'}>
        <p className="asal"><Link href={getLocalizedPath('projects', locale)}>{t.proyek.kembali}</Link></p>
        <Judul sebagai="h1" kelas="kecil">{p.title}</Judul>
        <p className="lead" data-muncul>{p.subtitle}</p>
        <dl className="data">{[[t.proyek.layanan, t.kategori[p.category]], [t.proyek.bidang, p.industry], [t.proyek.tahun, p.year], [t.proyek.durasi, p.duration]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </Adegan>
      <Lembar>
        <p className="pembuka">{p.overview}</p>
        <IsiProyek bagian={p.sections} tantangan={t.proyek.tantangan} solusi={t.proyek.solusi} />
        <section className="bagian"><h2>{p.outcome.heading}</h2><p className="prosa">{p.outcome.body}</p></section>
        {berikut && <Link className="berikut" href={jalurProyek(berikut.slug, locale)}><span>{t.proyek.berikut}</span><strong>{berikut.title}</strong></Link>}
      </Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
