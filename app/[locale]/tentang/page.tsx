import type { Locale } from '@/lib/i18n';
import { generatePageMetadata } from '@/lib/metadata';
import { teks } from '@/content/antarmuka';
import { Adegan, Ajakan, Babak, Huruf, Judul, Lembar } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('about', (await params).locale as Locale);

export default async function Tentang({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale).tentang;
  return (
    <>
      <Adegan pose="lambang">
        <Judul sebagai="h1">{t.judul}</Judul>
        <p className="lead">{t.isi}</p>
      </Adegan>
      <Lembar>
        <p className="pembuka">{t.cerita[0]}</p>
        <p className="pembuka lanjut">{t.cerita[1]}</p>
      </Lembar>
      <Babak nama="lima" kelas="gelap" bebas>
        <Huruf />
        <div className="bawah"><Judul>{t.potongJudul}</Judul><p className="lead">{t.potongIsi}</p></div>
      </Babak>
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
