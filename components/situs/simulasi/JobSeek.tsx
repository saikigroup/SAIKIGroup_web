'use client';

import { useEffect, useRef } from 'react';
import { PracticeLab } from '@/components/jobseek/sections/ProductWalkthrough';
import { initializePracticeOnly } from '@/components/jobseek/motion/native';
import type { Locale } from '@/lib/i18n';

/** Practice Lab yang sama persis dengan halaman demo JobSeek Studio, lengkap dengan logikanya. */
export function JobSeek({ locale }: { locale: Locale }) {
  const akar = useRef<HTMLDivElement>(null);
  useEffect(() => (akar.current ? initializePracticeOnly(akar.current, locale) : undefined), [locale]);
  return <div ref={akar} className="jobseek sim sim-js"><div data-practice-demo="true"><PracticeLab locale={locale} /></div></div>;
}
