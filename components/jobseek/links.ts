import { getLocalizedPath, type Locale } from '@/lib/i18n';
export type JobSeekCTA = 'hero' | 'access' | 'final' | 'navigation';
export function jobseekContactHref(locale: Locale, cta: JobSeekCTA) {
  return `${getLocalizedPath('contact', locale)}?product=jobseek-studio&source=jobseek-studio&cta=${cta}`;
}
