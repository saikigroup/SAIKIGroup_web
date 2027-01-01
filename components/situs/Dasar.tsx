import Link from 'next/link';
import { Children, isValidElement, type ReactNode } from 'react';
import type { NamaPose } from '@/components/jarum/pose';
import type { Tempat } from '@/components/jarum/mesin';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';

/** Judul yang muncul baris demi baris. `\n` memisahkan baris. */
export function Judul({ children, sebagai: T = 'h2', kelas = '' }: { children: string; sebagai?: 'h1' | 'h2'; kelas?: string }) {
  return (
    <T className={`judul ${kelas}`} data-muncul>
      {children.split('\n').map((b, i) => <span key={i} className="baris"><span style={{ transitionDelay: `${i * 90}ms` }}>{b}{' '}</span></span>)}
    </T>
  );
}

/**
 * Satu layar dengan satu ilustrasi. Teks selalu di sisi yang kosong: ilustrasi di kanan berarti teks di kiri,
 * ilustrasi dari `bawah` berarti teks di atas, dan sebaliknya.
 */
export function Adegan({ pose, tempat = 'kanan', kelas = '', children }: { pose: NamaPose; tempat?: Tempat; kelas?: string; children: ReactNode }) {
  const isi = Children.toArray(children), bentang = tempat === 'bawah' || tempat === 'atas';
  // Kalau ada daftar, daftarnya di kolom kanan. Kalau tidak, semua yang ada setelah judul.
  const daftar = isi.findIndex((x) => isValidElement(x) && (x.type === 'ul' || x.type === DaftarSorot)), potong = isi.findIndex((x) => isValidElement(x) && x.type === Judul) + 1;
  const kolom = daftar < 0 ? [isi.slice(0, potong), isi.slice(potong)] : [isi.filter((_, i) => i !== daftar), isi[daftar]];
  return (
    <section className={`adegan ${tempat} ${kelas}`} data-pose={pose} data-tempat={tempat}>
      <div className="isi">{bentang ? <><div>{kolom[0]}</div><div>{kolom[1]}</div></> : children}</div>
    </section>
  );
}

/** Halaman bacaan yang menutup ruangan. */
export function Lembar({ children, kelas = '' }: { children: ReactNode; kelas?: string }) {
  return <div className={`lembar ${kelas}`} data-lembar>{children}</div>;
}

export function Tombol({ href, children, garis = false }: { href: string; children: ReactNode; garis?: boolean }) {
  const kelas = garis ? 'tombol garis' : 'tombol';
  return /^(https?:|mailto:)/.test(href)
    ? <a className={kelas} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{children}</a>
    : <Link className={kelas} href={href}>{children}</Link>;
}

export const WA = 'https://wa.me/6287788980088';

/** Penutup tiap halaman. */
export function Ajakan({ locale, produk }: { locale: Locale; produk?: string }) {
  const t = teks(locale);
  return (
    <Adegan pose="amplop" kelas="penutup">
      <Judul>{t.ajakan.judul}</Judul>
      <p className="lead" data-muncul>{t.ajakan.isi}</p>
      <div className="aksi">
        <Tombol href={getLocalizedPath('contact', locale) + (produk ? `?product=${produk}` : '')}>{t.tombol.kontak}</Tombol>
        <Tombol href={WA} garis>{t.tombol.wa}</Tombol>
      </div>
    </Adegan>
  );
}

/** Daftar besar. Menyorot satu baris mengubah ilustrasi. */
export function DaftarSorot({ butir }: { butir: { href: string; nama: string; isi: string; pose?: NamaPose }[] }) {
  return (
    <ul className="sorot">
      {butir.map((b) => (
        <li key={b.href}><Link href={b.href} data-sorot={b.pose}><span className="nama">{b.nama}</span><span className="ket">{b.isi}</span></Link></li>
      ))}
    </ul>
  );
}
