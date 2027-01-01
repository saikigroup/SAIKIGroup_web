import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { LAYANAN, rincian } from '@/content/rincian';
import { Adegan, Ajakan, DaftarSorot, Judul, Lembar } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('services', (await params).locale as Locale);

export default async function Halaman({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale).layanan;
  return (
    <>
      <Adegan pose={LAYANAN[0].pose}>
        <Judul sebagai="h1" kelas="sedang">{t.judul}</Judul>
        <p className="lead" data-muncul>{t.isi}</p>
        <DaftarSorot butir={LAYANAN.map((r) => ({ href: jalurRincian(r, locale), nama: r.nama.replace('SAIKI ', ''), isi: r.isi[locale].ringkas, pose: r.pose }))} />
      </Adegan>
      <Lembar>
        <section className="bagian">
          <h2>{t.pilih}</h2>
          <ul className="jajar besar">{t.peta.map(([situasi, kunci]) => { const r = rincian('layanan', kunci)!; return <li key={kunci}><Link href={jalurRincian(r, locale)}><strong>{situasi}</strong><span>{r.nama}</span></Link></li>; })}</ul>
        </section>
      </Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
