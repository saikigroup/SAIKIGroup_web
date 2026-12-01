'use client';
import { useEffect } from 'react';
import type { Locale } from '@/lib/i18n';
import { initializeNative } from './native';

export function MotionController({ locale }: { locale: Locale }) {
  useEffect(() => {
    const root = document.getElementById('jobseek-landing');
    if (!root) return;
    const native = initializeNative(root, locale);
    let disposed = false;
    let cleanup: (() => void) | undefined;
    // Let static content and the critical illustration render before requesting the motion chunk.
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      import('./advanced').then(({ initializeAdvanced }) => {
        if (!disposed) cleanup = initializeAdvanced(root, native);
      }).catch(() => { /* Native gallery and controls remain available. */ });
    }, 150);
    return () => { disposed = true; window.clearTimeout(timer); cleanup?.(); native.destroy(); };
  }, [locale]);
  return null;
}
