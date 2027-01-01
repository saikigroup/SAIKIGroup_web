'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock, Flag, LayoutGrid } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

type Subtes = 'TWK' | 'TIU' | 'TKP';
/** Soal contoh buatan SAIKI. TWK dan TIU bernilai 5 kalau benar, TKP bernilai 1 sampai 5 per pilihan. */
const SOAL: { s: Subtes; isi: string; opsi: string[]; nilai: number[]; bahas: string }[] = [
  { s: 'TWK', isi: 'Sikap yang paling mencerminkan sila ketiga Pancasila di tempat kerja adalah ...', opsi: ['Menjalankan ibadah sesuai agama masing-masing', 'Bekerja sama dengan rekan dari berbagai daerah untuk tujuan kantor yang sama', 'Mengambil keputusan lewat musyawarah', 'Membagi bantuan sesuai kebutuhan warga', 'Menghormati hak setiap orang untuk berpendapat'], nilai: [0, 5, 0, 0, 0], bahas: 'Sila ketiga adalah Persatuan Indonesia. Bekerja sama melampaui perbedaan daerah menunjukkan persatuan.' },
  { s: 'TWK', isi: 'Perubahan UUD 1945 dilakukan empat kali, yaitu dalam rentang tahun ...', opsi: ['1945 sampai 1949', '1950 sampai 1959', '1966 sampai 1998', '1999 sampai 2002', '2004 sampai 2009'], nilai: [0, 0, 0, 5, 0], bahas: 'Empat perubahan UUD 1945 disahkan pada 1999, 2000, 2001, dan 2002.' },
  { s: 'TIU', isi: 'Lanjutkan deret berikut: 3, 5, 9, 17, 33, ...', opsi: ['49', '57', '65', '66', '68'], nilai: [0, 0, 5, 0, 0], bahas: 'Selisihnya 2, 4, 8, 16, lalu 32. Jadi 33 + 32 = 65.' },
  { s: 'TIU', isi: 'Semua peserta yang lulus administrasi mendapat kartu ujian. Rani tidak mendapat kartu ujian.\nKesimpulan yang tepat adalah ...', opsi: ['Rani belum mendaftar', 'Rani lulus administrasi', 'Sebagian peserta tidak lulus administrasi', 'Rani kehilangan kartu ujiannya', 'Rani tidak lulus administrasi'], nilai: [0, 0, 0, 0, 5], bahas: 'Jika lulus maka mendapat kartu. Tidak mendapat kartu berarti tidak lulus.' },
  { s: 'TKP', isi: 'Rekan satu tim Anda sering terlambat mengirim bagian laporannya, dan tenggat tinggal dua hari. Yang Anda lakukan adalah ...', opsi: ['Menunggu sampai ia mengirim bagiannya', 'Menanyakan kendalanya, lalu menyusun pembagian kerja bersama supaya selesai tepat waktu', 'Mengerjakan seluruh bagiannya tanpa memberi tahu siapa pun', 'Mengingatkannya setiap hari lewat pesan', 'Melaporkannya ke atasan'], nilai: [1, 5, 2, 4, 3], bahas: 'Nilai tertinggi ada pada pilihan yang mencari penyebab dan menyelesaikannya bersama.' },
  { s: 'TKP', isi: 'Seorang warga marah di loket karena antreannya lama. Sikap Anda adalah ...', opsi: ['Memintanya kembali besok saat antrean lebih sepi', 'Menjelaskan bahwa semua orang juga menunggu', 'Meminta petugas keamanan menenangkannya', 'Mendengarkan keluhannya, meminta maaf, lalu menjelaskan perkiraan waktu dan pilihan lain', 'Meminta maaf dan memintanya bersabar'], nilai: [2, 3, 1, 5, 4], bahas: 'Nilai tertinggi ada pada pilihan yang mendengarkan dan memberi jalan keluar yang jelas.' },
];
const BAGIAN: Subtes[] = ['TWK', 'TIU', 'TKP'], HURUF = 'ABCDE';
const jam = (d: number) => `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`;

/** Meniru ruang ujian LulusCPNS (app/Exam.tsx dan exam.css). Teks layarnya tetap bahasa Indonesia seperti aplikasinya. */
export function LulusCpns({ locale }: { locale: Locale }) {
  const [n, setN] = useState(0), [pilih, setPilih] = useState<number | null>(null), [simpan, setSimpan] = useState<Record<number, number>>({}), [ragu, setRagu] = useState<Record<number, boolean>>({}), [sisa, setSisa] = useState(600), [buka, setBuka] = useState(false), [usai, setUsai] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null), judul = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (usai) return; const w = setInterval(() => setSisa((s) => (s > 1 ? s - 1 : 600)), 1000); return () => clearInterval(w); }, [usai]);
  const q = SOAL[n], terpilih = pilih ?? simpan[n] ?? null, draf = pilih !== null && pilih !== simpan[n], jawab = Object.keys(simpan).length, akhir = n === SOAL.length - 1;
  const ke = (k: number) => { setN(k); setPilih(null); setBuka(false); requestAnimationFrame(() => judul.current?.focus({ preventScroll: true })); };
  const maju = () => { if (draf) { setSimpan((s) => ({ ...s, [n]: pilih! })); setPilih(null); } if (!akhir) ke(n + 1); else if (!draf) dialog.current?.showModal(); };
  const nilai = (s: Subtes) => SOAL.reduce((a, x, i) => a + (x.s === s && simpan[i] !== undefined ? x.nilai[simpan[i]] : 0), 0);
  const ulang = () => { setSimpan({}); setRagu({}); setPilih(null); setN(0); setSisa(600); setUsai(false); };

  return (
    <div className="sim sim-lc" lang="id">
      <div className="examhead">
        <div className="who"><b>Paket Contoh · Simulasi CAT</b><small>Simulasi SAIKI · bukan CAT resmi BKN</small></div>
        <div className={'clock' + (sisa <= 300 ? ' low' : '')} role="timer" aria-live="off"><small>Sisa waktu</small><strong>{jam(sisa)}</strong></div>
        <p className={'pill' + (!draf && terpilih !== null ? ' saved' : draf ? ' draft' : '')} role="status">{!draf && terpilih !== null ? <Check aria-hidden="true" /> : <Clock aria-hidden="true" />}{draf ? 'Pilihan belum tersimpan' : terpilih !== null ? 'Tersimpan' : 'Belum dijawab'}</p>
        {!usai && <button type="button" className="tb alt" onClick={() => dialog.current?.showModal()}>Selesai ujian</button>}
      </div>
      {usai ? <div className="nilai">
        <h3 tabIndex={-1}>Hasil latihan</h3>
        <ul className="kartu">{BAGIAN.map((s) => <li key={s}><span>{s}</span><strong>{nilai(s)}</strong><small>dari 10</small></li>)}<li className="jumlah"><span>Total</span><strong>{BAGIAN.reduce((a, s) => a + nilai(s), 0)}</strong><small>dari 30</small></li></ul>
        <ol>{SOAL.map((x, i) => { const baik = x.nilai.indexOf(5), ok = simpan[i] === baik; return <li key={x.isi}><p><b className={ok ? 'ok' : 'tidak'}>{x.s} · Soal {i + 1} · {simpan[i] === undefined ? 'Kosong' : ok ? 'Tepat' : `Jawaban Anda ${HURUF[simpan[i]]}`}</b></p><p>{x.s === 'TKP' ? 'Nilai tertinggi' : 'Kunci'} {HURUF[baik]}. {x.opsi[baik]}. {x.bahas}</p></li>; })}</ol>
        <button type="button" className="tb" onClick={ulang}>Ulangi simulasi</button>
      </div> : <>
        <div className="tabs" role="group" aria-label="Bagian ujian">{BAGIAN.map((s) => { const milik = SOAL.map((x, i) => [x.s, i] as const).filter(([x]) => x === s); return <button key={s} type="button" className={'tab' + (q.s === s ? ' current' : '')} aria-current={q.s === s || undefined} onClick={() => ke(milik.find(([, i]) => simpan[i] === undefined)?.[1] ?? milik[0][1])}><b>{s}</b><span>{milik.filter(([, i]) => simpan[i] !== undefined).length}/{milik.length}</span></button>; })}</div>
        <div className="exam">
          <section className="question">
            <div className="row"><h3 ref={judul} tabIndex={-1}><span className="tag">{q.s}</span> Soal {n + 1} <small>dari {SOAL.length}</small></h3><button type="button" className="tb alt mobile" aria-expanded={buka} aria-controls="lc-nomor" onClick={() => setBuka((b) => !b)}><LayoutGrid aria-hidden="true" />Nomor soal</button></div>
            <p className="stem">{q.isi}</p>
            <fieldset><legend>Pilih satu jawaban</legend>{q.opsi.map((o, i) => <label key={o} className="choice"><input type="radio" name="lc-jawab" checked={terpilih === i} onChange={() => setPilih(i)} /><b>{HURUF[i]}</b><span>{o}</span></label>)}</fieldset>
            <label className="flag"><input type="checkbox" checked={!!ragu[n]} onChange={(e) => setRagu((r) => ({ ...r, [n]: e.target.checked }))} /><Flag aria-hidden="true" /><span>Ragu-ragu, tandai untuk ditinjau</span></label>
            <div className="actions"><button type="button" className="tb alt" disabled={!n} onClick={() => ke(n - 1)}><ArrowLeft aria-hidden="true" />Sebelumnya</button><button type="button" className="tb" onClick={maju}>{draf ? (akhir ? 'Simpan jawaban' : 'Simpan dan lanjut') : akhir ? 'Selesai ujian' : terpilih !== null ? 'Soal berikutnya' : 'Lewati'}<ArrowRight aria-hidden="true" /></button></div>
          </section>
          <aside id="lc-nomor" className={buka ? 'open' : ''} aria-label="Nomor soal">
            <b className="kepala-nomor">Semua nomor</b>
            <div className="answer-progress"><span>{jawab} dari {SOAL.length} terjawab</span><progress value={jawab} max={SOAL.length} aria-label="Soal terjawab" /></div>
            <div className="numbers">{SOAL.map((x, i) => <button key={x.isi} type="button" className={(simpan[i] !== undefined ? 'saved' : '') + (ragu[i] ? ' marked' : '')} aria-current={i === n ? 'step' : undefined} aria-label={`Soal ${i + 1}, ${simpan[i] !== undefined ? 'tersimpan' : 'kosong'}${ragu[i] ? ', ragu' : ''}`} onClick={() => ke(i)}>{i + 1}</button>)}</div>
            <p className="legend"><i className="sw saved" />Tersimpan<i className="sw" />Kosong<i className="sw marked" />Ragu</p>
          </aside>
        </div>
      </>}
      <dialog ref={dialog} aria-labelledby="lc-selesai"><h3 id="lc-selesai">Selesai ujian sekarang?</h3><p>{jawab === SOAL.length ? 'Semua soal sudah terjawab.' : `${SOAL.length - jawab} soal masih kosong dan bernilai nol.`}{locale === 'en' && <span lang="en"> (Finish and see your score?)</span>}</p><div className="row"><button type="button" className="tb alt" onClick={() => dialog.current?.close()}>Kembali ke soal</button><button type="button" className="tb" onClick={() => { dialog.current?.close(); setUsai(true); }}>Selesai dan lihat nilai</button></div></dialog>
    </div>
  );
}
