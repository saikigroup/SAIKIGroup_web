import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { getProjects } from '@/lib/content';
import { getArticles } from '@/lib/articles';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurProyek, jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { teksBeranda } from '@/content/beranda';
import { rincian, type Rincian } from '@/content/rincian';
import { Tombol, WA } from '@/components/situs/Dasar';
import { Potong } from '@/components/potong/Potong';
import { diafragma, HURUF, LAMBANG, LAMBANG_KOTAK } from '@/components/potong/bentuk';
import '../potong.css';

type Props = { params: Promise<{ locale: string }> };
export const revalidate = 60;
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('home', (await params).locale as Locale);

const PILIHAN = ['logistics-backbone-system', 'brand-identity-fintech-startup', 'custom-erp-distributor-fmcg', 'inventory-management-retail', 'business-process-optimization'];
/** Ukuran asli logo, supaya tempatnya tidak bergeser saat dimuat. */
const LOGO: Record<string, [string, number, number]> = {
  cargogrid: ['/images/potong/cargogrid.svg', 300, 225], 'jobseek-studio': ['/images/potong/jobseek-studio.svg', 910, 860], apick: ['/images/potong/apick.svg', 196, 57], luluscpns: ['/images/potong/luluscpns.svg', 500, 400],
  technology: ['/brand/saiki-technology-white-01.svg', 360, 50], imagery: ['/brand/SAIKI-IMAGERY-WHITE-01.svg', 290, 50], consultancy: ['/brand/saiki-consultancy-white-01.svg', 375, 50],
};
const Logo = ({ r }: { r: Rincian }) => {
  const [src, width, height] = LOGO[r.kunci];
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo" src={src} width={width} height={height} alt={r.nama} loading="lazy" />;
};

/** Garis tepi bentuk yang bukan kotak. */
const Garis = ({ d, lain, kotak = '0 0 1000 1000' }: { d: string; lain?: string; kotak?: string }) => <svg className="garis" viewBox={kotak} preserveAspectRatio="none" aria-hidden="true"><path d={d} data-d={lain} vectorEffect="non-scaling-stroke" /></svg>;
const Huruf = ({ kelas = '' }: { kelas?: string }) => (
  <div className={`huruf ${kelas}`} data-melar aria-hidden="true">{HURUF.map((d, k) => <div key={k} className="p" data-p={k} style={{ '--g': [1.05, 1.3, 0.44, 1.2, 0.44][k] } as CSSProperties}><Garis d={d} /></div>)}</div>
);
const Babak = ({ nama, bebas, children }: { nama: string; bebas?: boolean; children: ReactNode }) => <section className={`babak ${nama}`} data-babak={nama} data-bebas={bebas || undefined}>{children}</section>;
/** Tombol yang mengubah susunan potongan di bagiannya. */
const Ubah = ({ awal, akhir }: { awal: string; akhir: string }) => <button type="button" className="tombol garis" data-ubah aria-pressed="false" data-lain={akhir}>{awal}</button>;

export default async function Beranda({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale), b = teksBeranda(locale);
  const artikel = (await getArticles(locale)).slice(0, 4);
  const proyek = PILIHAN.flatMap((s) => getProjects(locale).items.filter((p) => p.slug === s));
  const [cargo, jobseek, apick, cpns] = ['cargogrid', 'jobseek-studio', 'apick', 'luluscpns'].map((k) => rincian('produk', k)!);
  const layanan = ['technology', 'imagery', 'consultancy'].map((k) => rincian('layanan', k)!);
  const buka = diafragma(0.62), tutup = diafragma(0.02), soal = t.coba.luluscpns;
  const kontak = getLocalizedPath('contact', locale);
  const lihat = (r: Rincian) => <Tombol href={jalurRincian(r, locale)}>{`${t.tombol.lihat} ${r.nama}`}</Tombol>;

  return (
    <Potong>
      <Babak nama="depan" bebas>
        <Huruf />
        <div className="kisi bawah">
          <h1>{b.judul}</h1>
          <div><p className="lead">{b.isi}</p><div className="aksi"><Tombol href={kontak}>{t.tombol.kontak}</Tombol><Tombol garis href={getLocalizedPath('products', locale)}>{t.tombol.produk}</Tombol></div></div>
        </div>
      </Babak>

      <Babak nama="tentang" bebas>
        <h2 className="raksasa">{b.tentang.judul}</h2>
        <div className="kisi">
          <div className="cerita">
            <p className="lead">{b.tentang.isi}</p>
            <dl>{b.tentang.data.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="aksi"><Tombol garis href={getLocalizedPath('about', locale)}>{b.tentang.tombol}</Tombol></div>
          </div>
          <div className="lambang-besar" aria-hidden="true">{LAMBANG.map((d, k) => <div key={k} className="p" data-p={k}><Garis d={d} kotak={LAMBANG_KOTAK} /></div>)}</div>
        </div>
      </Babak>

      <Babak nama="cargogrid">
        <div className="kisi kop">
          <Logo r={cargo} />
          <div><h2>{cargo.isi[locale].judul}</h2><p className="lead">{cargo.isi[locale].ringkas}</p><div className="aksi">{lihat(cargo)}</div></div>
        </div>
        <ul className="tumpuk">{cargo.isi[locale].fitur.butir.slice(0, 5).map((x, k) => <li key={x.judul} className="p" data-p={k}><div className="dalam"><h3>{x.judul}</h3><p>{x.isi}</p></div></li>)}</ul>
      </Babak>

      <Babak nama="jobseek">
        <div className="kisi kop">
          <div><h2>{jobseek.isi[locale].judul}</h2><p className="lead">{jobseek.isi[locale].ringkas}</p><div className="aksi">{lihat(jobseek)}</div></div>
          <Logo r={jobseek} />
        </div>
        <p className="soal-kecil">{b.jobseek.soal}</p>
        <div className="kalimat">{b.jobseek.jawab.map((x, k) => <p key={k} className={`p ${k % 2 ? '' : 'sela'}`} data-p={k}><span className="dalam">{x}</span></p>)}</div>
        <div className="aksi"><Ubah awal={b.jobseek.potong} akhir={b.jobseek.balik} /><small>{b.jobseek.contoh}</small></div>
      </Babak>

      <Babak nama="apick">
        <div className="lensa">
          {buka.map((d, k) => <div key={k} className="p" data-p={k}><Garis d={d} lain={tutup[k]} /></div>)}
          <p data-lain={b.apick.tutup}>{b.apick.tanya}</p>
        </div>
        <div className="isi">
          <Logo r={apick} />
          <h2>{apick.isi[locale].judul}</h2><p className="lead">{apick.isi[locale].ringkas}</p>
          <div className="aksi">{lihat(apick)}<Ubah awal={b.apick.potong} akhir={b.apick.balik} /></div>
        </div>
      </Babak>

      <Babak nama="cpns">
        <div className="kisi kop">
          <Logo r={cpns} />
          <div><h2>{cpns.isi[locale].judul}</h2><p className="lead">{cpns.isi[locale].ringkas}</p><div className="aksi">{lihat(cpns)}</div></div>
        </div>
        <p className="deret" aria-label="3, 5, 9, 17, 33, ...">{['3', '5', '9', '17', '33', '?'].map((x) => <span key={x}>{x}</span>)}</p>
        <p className="soal-kecil">{b.cpns.soal}</p>
        <div className="pilihan">{soal.pilihan.map((x, k) => <button key={x} type="button" className="p" data-p={k} data-jawab={k === soal.benar ? 'benar' : 'salah'}><span className="dalam">{x}</span></button>)}</div>
        <p className="hasil-cpns" aria-live="polite" data-hasil data-tepat={soal.tepat} data-belum={soal.belum} data-bahas={soal.bahas}>{b.cpns.contoh}</p>
      </Babak>

      <Babak nama="layanan">
        <h2 className="raksasa">{b.layanan.judul}</h2>
        <div className="bagi">
          {layanan.map((r, k) => <Link key={r.kunci} href={jalurRincian(r, locale)} className={`p ${r.kunci}`} data-p={k}><div className="dalam"><Logo r={r} /><ul>{r.isi[locale].fitur.butir.slice(0, k ? 3 : 5).map((x) => <li key={x.judul}>{x.judul}</li>)}</ul><h3>{r.isi[locale].judul}</h3></div></Link>)}
          <div className="p gabung" data-p="3"><p className="dalam">{b.layanan.gabung}</p></div>
          <Link href={kontak} className="p mulai" data-p="4"><strong className="dalam">{t.tombol.kontak}</strong></Link>
        </div>
      </Babak>

      <Babak nama="proyek">
        <h2>{b.proyek.judul}</h2>
        <ul className="daftar">{proyek.map((p, k) => <li key={p.slug}><Link href={jalurProyek(p.slug, locale)}><span className="wadah"><span className="p" data-p={k}><span className="dalam">{b.proyek.tutup}</span></span></span><strong>{p.title}</strong><span>{p.industry}</span></Link></li>)}</ul>
        <div className="aksi"><Tombol garis href={getLocalizedPath('projects', locale)}>{t.tombol.semuaProyek}</Tombol></div>
      </Babak>

      <Babak nama="insights">
        <div className="kisi kop"><h2>{b.insights.judul}</h2><div><p className="lead">{t.beranda.insights.isi}</p></div></div>
        <div className="rak">{artikel.map((a, k) => <Link key={a.slug} href={`/${locale}/insights/${a.slug}`} className="p" data-p={k}><span className="dalam"><span>{a.category}</span><strong>{a.title}</strong><span>{a.readTime}</span></span></Link>)}<Link href={getLocalizedPath('insights', locale)} className="p semua" data-p="4"><span className="dalam"><strong>{t.tombol.semuaInsights}</strong></span></Link></div>
      </Babak>

      <Babak nama="ajakan" bebas>
        <h2 className="raksasa">{b.kontak.judul}</h2>
        <div className="kisi"><p className="lead">{t.ajakan.isi}</p><div className="aksi"><Tombol href={kontak}>{t.tombol.kontak}</Tombol><Tombol garis href={WA}>{t.tombol.wa}</Tombol></div></div>
        <Huruf kelas="akhir" />
      </Babak>
    </Potong>
  );
}
