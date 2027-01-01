'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';

type Hasil = { title: string; description: string; url: string };

export function Pencarian({ locale }: { locale: Locale }) {
  const t = teks(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [kata, setKata] = useState('');
  const [hasil, setHasil] = useState<{ kata: string; daftar: Hasil[] }>({ kata: '', daftar: [] });

  useEffect(() => {
    const tekan = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); dialog.current?.showModal(); } };
    addEventListener('keydown', tekan);
    return () => removeEventListener('keydown', tekan);
  }, []);
  useEffect(() => {
    const q = kata.trim();
    if (q.length < 2) return;
    const batal = new AbortController();
    const i = setTimeout(async () => {
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}&locale=${locale}`, { signal: batal.signal });
        const d = await r.json();
        setHasil({ kata: q, daftar: d.results ?? [] });
      } catch { /* dibatalkan atau luring */ }
    }, 220);
    return () => { clearTimeout(i); batal.abort(); };
  }, [kata, locale]);

  const q = kata.trim(), siap = q.length >= 2 && hasil.kata === q;
  return (
    <>
      <button type="button" className="tautan" onClick={() => dialog.current?.showModal()}>{t.cari}</button>
      <dialog ref={dialog} className="menu cari" aria-label={t.cari} onClick={(e) => { if (e.target === dialog.current || (e.target as Element).closest('a')) dialog.current?.close(); }}>
        <div className="menu-atas"><label htmlFor="cari-kata">{t.cariPetunjuk}</label><button type="button" className="tautan" onClick={() => dialog.current?.close()}>{t.tutup}</button></div>
        <input id="cari-kata" type="search" value={kata} onChange={(e) => setKata(e.target.value)} autoComplete="off" />
        <div aria-live="polite">
          {siap && hasil.daftar.length === 0 && <p>{t.cariKosong}</p>}
          {siap && <ul className="hasil">{hasil.daftar.map((h) => <li key={h.url}><Link href={h.url}><strong>{h.title}</strong><span>{h.description}</span></Link></li>)}</ul>}
        </div>
      </dialog>
    </>
  );
}
