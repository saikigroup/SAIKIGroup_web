'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { MesinKain, Tempat, Waktu } from '@/components/kain/mesin';
import type { NamaPose } from '@/components/kain/pose';

/** JobSeek Studio punya tampilan sendiri, jadi kepala, kaki, dan kain SAIKI tidak dipasang di sana. */
export const tanpaKain = (p: string | null) => /^\/(id|en)\/jobseek-studio(\/|$)/.test(p ?? '');

/** Satu kanvas untuk semua halaman. Bagian dengan `data-pose` menentukan bentuk kainnya. */
export function Latar() {
  const jalur = usePathname();
  // Beranda punya lima potongnya sendiri (components/potong).
  return tanpaKain(jalur) || /^\/(id|en)\/?$/.test(jalur ?? '') ? null : <Kanvas jalur={jalur} />;
}

function Kanvas({ jalur }: { jalur: string | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pilih = useRef<() => void>(() => {});

  useEffect(() => {
    const kanvas = ref.current!;
    let mesin: MesinKain | undefined, batal = false, raf = 0, gulirLalu = scrollY, sorot: HTMLElement | null = null;
    const diam = matchMedia('(prefers-reduced-motion: reduce)');
    const akar = document.documentElement;

    const pakai = (e: HTMLElement, pose?: string) =>
      mesin?.ubah((pose ?? e.dataset.pose) as NamaPose, (e.dataset.tempat ?? 'kanan') as Tempat);
    const cari = () => {
      raf = 0;
      if (!mesin) return;
      const garis = innerHeight * 0.7;
      let aktif: HTMLElement | undefined;
      for (const e of document.querySelectorAll<HTMLElement>('[data-pose]')) {
        const r = e.getBoundingClientRect();
        if (r.top <= garis && r.bottom > 0) aktif = e;
      }
      if (aktif) pakai(aktif, sorot?.isConnected && aktif.contains(sorot) ? sorot.dataset.sorot : undefined);
      let tertutup = false;
      for (const e of document.querySelectorAll('[data-lembar]')) { const r = e.getBoundingClientRect(); if (r.top <= 0 && r.bottom >= innerHeight) tertutup = true; }
      mesin.lihat(!tertutup && !document.hidden);
    };
    pilih.current = cari;
    const jadwal = () => { raf ||= requestAnimationFrame(cari); };
    const gulir = () => { mesin?.gulir(scrollY - gulirLalu); gulirLalu = scrollY; jadwal(); };
    const gerak = (e: PointerEvent) => mesin?.sentuh(e.clientX, e.clientY, e.movementX, e.movementY);
    const arah = (e: Event) => {
      const s = (e.target as Element | null)?.closest?.<HTMLElement>('[data-sorot]') ?? null;
      if (s && s !== sorot) { sorot = s; jadwal(); }
    };
    const ukur = () => { mesin?.ukur(); jadwal(); };
    const waktu = () => mesin?.cahaya(akar.dataset.waktu as Waktu);
    const amati = new MutationObserver(waktu);

    import('@/components/kain/mesin').then(({ MesinKain }) => {
      if (batal) return;
      try { mesin = new MesinKain(kanvas, diam.matches); } catch { return; }
      mesin.cahaya((akar.dataset.waktu as Waktu) ?? 'siang', true);
      amati.observe(akar, { attributes: true, attributeFilter: ['data-waktu'] });
      kanvas.classList.add('siap');
      cari();
    });
    const hilang = (e: Event) => { e.preventDefault(); mesin?.lihat(false); kanvas.classList.remove('siap'); };
    kanvas.addEventListener('webglcontextlost', hilang);
    addEventListener('scroll', gulir, { passive: true });
    addEventListener('pointermove', gerak, { passive: true });
    addEventListener('pointerover', arah, { passive: true });
    addEventListener('focusin', arah);
    addEventListener('resize', ukur);
    document.addEventListener('visibilitychange', jadwal);
    return () => {
      batal = true; cancelAnimationFrame(raf); amati.disconnect(); mesin?.tutup();
      kanvas.removeEventListener('webglcontextlost', hilang);
      removeEventListener('scroll', gulir); removeEventListener('pointermove', gerak); removeEventListener('pointerover', arah);
      removeEventListener('focusin', arah); removeEventListener('resize', ukur); document.removeEventListener('visibilitychange', jadwal);
    };
  }, []);

  // Pindah halaman: kain yang sama berubah ke bentuk halaman baru, lalu teksnya masuk.
  useEffect(() => {
    pilih.current();
    const lihat = new IntersectionObserver((d) => { for (const x of d) if (x.isIntersecting) { x.target.classList.add('masuk'); lihat.unobserve(x.target); } }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-muncul]:not(.masuk)').forEach((e) => lihat.observe(e));
    return () => lihat.disconnect();
  }, [jalur]);

  return <canvas ref={ref} className="latar" aria-hidden="true" />;
}
