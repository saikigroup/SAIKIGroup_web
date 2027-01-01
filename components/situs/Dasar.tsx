import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { kotakSimbol, SIMBOL, type NamaSimbol } from '@/components/potong/simbol';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import type { Rincian } from '@/content/rincian';

/** Satu bagian dengan lima tempat untuk lima potong. `satu` berarti tingginya dikunci satu layar. */
export function Babak({ nama, bebas, satu, kelas = '', children }: { nama: string; bebas?: boolean; satu?: boolean; kelas?: string; children: ReactNode }) {
  return <section className={`babak ${nama} ${kelas}`} data-babak={nama} data-bebas={bebas || undefined} data-satu={satu || undefined}>{children}</section>;
}

/** Garis tepi bentuk yang bukan kotak. */
export const Garis = ({ d, lain, kotak = '0 0 1000 1000' }: { d: string; lain?: string; kotak?: string }) => <svg className="garis" viewBox={kotak} preserveAspectRatio="none" aria-hidden="true"><path d={d} data-d={lain} vectorEffect="non-scaling-stroke" /></svg>;

/** Gambar dari lima potong. */
export const Gambar = ({ nama, kelas = '' }: { nama: NamaSimbol; kelas?: string }) => <div className={`gambar gambar-${nama} ${kelas}`} aria-hidden="true">{SIMBOL[nama].map((d, k) => <div key={k} className="p" data-p={k}><Garis d={d} kotak={kotakSimbol(nama)} /></div>)}</div>;

/** Tulisan SAIKI. Huruf yang disentuh melebar dan mendesak tetangganya. */
export const Huruf = ({ kelas = '' }: { kelas?: string }) => (
  <div className={`huruf ${kelas}`} data-melar aria-hidden="true">{SIMBOL.huruf.map((d, k) => <div key={k} className="p" data-p={k} style={{ '--g': [1.05, 1.3, 0.44, 1.2, 0.44][k] } as CSSProperties}><Garis d={d} /></div>)}</div>
);

export const Judul = ({ children, sebagai: T = 'h2', kelas = '' }: { children: string; sebagai?: 'h1' | 'h2'; kelas?: string }) => <T className={`judul ${kelas}`}>{children}</T>;

/** Layar pertama halaman: teks di satu sisi, gambar lima potong di sisi lain. */
export function Adegan({ pose, kelas = '', balik, children }: { pose: NamaSimbol; kelas?: string; balik?: boolean; children: ReactNode }) {
  return <Babak nama="adegan" bebas kelas={`${kelas} ${balik ? 'balik' : ''}`}><div className="isi">{children}</div><Gambar nama={pose} /></Babak>;
}

/** Halaman bacaan. Potongan tidak masuk ke sini supaya teksnya tenang. */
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

/** Ukuran asli logo, supaya tempatnya tidak bergeser saat dimuat. Warnanya sudah disesuaikan dengan palet bagiannya. */
const LOGO: Record<string, [string, number, number]> = {
  cargogrid: ['/images/potong/cargogrid.svg', 300, 225], 'jobseek-studio': ['/images/potong/jobseek-studio.svg', 910, 860], apick: ['/images/potong/apick.svg', 196, 57], luluscpns: ['/images/potong/luluscpns.svg', 500, 400],
  technology: ['/brand/saiki-technology-white-01.svg', 360, 50], imagery: ['/brand/SAIKI-IMAGERY-WHITE-01.svg', 290, 50], consultancy: ['/brand/saiki-consultancy-white-01.svg', 375, 50],
};
/** Warna logo asli, untuk latar terang di halaman detail produk. */
const ASLI: Record<string, string> = { cargogrid: '/images/products/cargogrid_vertical.svg', apick: '/images/potong/apick-asli.svg' };
export const Logo = ({ r, asli }: { r: Pick<Rincian, 'kunci' | 'nama'>; asli?: boolean }) => {
  const [bawaan, width, height] = LOGO[r.kunci], src = (asli && ASLI[r.kunci]) || bawaan;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`logo logo-${r.kunci}`} src={src} width={width} height={height} alt={r.nama} />;
};

/** Papan pilihan: tiap produk atau layanan satu panel dengan logo dan warnanya sendiri, lalu panel penutup. */
export function Papan({ data, locale, tambahan, jenis }: { data: Rincian[]; locale: Locale; tambahan: { href: string; isi: string }[]; jenis: 'produk' | 'layanan' }) {
  return (
    <div className={`papan papan-${jenis}`}>
      {data.map((r, k) => (
        <Link key={r.kunci} href={jalurRincian(r, locale)} className={`p warna ${r.kunci}`} data-p={k}><span className="dalam"><Logo r={r} /><span><strong>{r.isi[locale].judul}</strong><span className="ket">{r.isi[locale].fitur.butir.slice(0, 4).map((x) => x.judul).join(', ')}</span></span></span></Link>
      ))}
      {tambahan.map((x, i) => <Link key={x.href + i} href={x.href} className={`p tambahan ${i === tambahan.length - 1 ? 'akhir' : ''}`} data-p={data.length + i}><span className="dalam"><strong>{x.isi}</strong></span></Link>)}
    </div>
  );
}

/** Penutup tiap halaman. */
export function Ajakan({ locale, produk }: { locale: Locale; produk?: string }) {
  const t = teks(locale);
  return (
    <Adegan pose="amplop" kelas="penutup" balik>
      <Judul>{t.ajakan.judul}</Judul>
      <p className="lead">{t.ajakan.isi}</p>
      <div className="aksi">
        <Tombol href={getLocalizedPath('contact', locale) + (produk ? `?product=${produk}` : '')}>{t.tombol.kontak}</Tombol>
        <Tombol href={WA} garis>{t.tombol.wa}</Tombol>
      </div>
    </Adegan>
  );
}
