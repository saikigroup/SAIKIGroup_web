'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { MesinPotong } from './mesin';

/** Pembungkus beranda. Kanvasnya satu, dipakai bersama oleh semua bagian. */
export function Potong({ children }: { children: ReactNode }) {
  const akar = useRef<HTMLDivElement>(null), kanvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let mesin: MesinPotong;
    try { mesin = new MesinPotong(akar.current!, kanvas.current!, matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return; }
    akar.current!.classList.add('jalan'); mesin.hidup();
    const r = document.documentElement.style;
    return () => { mesin.tutup(); r.removeProperty('--kepala-t'); r.removeProperty('--kepala-n'); };
  }, []);
  return <div ref={akar} className="rumah"><canvas ref={kanvas} aria-hidden="true" />{children}</div>;
}
