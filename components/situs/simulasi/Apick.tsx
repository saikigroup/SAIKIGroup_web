'use client';

import { useEffect, useRef, useState } from 'react';
import { CircleCheck, ClipboardPaste, Clock3, Copy, List, LogOut } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

type Jenis = 'pilih' | 'setuju' | 'tulis';
type Catatan = { jam: string; jenis: 'keluar' | 'tempel' | 'salin'; isi: string };
const jamIni = () => new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
const hitungan = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Meniru ruang tes apick (components/room): kepala dengan waktu, garis kemajuan, pilihan berkotak, dan penutup soal. */
export function Apick({ locale }: { locale: Locale }) {
  const en = locale === 'en', t = (a: string, b: string) => (en ? b : a);
  const SOAL: { id: string; jenis: Jenis; isi: string; opsi?: string[] }[] = [
    { id: 'a', jenis: 'pilih', isi: t('Mesin A menyelesaikan pesanan dalam 6 jam, mesin B dalam 12 jam. Keduanya mulai bersama, lalu A berhenti setelah 2 jam. Berapa jam lagi yang dibutuhkan B?', 'Machine A finishes an order in 6 hours and machine B in 12 hours. They start together, then A stops after 2 hours. How many more hours does B need?'), opsi: [3, 4, 5, 6].map((n) => t(`${n} jam`, `${n} hours`)) },
    { id: 'b', jenis: 'setuju', isi: t('Saya menyelesaikan apa yang saya mulai, walaupun tidak ada yang mengecek.', 'I finish what I start, even when nobody checks.'), opsi: en ? ['Strongly disagree', 'Disagree', 'Neither agree nor disagree', 'Agree', 'Strongly agree'] : ['Sangat tidak setuju', 'Tidak setuju', 'Netral', 'Setuju', 'Sangat setuju'] },
    { id: 'c', jenis: 'tulis', isi: t('Pelanggan mau pesan hari ini kalau produknya bisa melakukan sesuatu. Anda yakin bisa, tapi belum pernah melihatnya. Apa jawaban Anda?', 'A customer will order today if the product can do something. You are sure it can, but you have never seen it. What do you answer?') },
  ];
  const [urut, setUrut] = useState([0, 1, 2]), [di, setDi] = useState(0), [jawab, setJawab] = useState<Record<string, string>>({}), [sisa, setSisa] = useState(720);
  const [tutup, setTutup] = useState(false), [kabar, setKabar] = useState<number | null>(null), [tempel, setTempel] = useState(false), [daftar, setDaftar] = useState(false), [selesai, setSelesai] = useState(false), [catatan, setCatatan] = useState<Catatan[]>([]);
  const kotak = useRef<HTMLDivElement>(null), terlihat = useRef(false), pergi = useRef(0), usai = useRef(false), posisi = useRef(0), huruf = useRef<HTMLParagraphElement>(null);
  useEffect(() => { usai.current = selesai; posisi.current = di; }, [selesai, di]);
  const catat = (jenis: Catatan['jenis'], isi: string) => setCatatan((c) => [{ jam: jamIni(), jenis, isi }, ...c].slice(0, 99));

  useEffect(() => { if (selesai) return; const w = setInterval(() => setSisa((s) => (s > 1 ? s - 1 : 720)), 1000); return () => clearInterval(w); }, [selesai]);
  useEffect(() => {
    const el = kotak.current; if (!el) return;
    const lihat = new IntersectionObserver(([x]) => { terlihat.current = x.isIntersecting; }, { threshold: .35 }); lihat.observe(el);
    const keluar = () => { if (!terlihat.current || usai.current || pergi.current) return; pergi.current = performance.now(); setTutup(true); };
    const kembali = () => {
      if (!pergi.current || document.hidden) return;
      const d = Math.max(1, Math.round((performance.now() - pergi.current) / 1000)); pergi.current = 0; setTutup(false); setKabar(d);
      catat('keluar', en ? `Left for ${d} sec` : `Keluar ${d} detik`);
      // Seperti di apick: soal yang sedang terbuka pindah ke urutan terakhir.
      setUrut((u) => { const k = posisi.current; return k >= u.length - 1 ? u : [...u.slice(0, k), ...u.slice(k + 1), u[k]]; });
    };
    const ganti = () => (document.hidden ? keluar() : kembali());
    window.addEventListener('blur', keluar); window.addEventListener('focus', kembali); document.addEventListener('visibilitychange', ganti);
    return () => { lihat.disconnect(); window.removeEventListener('blur', keluar); window.removeEventListener('focus', kembali); document.removeEventListener('visibilitychange', ganti); };
  }, [en]);

  const soal = SOAL[urut[di]], isi = jawab[soal.id] ?? '', sudah = (s: typeof soal) => !!(jawab[s.id] ?? '').trim(), n = SOAL.filter(sudah).length, akhir = di === SOAL.length - 1;
  const ke = (k: number) => { setDi(k); setDaftar(false); setTempel(false); requestAnimationFrame(() => huruf.current?.focus({ preventScroll: true })); };
  const tolak = (e: React.SyntheticEvent) => { e.preventDefault(); setTempel(true); catat('tempel', t('Mencoba menempel jawaban', 'Tried to paste an answer')); };
  const ulang = () => { setJawab({}); setUrut([0, 1, 2]); setDi(0); setSisa(720); setKabar(null); setCatatan([]); setSelesai(false); };
  const ikon = { keluar: LogOut, tempel: ClipboardPaste, salin: Copy };

  return (
    <div className="sim sim-ap" ref={kotak}>
      <div className="ruang" onCopy={(e) => { e.preventDefault(); if (!selesai) catat('salin', t('Mencoba menyalin soal', 'Tried to copy the question')); }}>
        <div className="atas"><strong>Toko Contoh</strong><span className="waktu" role="timer" aria-label={t('Sisa waktu', 'Time left')}><Clock3 aria-hidden="true" />{hitungan(sisa)}</span></div>
        <div className="s-isi">
          {selesai ? <div className="selesai"><h3 tabIndex={-1}>{t('Tes Anda sudah selesai', 'Your test is complete')}</h3><p>{t('Terima kasih. Toko Contoh sudah menerima jawaban Anda. Halaman ini boleh ditutup.', 'Thank you. Toko Contoh has received your answers. You can close this page.')}</p><button type="button" className="btn" onClick={ulang}>{t('Ulangi tes contoh', 'Take the sample again')}</button></div> : <>
            <div className="lajur"><strong>{t(`Soal ${di + 1} dari ${SOAL.length}`, `Question ${di + 1} of ${SOAL.length}`)}</strong><small role="status">{n > 0 && <><CircleCheck aria-hidden="true" />{t('Tersimpan', 'Saved')}</>}</small></div>
            <div className="maju" aria-hidden="true"><b style={{ width: `${(n / SOAL.length) * 100}%` }} /></div>
            <p className="jumlah">{t(`${n} dari ${SOAL.length} sudah dijawab`, `${n} of ${SOAL.length} answered`)}</p>
            {kabar !== null && !tutup && <div className="pita" role="status"><p><strong>{t('Selamat datang kembali.', 'Welcome back.')}</strong> {t(`Halaman tes tidak terlihat selama ${kabar} detik. Ini ditandai sebagai kemungkinan kecurangan, dan tim rekrutmen bisa melihatnya. Soal yang tadi terbuka sekarang ada di urutan terakhir.`, `The test page was out of view for ${kabar} seconds. This is marked as possible cheating, and the hiring team can see it. The question you had open now waits at the end.`)}</p><button type="button" className="btn alt" onClick={() => setKabar(null)}>{t('Mengerti', 'I understand')}</button></div>}
            <div className="lembaran">
              {tutup && <div className="samar"><strong>{t('Soal disembunyikan', 'The question is hidden')}</strong><span>{t('Klik di sini untuk melanjutkan. Jendela lain sempat aktif.', 'Click here to continue. Another window was active.')}</span></div>}
              <div className="s-tanya" data-tutup={tutup || undefined}>
                <p className="ask" ref={huruf} tabIndex={-1} id="ap-soal">{soal.jenis === 'setuju' ? `“${soal.isi}”` : soal.isi}</p>
                {daftar ? <div className="nomor"><p>{n === SOAL.length ? t('Semua sudah dijawab.', 'All answered.') : t(`${SOAL.length - n} belum dijawab.`, `${SOAL.length - n} without an answer.`)}</p><div>{urut.map((x, k) => <button type="button" key={x} className="btn alt" data-sudah={sudah(SOAL[x]) || undefined} aria-current={k === di || undefined} onClick={() => ke(k)}>{k + 1}</button>)}</div></div>
                  : soal.jenis === 'tulis' ? <label className="kolom">{t('Jawaban Anda', 'Your answer')}<textarea rows={6} value={isi} maxLength={1200} onPaste={tolak} onDrop={tolak} onChange={(e) => { setTempel(false); setJawab((j) => ({ ...j, [soal.id]: e.target.value })); }} />{tempel && <small className="s-salah" role="alert">{t('Tempel dimatikan di tes ini. Ketik sendiri jawaban Anda.', 'Pasting is off in this test. Type your answer yourself.')}</small>}<small>{kata(isi)} {t('kata. Tulis 20 sampai 60 kata.', 'words. Write 20 to 60 words.')}</small></label>
                  : <fieldset aria-describedby="ap-soal"><legend>{soal.jenis === 'setuju' ? t('Seberapa cocok pernyataan ini dengan Anda saat bekerja?', 'How well does this describe you at work?') : t('Pilih satu jawaban', 'Choose one answer')}</legend>{soal.opsi!.map((o) => <label key={o} className="opsi-kotak"><input type="radio" name={'ap-' + soal.id} checked={isi === o} onChange={() => setJawab((j) => ({ ...j, [soal.id]: o }))} /><span>{o}</span></label>)}</fieldset>}
                <small className="tanpa">{t('Bantuan AI tidak diizinkan di tes ini.', 'AI help is not allowed in this test.')}</small>
                <div className="kemudi"><button type="button" className="btn alt" disabled={!di} onClick={() => ke(di - 1)}>{t('Kembali', 'Back')}</button><button type="button" className="btn alt" aria-pressed={daftar} onClick={() => setDaftar((d) => !d)}><List aria-hidden="true" /><span>{t('Daftar soal', 'Questions')}</span></button><button type="button" className="btn" onClick={() => (akhir ? setSelesai(true) : ke(di + 1))}>{akhir ? t('Selesaikan', 'Finish part') : sudah(soal) ? t('Lanjut', 'Next') : t('Lewati', 'Skip')}</button></div>
              </div>
            </div>
          </>}
        </div>
        <small className="kaki-tes">{t('Tes dari', 'Test by')} <b>apick</b> {t('untuk', 'for')} Toko Contoh</small>
      </div>
      <div className="tim">
        <h3>{t('Catatan untuk tim', 'Notes for the team')}</h3>
        <dl className="jumlah-tanda">{([['keluar', t('Keluar dari tes', 'Left the test')], ['tempel', t('Mencoba menempel', 'Tried to paste')], ['salin', t('Mencoba menyalin', 'Tried to copy')]] as const).map(([j, x]) => { const I = ikon[j], banyak = catatan.filter((c) => c.jenis === j).length; return <div key={j} data-ada={banyak > 0 || undefined}><dt><I aria-hidden="true" />{x}</dt><dd>{banyak}</dd></div>; })}</dl>
        {catatan.length ? <ul aria-live="polite">{catatan.slice(0, 4).map((c, k) => <li key={catatan.length - k}><time>{c.jam}</time><span>{c.isi}</span></li>)}</ul> : <p>{t('Belum ada tanda. Coba pindah tab, lalu kembali ke sini.', 'No signs yet. Try switching tabs, then come back here.')}</p>}
        <p className="s-kecil">{t('Tanda ini tidak mengubah skor. Tim membacanya di samping hasil tes.', 'These signs do not change the score. The team reads them beside the result.')}</p>
      </div>
    </div>
  );
}
