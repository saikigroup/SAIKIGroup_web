import Link from 'next/link';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';
import { LAYANAN, PRODUK, type Rincian as Data } from '@/content/rincian';
import { jalurProyek, jalurRincian, jsonLd } from '@/lib/jalur';
import { getProjects } from '@/lib/content';
import { Adegan, Ajakan, Babak, Judul, Lembar, Logo, Tombol } from './Dasar';
import { Coba } from './Coba';

/** Halaman detail satu produk atau satu layanan. */
export function Rincian({ data, locale, huruf = '' }: { data: Data; locale: Locale; huruf?: string }) {
  const t = teks(locale), i = data.isi[locale];
  const saudara = data.jenis === 'produk' ? PRODUK : LAYANAN;
  const berikut = saudara[(saudara.indexOf(data) + 1) % saudara.length];
  const proyek = data.jenis === 'layanan' ? getProjects(locale).items.filter((p) => p.category === data.kunci).slice(0, 4) : [];
  const situs = data.kunci === 'jobseek-studio' ? { href: getLocalizedPath('jobseek', locale), isi: t.rincian.jobseek } : data.situs ? { href: data.situs, isi: `${t.rincian.situs} ${data.nama}` } : null;
  const kontak = `${getLocalizedPath('contact', locale)}?product=${data.kunci}`;
  const schema = [
    { '@context': 'https://schema.org', '@type': data.jenis === 'produk' ? 'SoftwareApplication' : 'Service', name: data.nama, description: i.ringkas, ...(data.jenis === 'produk' ? { applicationCategory: 'BusinessApplication', operatingSystem: data.kunci === 'jobseek-studio' ? 'Windows' : 'Web' } : { areaServed: 'ID' }), provider: { '@type': 'Organization', name: 'SAIKI Group' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: i.tanya.map((q) => ({ '@type': 'Question', name: q.judul, acceptedAnswer: { '@type': 'Answer', text: q.isi } })) },
  ];

  return (
    <div className={`halaman-rincian warna ${data.kunci} ${data.jenis} ${huruf}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Adegan pose={data.pose}>
        <p className="asal"><Link href={getLocalizedPath(data.jenis === 'produk' ? 'products' : 'services', locale)}>{t.nav[data.jenis]}</Link><span aria-hidden="true">/</span>{data.nama}</p>
        <Logo r={data} asli={data.jenis === 'produk'} />
        <Judul sebagai="h1">{i.judul}</Judul>
        <p className="lead">{i.ringkas}</p>
        <div className="aksi">
          {situs && <Tombol href={situs.href}>{situs.isi}</Tombol>}
          <Tombol garis={!!situs} href={kontak}>{t.rincian.bahas}</Tombol>
        </div>
      </Adegan>
      <Lembar>
        <p className="pembuka">{i.pembuka}</p>
        {data.jenis === 'produk' && <Coba kunci={data.kunci} t={t.coba} locale={locale} />}
        <section className="bagian">
          <h2>{i.fitur.judul}</h2>
          <dl className="fitur besar">{i.fitur.butir.map((b) => <div key={b.judul}><dt>{b.judul}</dt><dd>{b.isi}</dd></div>)}</dl>
        </section>
      </Lembar>
      <Babak nama="alur" kelas="blok">
        <Judul>{i.alur.judul}</Judul>
        <ol className="undak">
          {i.alur.langkah.slice(0, 4).map((b, k) => <li key={b.judul} className="p" data-p={k}><div className="dalam"><div><h3>{b.judul}</h3><p>{b.isi}</p></div><b aria-hidden="true">{k + 1}</b></div></li>)}
          <li className="ajak"><Link className="p" data-p="4" href={kontak}><span className="dalam"><strong>{t.rincian.bahas}</strong></span></Link></li>
        </ol>
      </Babak>
      <Lembar>
        <section className="bagian">
          <h2>{i.untuk.judul}</h2>
          <ul className="untuk">{i.untuk.daftar.map((u) => <li key={u}>{u}</li>)}</ul>
        </section>
        {proyek.length > 0 && (
          <section className="bagian">
            <h2>{t.rincian.terkait}</h2>
            <ul className="jajar">{proyek.map((p) => <li key={p.slug}><Link href={jalurProyek(p.slug, locale)}><strong>{p.title}</strong><span>{p.industry}</span></Link></li>)}</ul>
          </section>
        )}
        <section className="bagian">
          <h2>{t.rincian.tanya}</h2>
          <div className="tanya">{i.tanya.map((q) => <details key={q.judul}><summary>{q.judul}</summary><p>{q.isi}</p></details>)}</div>
        </section>
        <Link className="berikut" href={jalurRincian(berikut, locale)}><span>{t.rincian.berikut}</span><strong>{berikut.nama}</strong></Link>
      </Lembar>
      <Ajakan locale={locale} produk={data.kunci} />
    </div>
  );
}
