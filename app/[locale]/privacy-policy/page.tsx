import type { Locale } from '@/lib/i18n';
import { getLegal } from '@/lib/content';
import { generatePageMetadata } from '@/lib/metadata';
import { Legal } from '@/components/situs/Legal';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('privacy', (await params).locale as Locale);

export default async function Halaman({ params }: Props) {
  return <Legal t={getLegal((await params).locale as Locale).privacy} />;
}
