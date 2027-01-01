'use client';

import dynamic from 'next/dynamic';
import type { teks } from '@/content/antarmuka';
import type { Locale } from '@/lib/i18n';
import './simulasi/simulasi.css';
import '@/components/jobseek/styles/practice.css';

type T = ReturnType<typeof teks>['coba'];

/** Tiap simulasi meniru layar di produk aslinya. Semua berjalan di halaman, tidak ada data yang dikirim. */
const LAYAR = {
  cargogrid: dynamic(() => import('./simulasi/CargoGrid').then((m) => m.CargoGrid)),
  'jobseek-studio': dynamic(() => import('./simulasi/JobSeek').then((m) => m.JobSeek)),
  apick: dynamic(() => import('./simulasi/Apick').then((m) => m.Apick)),
  luluscpns: dynamic(() => import('./simulasi/LulusCpns').then((m) => m.LulusCpns)),
};

export function Coba({ kunci, t, locale }: { kunci: string; t: T; locale: Locale }) {
  const k = kunci === 'jobseek-studio' ? t.jobseek : t[kunci as keyof T], Layar = LAYAR[kunci as keyof typeof LAYAR];
  return (
    <section className="coba">
      <div className="coba-teks"><h2>{k.judul}</h2><div><p>{k.isi}</p><p className="kecil">{k.contoh}</p></div></div>
      <div className="coba-layar"><Layar locale={locale} /></div>
    </section>
  );
}
