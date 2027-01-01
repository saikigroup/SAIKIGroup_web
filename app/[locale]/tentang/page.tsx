import type { Locale } from '@/lib/i18n';
import { generatePageMetadata } from '@/lib/metadata';
import { teks } from '@/content/antarmuka';
import { Adegan, Ajakan, Judul, Lembar } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('about', (await params).locale as Locale);

export default async function Tentang({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale).tentang;
  return (
    <>
      <Adegan pose="lambang">
        <Judul sebagai="h1">{t.judul}</Judul>
        <p className="lead" data-muncul>{t.isi}</p>
      </Adegan>
      <Lembar>
        <p className="pembuka">{t.cerita[0]}</p>
        <p className="pembuka lanjut">{t.cerita[1]}</p>
      </Lembar>
      <Adegan pose="kata" tempat="atas" kelas="depan">
        <Judul>{t.kainJudul}</Judul>
        <p className="lead" data-muncul>{t.kainIsi}</p>
      </Adegan>
      <Lembar>
        <section className="bagian">
          <h2>{t.prinsipJudul}</h2>
          <dl className="fitur">{t.prinsip.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </section>
      </Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
