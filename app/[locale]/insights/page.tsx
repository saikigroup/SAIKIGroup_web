import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getArticles } from '@/lib/articles';
import { generatePageMetadata } from '@/lib/metadata';
import { teks } from '@/content/antarmuka';
import { Adegan, Ajakan, Judul, Lembar } from '@/components/situs/Dasar';

type Props = { params: Promise<{ locale: string }> };
/** Artikel baru dari admin tampil tanpa deploy ulang. */
export const revalidate = 60;
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('insights', (await params).locale as Locale);

export default async function Insights({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale).insights;
  const artikel = await getArticles(locale);
  return (
    <>
      <Adegan pose="buku" tempat="bawah">
        <Judul sebagai="h1">{t.judul}</Judul>
        <p className="lead" data-muncul>{t.isi}</p>
      </Adegan>
      <Lembar>
        <ul className="proyek">{artikel.map((a) => <li key={a.slug}><Link href={`/${locale}/insights/${a.slug}`}><h2>{a.title}</h2><p>{a.excerpt}</p><p className="kecil">{a.category}, {a.date}, {a.readTime}</p></Link></li>)}</ul>
      </Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
