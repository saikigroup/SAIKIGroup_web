import Link from 'next/link';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { getProjects } from '@/lib/content';
import { getArticles } from '@/lib/articles';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurProyek, jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { LAYANAN, PRODUK } from '@/content/rincian';
import { Adegan, Ajakan, DaftarSorot, Judul, Tombol } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
export const revalidate = 60;
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('home', (await params).locale as Locale);

const PILIHAN = ['logistics-backbone-system', 'brand-identity-fintech-startup', 'custom-erp-distributor-fmcg', 'business-process-optimization'];

export default async function Beranda({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale);
  const artikel = (await getArticles(locale)).slice(0, 3);
  const proyek = PILIHAN.slice(0, 3).flatMap((s) => getProjects(locale).items.filter((p) => p.slug === s));

  return (
    <>
      <Adegan pose="jampasir">
        <Judul sebagai="h1">{t.beranda.judul}</Judul>
        <p className="lead" data-muncul>{t.beranda.isi}</p>
        <div className="aksi"><Tombol href={getLocalizedPath('contact', locale)}>{t.tombol.kontak}</Tombol><Tombol garis href={getLocalizedPath('products', locale)}>{t.tombol.produk}</Tombol></div>
      </Adegan>

      {PRODUK.map((r) => (
        <Adegan key={r.kunci} pose={r.pose} tempat={r.tempat}>
          <Judul kelas="nama">{r.nama}</Judul>
          <p className="lead" data-muncul>{r.isi[locale].judul}</p>
          <p data-muncul>{r.isi[locale].ringkas}</p>
          <div className="aksi"><Tombol href={jalurRincian(r, locale)}>{`${t.tombol.lihat} ${r.nama}`}</Tombol></div>
        </Adegan>
      ))}

      <Adegan pose="tiga" tempat="bawah">
        <Judul>{t.beranda.layanan.judul}</Judul>
        <p className="lead" data-muncul>{t.beranda.layanan.isi}</p>
        <DaftarSorot butir={LAYANAN.map((r) => ({ href: jalurRincian(r, locale), nama: r.nama.replace('SAIKI ', ''), isi: r.isi[locale].ringkas }))} />
      </Adegan>

      <Adegan pose="tertutup" tempat="kiri">
        <Judul kelas="sedang">{t.beranda.proyek.judul}</Judul>
        <p className="lead" data-muncul>{t.beranda.proyek.isi}</p>
        <ul className="jajar">{proyek.map((p) => <li key={p.slug}><Link href={jalurProyek(p.slug, locale)}><strong>{p.title}</strong><span>{p.industry}</span></Link></li>)}</ul>
        <div className="aksi"><Tombol garis href={getLocalizedPath('projects', locale)}>{t.tombol.semuaProyek}</Tombol></div>
      </Adegan>

      <Adegan pose="gantung" tempat="atas">
        <Judul kelas="sedang">{t.beranda.insights.judul}</Judul>
        <p className="lead" data-muncul>{t.beranda.insights.isi}</p>
        <ul className="jajar">{artikel.map((a) => <li key={a.slug}><Link href={`/${locale}/insights/${a.slug}`}><strong>{a.title}</strong><span>{a.category}, {a.readTime}</span></Link></li>)}</ul>
        <div className="aksi"><Tombol garis href={getLocalizedPath('insights', locale)}>{t.tombol.semuaInsights}</Tombol></div>
      </Adegan>

      <Ajakan locale={locale} />
    </>
  );
}
