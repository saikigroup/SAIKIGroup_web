'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { tanpaPotong } from '@/lib/jalur';
import { MesinPotong } from './mesin';

/** Satu kanvas dan satu mesin untuk semua halaman, jadi potongannya menyambung waktu pindah halaman. */
export function Potong({ children }: { children: ReactNode }) {
  const jalur = usePathname();
  return tanpaPotong(jalur) ? children : <Isi jalur={jalur}>{children}</Isi>;
}

function Isi({ jalur, children }: { jalur: string | null; children: ReactNode }) {
  const akar = useRef<HTMLDivElement>(null), kanvas = useRef<HTMLCanvasElement>(null), mesin = useRef<MesinPotong | null>(null), lalu = useRef(jalur);
  useEffect(() => {
    try { mesin.current = new MesinPotong(akar.current!, kanvas.current!, matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return; }
    akar.current!.classList.add('jalan'); mesin.current.hidup();
    const r = document.documentElement.style;
    return () => { mesin.current?.tutup(); mesin.current = null; r.removeProperty('--kepala-t'); r.removeProperty('--kepala-n'); };
  }, []);
  useEffect(() => { if (lalu.current !== jalur) { lalu.current = jalur; mesin.current?.pindah(); } }, [jalur]);
  return <div ref={akar} className="rumah"><canvas ref={kanvas} aria-hidden="true" />{children}</div>;
}
