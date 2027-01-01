'use client';

import Link from 'next/link';
import { useState } from 'react';

type Butir = { href: string; kategori: string; judul: string; isi: string; bidang: string; tahun: string };

export function SaringProyek({ butir, kategori, semua, label }: { butir: Butir[]; kategori: [string, string][]; semua: string; label: string }) {
  const [pilih, setPilih] = useState('');
  return (
    <>
      <div className="pilih" role="group" aria-label={label}>{[['', semua], ...kategori].map(([k, n]) => <button key={k} type="button" aria-pressed={pilih === k} onClick={() => setPilih(k)}>{n}</button>)}</div>
      <ul className="proyek">
        {butir.filter((b) => !pilih || b.kategori === pilih).map((b) => (
          <li key={b.href}><Link href={b.href}><h2>{b.judul}</h2><p>{b.isi}</p><p className="kecil">{b.bidang}, {b.tahun}</p></Link></li>
        ))}
      </ul>
    </>
  );
}
