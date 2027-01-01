'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { getLocalizedPath, switchLocale, type Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';
import { analytics } from '@/lib/analytics';
import { Lambang } from './Lambang';
import { Pencarian } from './Pencarian';
import { tanpaPotong } from '@/lib/jalur';

const URUT = ['pagi', 'siang', 'sore', 'malam'] as const;
const TAUTAN = [['beranda', 'home'], ['tentang', 'about'], ['produk', 'products'], ['layanan', 'services'], ['proyek', 'projects'], ['insights', 'insights']] as const;

export function Kepala({ locale }: { locale: Locale }) {
  const jalur = usePathname();
  return tanpaPotong(jalur) ? null : <Isi locale={locale} jalur={jalur ?? `/${locale}`} />;
}

function Isi({ locale, jalur }: { locale: Locale; jalur: string }) {
  const t = teks(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const lain: Locale = locale === 'id' ? 'en' : 'id';
  useEffect(() => { dialog.current?.close(); }, [jalur]);
  const bahasa = (
    <Link className="tautan bahasa" href={switchLocale(jalur, lain)} hrefLang={lain} lang={lain} aria-label={t.bahasaLain} onClick={() => analytics.languageSwitch(locale, lain)}>{t.bahasaPendek}</Link>
  );
  const daftar = TAUTAN.map(([k, r]) => <li key={k}><Link className="tautan" href={getLocalizedPath(r, locale)} aria-current={jalur === getLocalizedPath(r, locale) ? 'page' : undefined}>{t.nav[k]}</Link></li>);

  return (
    <header className="kepala">
      <a className="lewati" href="#isi">{t.lewati}</a>
      <Link className="merek" href={`/${locale}`} aria-label={t.keBeranda}><Lambang /><span>SAIKI</span></Link>
      <nav aria-label={t.menu} className="lebar"><ul>{daftar}</ul></nav>
      <div className="alat">
        <Jam locale={locale} />
        <Pencarian locale={locale} />
        {bahasa}
        <Link className="tombol kecil lebar" href={getLocalizedPath('contact', locale)}>{t.nav.kontak}</Link>
        <button type="button" className="tautan sempit" onClick={() => dialog.current?.showModal()}>{t.menu}</button>
      </div>
      <dialog ref={dialog} className="menu" aria-label={t.menu} onClick={(e) => { if ((e.target as Element).closest('a')) dialog.current?.close(); }}>
        <div className="menu-atas"><span className="merek"><Lambang /><span>SAIKI</span></span><button type="button" className="tautan" onClick={() => dialog.current?.close()}>{t.tutup}</button></div>
        <ul>{daftar}<li><Link className="tautan" href={getLocalizedPath('contact', locale)}>{t.nav.kontak}</Link></li></ul>
      </dialog>
    </header>
  );
}

/** Jam Jakarta. Cahaya situs mengikuti jam ini, dan bisa diganti dengan diketuk. */
function Jam({ locale }: { locale: Locale }) {
  const t = teks(locale);
  const [jam, setJam] = useState('');
  const [pilihan, setPilihan] = useState<(typeof URUT)[number] | null>(null);
  useEffect(() => {
    const baca = () => setJam(new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).format(new Date()));
    baca();
    const i = setInterval(baca, 15000);
    return () => clearInterval(i);
  }, []);
  const ganti = () => {
    const akar = document.documentElement;
    const b = URUT[(URUT.indexOf(akar.dataset.waktu as (typeof URUT)[number]) + 1) % 4];
    akar.dataset.waktu = b;
    setPilihan(b);
    try { sessionStorage.setItem('waktu', b); } catch { /* penyimpanan ditutup */ }
  };
  return <button type="button" className="tautan jam" onClick={ganti} title={t.jam} aria-label={`${t.jam}. Jakarta ${jam}`}>{pilihan ? t.waktu[pilihan] : `Jakarta ${jam}`}</button>;
}
