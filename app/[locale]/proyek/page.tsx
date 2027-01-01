import type { Locale } from '@/lib/i18n';
import { getProjects } from '@/lib/content';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurProyek } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { Adegan, Ajakan, Judul, Lembar } from '@/components/situs/Dasar';
import { SaringProyek } from '@/components/situs/SaringProyek';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('projects', (await params).locale as Locale);

export default async function Proyek({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale);
  const butir = getProjects(locale).items.map((p) => ({ href: jalurProyek(p.slug, locale), kategori: p.category, judul: p.title, isi: p.excerpt, bidang: p.industry, tahun: p.year }));
  return (
    <>
      <Adegan pose="tertutup" tempat="kiri">
        <Judul sebagai="h1" kelas="sedang">{t.proyek.judul}</Judul>
        <p className="lead" data-muncul>{t.proyek.isi}</p>
      </Adegan>
      <Lembar><SaringProyek butir={butir} kategori={Object.entries(t.kategori)} semua={t.proyek.semua} label={t.proyek.saring} /></Lembar>
      <Ajakan locale={locale} />
    </>
  );
}
