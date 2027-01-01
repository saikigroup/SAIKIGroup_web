import Link from 'next/link';
import type { Metadata } from 'next';
import { ALAMAT } from '@/lib/alamat';
import { redirect } from 'next/navigation';
import { articleSlugMap, isValidLocale, type Locale } from '@/lib/i18n';
import { findArticleByTranslationSlug, getArticle, getArticles, type ArticleData } from '@/lib/articles';
import { jsonLd, metaHalaman } from '@/lib/jalur';
import { keBlok } from '@/lib/artikel-blok';
import { teks } from '@/content/antarmuka';
import { Adegan, Ajakan, Judul, Lembar } from '@/components/situs/Dasar';
import { Bagikan } from '@/components/situs/Bagikan';

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  const [id, en] = await Promise.all([getArticles('id'), getArticles('en')]);
  return [...id.map((a) => ({ locale: 'id', slug: a.slug })), ...en.map((a) => ({ locale: 'en', slug: a.slug }))];
}

/** Alamat artikel yang sama di kedua bahasa. Versi lain hanya disebut kalau memang ada. */
function jalur(a: ArticleData, locale: Locale): Partial<Record<Locale, string>> {
  const lain: Locale = locale === 'id' ? 'en' : 'id';
  const pasangan = a.translationSlug ?? articleSlugMap.find((m) => m[locale] === a.slug)?.[lain];
  return { [locale]: `/${locale}/insights/${a.slug}`, ...(pasangan ? { [lain]: `/${lain}/insights/${pasangan}` } : {}) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale, a = await getArticle(slug, locale);
  if (!a) return {};
  return { ...metaHalaman(locale, jalur(a, locale), a.seo?.metaTitle || `${a.title} | SAIKI Insights`, a.seo?.metaDescription || a.excerpt, 'article'), keywords: a.seo?.keywords };
}

export default async function Artikel({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale: Locale = isValidLocale(l) ? l : 'id';
  const a = await getArticle(slug, locale);
  if (!a) {
    const lain = articleSlugMap.find((m) => m.id === slug || m.en === slug)?.[locale] ?? (await findArticleByTranslationSlug(slug, locale));
    redirect(`/${locale}/insights${lain ? `/${lain}` : ''}`);
  }
  const t = teks(locale).insights;
  const terkait = (await getArticles(locale)).filter((x) => x.slug !== slug).sort((x, y) => +(y.categoryKey === a.categoryKey) - +(x.categoryKey === a.categoryKey)).slice(0, 3);
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt, datePublished: a.date, inLanguage: locale, image: `${ALAMAT}/og-image.png`, mainEntityOfPage: `${ALAMAT}${jalur(a, locale)[locale]}`, author: { '@type': 'Organization', name: 'SAIKI Group', url: ALAMAT }, publisher: { '@type': 'Organization', name: 'SAIKI Group' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Adegan pose="buku">
        <p className="asal"><Link href={`/${locale}/insights`}>{t.kembali}</Link></p>
        <Judul sebagai="h1" kelas="kecil">{a.title}</Judul>
        <p className="lead">{a.excerpt}</p>
        <p className="kecil">{a.category}, {a.date}, {a.readTime}</p>
      </Adegan>
      <Lembar>
        <article className="artikel">
          {keBlok(a.body).map((b, i) => {
            switch (b.type) {
              case 'heading': return <h2 key={i}>{b.content}</h2>;
              case 'pullquote': return <blockquote key={i}><p>{b.content}</p></blockquote>;
              case 'list': return <div key={i} dangerouslySetInnerHTML={{ __html: b.content }} />;
              case 'divider': return <hr key={i} />;
              default: return <p key={i}>{b.content}</p>;
            }
          })}
          <Bagikan label={t.bagikan} tersalin={t.tersalin} />
        </article>
        {terkait.length > 0 && <section className="bagian"><h2>{t.lain}</h2><ul className="jajar">{terkait.map((x) => <li key={x.slug}><Link href={`/${locale}/insights/${x.slug}`}><strong>{x.title}</strong><span>{x.category}, {x.readTime}</span></Link></li>)}</ul></section>}
      </Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
