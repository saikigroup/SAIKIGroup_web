'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import type { Locale } from '@/lib/i18n';
import './styles/product-header.css';

type View = 'landing' | 'pricing' | 'demo' | 'checkout';

export function JobSeekHeader({ locale, view, subscriptionEnabled }: { locale: Locale; view: View; subscriptionEnabled: boolean }) {
  const id = locale === 'id';
  const root = `/${locale}/jobseek-studio`;
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const resize = () => { if (desktop.matches && menu.current) menu.current.open = false; };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      desktop.removeEventListener('change', resize);
    };
  }, []);
  const links = [
    { href: view === 'landing' ? '#discovery' : root, label: view === 'landing' ? (id ? 'Fitur' : 'Features') : (id ? 'Produk' : 'Product'), current: false },
    { href: root + '/demo', label: id ? 'Simulasi' : 'Demo', current: view === 'demo' },
    ...(subscriptionEnabled ? [{ href: root + '/pricing', label: id ? 'Paket' : 'Pricing', current: view === 'pricing' || view === 'checkout' }] : []),
  ];
  const navigation = (mobile: boolean) => <>
    {links.map(link => <Link key={link.href} href={link.href} aria-current={link.current ? 'page' : undefined} onClick={mobile ? close : undefined}>{link.label}</Link>)}
    <div className="js-product-language" onClick={mobile ? close : undefined}><LanguageSwitch locale={locale} className="nav-language" /></div>
  </>;
  return <header className="js-product-header" data-jobseek-header="true">
    <Link href={view === 'landing' ? '#top' : root} className="js-product-brand" aria-label="JobSeek Studio" onClick={close}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/jobseek/brand/wordmark-dark.svg" alt="JobSeek Studio" width={200} height={50} />
    </Link>
    <nav className="js-product-desktop" aria-label={id ? 'Navigasi produk' : 'Product navigation'}>{navigation(false)}</nav>
    <details ref={menu} className="js-product-mobile">
      <summary aria-label={id ? 'Menu navigasi' : 'Navigation menu'}>
        <Menu className="js-menu-open" size={24} aria-hidden="true" />
        <X className="js-menu-close" size={24} aria-hidden="true" />
      </summary>
      <nav className="js-product-panel" aria-label={id ? 'Navigasi mobile' : 'Mobile navigation'}>{navigation(true)}</nav>
    </details>
  </header>;
}
