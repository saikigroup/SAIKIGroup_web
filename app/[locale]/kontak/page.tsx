import type { Locale } from '@/lib/i18n';
import { getPreselectedCategory } from '@/lib/inquiry-categories';
import { generatePageMetadata } from '@/lib/metadata';
import { teks } from '@/content/antarmuka';
import { Judul, Tombol, WA } from '@/components/situs/Dasar';
import { FormKontak } from '@/components/situs/FormKontak';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ product?: string | string[] }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('contact', (await params).locale as Locale);

export default async function Kontak({ params, searchParams }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale);
  const kategori = getPreselectedCategory((await searchParams).product);
  return (
    <div className="kontak">
      <section className="kontak-kiri" data-pose="simpul" data-tempat="sudut">
        <div className="isi">
          <Judul sebagai="h1" kelas="sedang">{t.kontak.judul}</Judul>
          <p className="lead" data-muncul>{t.kontak.isi}</p>
        </div>
      </section>
      <section className="kontak-kanan" aria-label={t.kontak.form}>
        <FormKontak key={`${locale}:${kategori}`} locale={locale} kategori={kategori} />
        <div className="kontak-info">
          <div><h2>{t.kontak.setelah}</h2><ol>{t.kontak.langkah.map((x) => <li key={x}>{x}</li>)}</ol></div>
          <div><h2>{t.kontak.lain}</h2><div className="aksi"><Tombol href={WA} garis>{t.tombol.wa}</Tombol><Tombol href="mailto:info@saiki.id" garis>info@saiki.id</Tombol></div></div>
        </div>
      </section>
    </div>
  );
}
