'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import { switchLocale, type Locale } from '@/lib/i18n';
import { analytics } from '@/lib/analytics';

interface LanguageSwitchProps {
  locale: Locale;
  className?: string;
}

export function LanguageSwitch(props: LanguageSwitchProps) {
  return <Suspense fallback={<LanguageSwitchLinks {...props} query="" />}><LanguageSwitchWithQuery {...props} /></Suspense>;
}

function LanguageSwitchWithQuery(props: LanguageSwitchProps) {
  const query = useSearchParams().toString();
  return <LanguageSwitchLinks {...props} query={query ? `?${query}` : ''} />;
}

function LanguageSwitchLinks({ locale, className = '', query }: LanguageSwitchProps & { query: string }) {
  const pathname = usePathname();
  const router = useRouter();
  function handleLanguage(event: React.MouseEvent<HTMLAnchorElement>, target: Locale) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (target === locale) return;
    analytics.languageSwitch(locale, target);
    router.push(switchLocale(pathname, target) + window.location.search + window.location.hash);
  }

  return (
    <div
      className={`inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm border border-border-subtle/30 ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <Link
        href={(locale === 'id' ? pathname : switchLocale(pathname, 'id')) + query}
        onClick={(event) => handleLanguage(event, 'id')}
        className={`
          relative px-3.5 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-all duration-300
          ${locale === 'id'
            ? 'bg-brand-teal text-white shadow-sm'
            : 'text-text-secondary hover:text-brand-teal'
          }
        `}
        aria-current={locale === 'id' ? 'true' : undefined}
        aria-label="Bahasa Indonesia"
      >
        ID
      </Link>
      <Link
        href={(locale === 'en' ? pathname : switchLocale(pathname, 'en')) + query}
        onClick={(event) => handleLanguage(event, 'en')}
        className={`
          relative px-3.5 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-all duration-300
          ${locale === 'en'
            ? 'bg-brand-teal text-white shadow-sm'
            : 'text-text-secondary hover:text-brand-teal'
          }
        `}
        aria-current={locale === 'en' ? 'true' : undefined}
        aria-label="English"
      >
        EN
      </Link>
    </div>
  );
}
