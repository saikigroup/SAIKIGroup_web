import Link from 'next/link';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { teksBeranda } from '@/content/beranda';
import { LAYANAN, rincian } from '@/content/rincian';
import { Ajakan, Babak, Judul, Lembar, Papan } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('services', (await params).locale as Locale);

export default async function Halaman({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale).layanan;
  return (
    <>
      <Babak nama="pembuka-layanan" kelas="terang" simbol="lambang">
        <div className="kepala-bagian"><Judul sebagai="h1">{t.judul}</Judul><p className="lead">{t.isi}</p></div>
        <Papan jenis="layanan" data={LAYANAN} locale={locale} tambahan={[{ href: getLocalizedPath('projects', locale), isi: teks(locale).tombol.semuaProyek }, { href: getLocalizedPath('contact', locale), isi: teksBeranda(locale).layanan.hubungi }]} />
      </Babak>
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
