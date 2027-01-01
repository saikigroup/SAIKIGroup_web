import Link from 'next/link';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { getProjects } from '@/lib/content';
import { getArticles } from '@/lib/articles';
import { generatePageMetadata } from '@/lib/metadata';
import { jalurProyek, jalurRincian } from '@/lib/jalur';
import { teks } from '@/content/antarmuka';
import { teksBeranda } from '@/content/beranda';
import { LAYANAN, rincian, type Rincian } from '@/content/rincian';
import { Babak, Gambar, Garis, Huruf, Logo, Papan, Tombol, WA } from '@/components/situs/Dasar';
import { SIMBOL } from '@/components/potong/simbol';

type Props = { params: Promise<{ locale: string }> };
export const revalidate = 60;
export const generateMetadata = async ({ params }: Props) => generatePageMetadata('home', (await params).locale as Locale);

const PILIHAN = ['logistics-backbone-system', 'brand-identity-fintech-startup', 'custom-erp-distributor-fmcg', 'inventory-management-retail', 'business-process-optimization'];
/** Tombol yang mengubah susunan potongan di bagiannya. */
const Ubah = ({ awal, akhir }: { awal: string; akhir: string }) => <button type="button" className="tombol garis" data-ubah aria-pressed="false" data-lain={akhir}>{awal}</button>;

export default async function Beranda({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = teks(locale), b = teksBeranda(locale);
  const artikel = (await getArticles(locale)).slice(0, 4);
  const proyek = PILIHAN.flatMap((s) => getProjects(locale).items.filter((p) => p.slug === s));
  const [cargo, jobseek, apick, cpns] = ['cargogrid', 'jobseek-studio', 'apick', 'luluscpns'].map((k) => rincian('produk', k)!);
  const soal = t.coba.luluscpns, kontak = getLocalizedPath('contact', locale);
  const kop = (r: Rincian) => <div className="kop"><Logo r={r} /><div><h2>{r.isi[locale].judul}</h2><p className="lead">{r.isi[locale].ringkas}</p><div className="aksi"><Tombol href={jalurRincian(r, locale)}>{`${t.tombol.lihat} ${r.nama}`}</Tombol></div></div></div>;

  return (
    <>
      <Babak nama="depan" bebas satu kelas="masuk">
        <Huruf />
        <div className="bawah">
          <h1>{b.judul}</h1>
          <div><p className="lead">{b.isi}</p><div className="aksi"><Tombol href={kontak}>{t.tombol.kontak}</Tombol><Tombol garis href={getLocalizedPath('products', locale)}>{t.tombol.produk}</Tombol></div></div>
        </div>
      </Babak>

      <Babak nama="tentang" bebas satu>
        <div className="cerita">
          <h2>{b.tentang.judul}</h2>
          <p className="lead">{b.tentang.isi}</p>
          <dl>{b.tentang.data.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="aksi"><Tombol garis href={getLocalizedPath('about', locale)}>{b.tentang.tombol}</Tombol></div>
        </div>
        <Gambar nama="lambang" />
      </Babak>

      <Babak nama="bagian-cargogrid" kelas="warna cargogrid" simbol="truk" satu>
        {kop(cargo)}
        <ul className="tumpuk">{b.cargogrid.map(([judul, isi], k) => <li key={judul} className="p" data-p={k}><div className="dalam"><h3>{judul}</h3><p>{isi}</p></div></li>)}</ul>
      </Babak>

      <Babak nama="bagian-jobseek" kelas="warna jobseek-studio" simbol="suara" satu>
        {kop(jobseek)}
        <p className="soal-kecil">{b.jobseek.soal}</p>
        <div className="kalimat">{b.jobseek.jawab.map((x, k) => <p key={k} className={`p ${k % 2 ? '' : 'sela'}`} data-p={k}><span className="dalam">{x}</span></p>)}</div>
        <div className="aksi"><Ubah awal={b.jobseek.potong} akhir={b.jobseek.balik} /></div>
      </Babak>

      <Babak nama="bagian-apick" kelas="warna apick" simbol="tertutup" satu>
        <div className="lensa">
          {SIMBOL.diafragma.map((d, k) => <div key={k} className="p" data-p={k}><Garis d={d} lain={SIMBOL.tertutup[k]} /></div>)}
          <p data-lain={b.apick.tutup}>{b.apick.tanya}</p>
        </div>
        <div className="isi">
          <Logo r={apick} />
          <h2>{apick.isi[locale].judul}</h2><p className="lead">{apick.isi[locale].ringkas}</p>
          <div className="aksi"><Tombol href={jalurRincian(apick, locale)}>{`${t.tombol.lihat} ${apick.nama}`}</Tombol><Ubah awal={b.apick.potong} akhir={b.apick.balik} /></div>
        </div>
      </Babak>

      <Babak nama="bagian-cpns" kelas="warna luluscpns" simbol="pensil" satu>
        {kop(cpns)}
        <p className="soal-kecil">{b.cpns.soal}</p>
        <p className="deret" aria-label="3, 5, 9, 17, 33, ...">{['3', '5', '9', '17', '33', '?'].map((x) => <span key={x}>{x}</span>)}</p>
        <div className="pilihan">{soal.pilihan.map((x, k) => <button key={x} type="button" className="p" data-p={k} data-jawab={k === soal.benar ? 'benar' : 'salah'}><span className="dalam">{x}</span></button>)}</div>
        <p className="hasil-cpns" aria-live="polite" data-hasil data-tepat={soal.tepat} data-belum={soal.belum} data-bahas={soal.bahas}>{b.cpns.contoh}</p>
      </Babak>

      <Babak nama="bagian-layanan" kelas="terang" simbol="lambang" satu>
        <h2>{b.layanan.judul}</h2>
        <Papan jenis="layanan" data={LAYANAN} locale={locale} tambahan={[{ href: getLocalizedPath('services', locale), isi: b.layanan.semua }, { href: kontak, isi: b.layanan.hubungi }]} />
      </Babak>

      <Babak nama="bagian-proyek" kelas="gelap" simbol="gembok" satu>
        <div className="kepala-bagian"><h2>{b.proyek.judul}</h2><p className="lead">{b.proyek.isi}</p></div>
        <ul className="daftar">{proyek.map((p, k) => <li key={p.slug}><Link href={jalurProyek(p.slug, locale)}><span className="wadah"><span className="p" data-p={k}><span className="dalam">{b.proyek.tutup}</span></span></span><strong>{p.title}</strong><span>{p.industry}</span></Link></li>)}</ul>
        <div className="aksi"><Tombol garis href={getLocalizedPath('projects', locale)}>{t.tombol.semuaProyek}</Tombol></div>
      </Babak>

      <Babak nama="bagian-insights" simbol="buku" satu>
        <div className="kepala-bagian"><h2>{b.insights.judul}</h2><p className="lead">{b.insights.isi}</p></div>
        <div className="rak">{artikel.map((a, k) => <Link key={a.slug} href={`/${locale}/insights/${a.slug}`} className="p" data-p={k}><span className="dalam"><span>{a.category}</span><strong>{a.title}</strong><span>{a.readTime}</span></span></Link>)}<Link href={getLocalizedPath('insights', locale)} className="p semua" data-p="4"><span className="dalam"><strong>{t.tombol.semuaInsights}</strong></span></Link></div>
      </Babak>

      <Babak nama="ajakan" bebas simbol="amplop" satu>
        <h2>{b.kontak.judul}</h2>
        <div className="bawah"><p className="lead">{b.kontak.isi}</p><div className="aksi"><Tombol href={kontak}>{t.tombol.kontak}</Tombol><Tombol garis href={WA}>{t.tombol.wa}</Tombol></div></div>
        <Huruf kelas="akhir" />
      </Babak>
    </>
  );
}
