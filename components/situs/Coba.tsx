'use client';

import { useEffect, useRef, useState } from 'react';
import type { teks } from '@/content/antarmuka';

type T = ReturnType<typeof teks>['coba'];

/** Satu percobaan kecil untuk tiap produk. Semua berjalan di halaman, tidak ada data yang dikirim. */
export function Coba({ kunci, t }: { kunci: string; t: T }) {
  const isi = kunci === 'cargogrid' ? <Kiriman t={t.cargogrid} /> : kunci === 'jobseek-studio' ? <Jawaban t={t.jobseek} /> : kunci === 'apick' ? <Curang t={t.apick} /> : <Soal t={t.luluscpns} />;
  const k = kunci === 'cargogrid' ? t.cargogrid : kunci === 'jobseek-studio' ? t.jobseek : kunci === 'apick' ? t.apick : t.luluscpns;
  return (
    <section className="coba">
      <div className="coba-teks"><h2>{k.judul}</h2><p>{k.isi}</p><p className="kecil">{k.contoh}</p></div>
      <div className="coba-alat">{isi}</div>
    </section>
  );
}

function Kiriman({ t }: { t: T['cargogrid'] }) {
  const [n, setN] = useState(2);
  return (
    <div className="kiriman">
      <input type="range" min={0} max={5} step={1} value={n} onChange={(e) => setN(+e.target.value)} aria-label={t.geser} aria-valuetext={t.tahap[n]} />
      <ol className="rel">{t.tahap.map((x, i) => <li key={x}><button type="button" aria-pressed={i === n} onClick={() => setN(i)}>{x}</button></li>)}</ol>
      <dl>{t.baris.map(([a, b], i) => <div key={a} className={i <= n ? 'isi' : ''}><dt>{a}</dt><dd>{i <= n ? b : ''}</dd></div>)}</dl>
    </div>
  );
}

function Jawaban({ t }: { t: T['jobseek'] }) {
  const [rapi, setRapi] = useState(false);
  return (
    <div className="jawaban">
      <div className="pilih"><button type="button" aria-pressed={!rapi} onClick={() => setRapi(false)}>{t.kasar}</button><button type="button" aria-pressed={rapi} onClick={() => setRapi(true)}>{t.rapi}</button></div>
      <div aria-live="polite">{rapi ? <dl>{t.bagian.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl> : <p>{t.teksKasar}</p>}</div>
    </div>
  );
}

function Curang({ t }: { t: T['apick'] }) {
  const [catatan, setCatatan] = useState<{ jam: string; isi: string }[]>([]);
  const [tutup, setTutup] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const tulis = (isi: string) => setCatatan((c) => [{ jam: new Date().toTimeString().slice(0, 8), isi }, ...c].slice(0, 5));
  useEffect(() => {
    const pergi = () => {
      const r = kotak.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return;
      setTutup(true);
      setCatatan((c) => [{ jam: new Date().toTimeString().slice(0, 8), isi: t.pindah }, ...c].slice(0, 5));
    };
    addEventListener('blur', pergi);
    return () => removeEventListener('blur', pergi);
  }, [t.pindah]);
  return (
    <div className="curang" ref={kotak}>
      <div className="soal" onCopy={(e) => { e.preventDefault(); tulis(t.salin); }} onContextMenu={(e) => { e.preventDefault(); tulis(t.salin); }}>
        {tutup ? <button type="button" onClick={() => setTutup(false)}>{t.tutup}</button> : <p>{t.soal}</p>}
      </div>
      <label>{t.jawab}<input type="text" inputMode="numeric" autoComplete="off" onPaste={(e) => { e.preventDefault(); tulis(t.tempel); }} /></label>
      <div aria-live="polite"><h3>{t.catatan}</h3>{catatan.length === 0 ? <p>{t.kosong}</p> : <ul>{catatan.map((c, i) => <li key={catatan.length - i}><time>{c.jam}</time>{c.isi}</li>)}</ul>}</div>
    </div>
  );
}

function Soal({ t }: { t: T['luluscpns'] }) {
  const [pilih, setPilih] = useState<number | null>(null);
  return (
    <div className="uji">
      <div className="opsi" role="group" aria-label={t.isi}>{t.pilihan.map((p, i) => <button key={p} type="button" disabled={pilih !== null} aria-pressed={pilih === i} className={pilih === null ? '' : i === t.benar ? 'benar' : i === pilih ? 'salah' : ''} onClick={() => setPilih(i)}><span>{'ABCDE'[i]}</span>{p}</button>)}</div>
      <div aria-live="polite">{pilih !== null && <p><strong>{pilih === t.benar ? t.tepat : t.belum}</strong> {t.bahas}</p>}</div>
      {pilih !== null && <button type="button" className="tautan" onClick={() => setPilih(null)}>{t.ulang}</button>}
    </div>
  );
}
