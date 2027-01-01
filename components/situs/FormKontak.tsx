'use client';

import { useRef, useState, type FormEvent } from 'react';
import { getContact } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';
import { getAttributionForForm } from '@/lib/attribution';
import { isInquiryCategory, getJobSeekCTAContext } from '@/lib/inquiry-categories';
import { analytics } from '@/lib/analytics';

const KOSONG = { name: '', email: '', phone: '', company: '', category: '', message: '', budget: '', consent: false };
type Data = typeof KOSONG;
type Salah = Partial<Record<keyof Data, string>>;
const WAJIB = ['name', 'email', 'category', 'message', 'consent'] as const;
const LAYANAN = ['technology', 'imagery', 'consultancy'], LAIN = ['general', 'partnership', 'career'];

export function FormKontak({ locale, kategori }: { locale: Locale; kategori: string }) {
  const t = getContact(locale), u = teks(locale);
  const [data, setData] = useState<Data>({ ...KOSONG, category: kategori });
  const [salah, setSalah] = useState<Salah>({});
  const [tahap, setTahap] = useState<'isi' | 'kirim' | 'sukses' | 'gagal'>('isi');
  const [kabar, setKabar] = useState<'tanya' | 'kirim' | 'sudah' | 'gagal'>('tanya');
  const mulai = useRef(false), jalan = useRef(false), form = useRef<HTMLFormElement>(null), selesai = useRef<HTMLHeadingElement>(null);

  const ubah = <K extends keyof Data>(k: K, v: Data[K]) => {
    if (!mulai.current) { mulai.current = true; analytics.formStart('contact'); }
    setData((d) => ({ ...d, [k]: v }));
    setSalah((s) => ({ ...s, [k]: undefined }));
    if (k === 'category') {
      const url = new URL(location.href);
      if (isInquiryCategory(v)) url.searchParams.set('product', v); else url.searchParams.delete('product');
      history.replaceState(history.state, '', url);
    }
  };
  const periksa = (d: Data) => {
    const s: Salah = {};
    for (const k of WAJIB) if (!(typeof d[k] === 'string' ? (d[k] as string).trim() : d[k])) s[k] = t.validation.required;
    if (!s.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) s.email = t.validation.invalidEmail;
    if (!s.message && d.message.trim().length < 10) s.message = t.validation.minLength.replace('{min}', '10');
    return s;
  };
  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    if (jalan.current) return;
    const s = periksa(data), pertama = WAJIB.find((k) => s[k]);
    setSalah(s);
    if (pertama) { form.current?.querySelector<HTMLElement>(`[name="${pertama}"]`)?.focus(); return; }
    jalan.current = true; setTahap('kirim');
    try {
      const url = new URL(location.href), c = getJobSeekCTAContext(url.searchParams.get('source'), url.searchParams.get('cta'));
      const r = await fetch('/api/inquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, ...getAttributionForForm(), current_page: url.pathname + (c ? `?source=${c.source}&cta=${c.cta}` : ''), locale }),
      });
      if (!r.ok || (await r.json()).success !== true) throw new Error('gagal');
      analytics.formSubmit('contact', data.category);
      setTahap('sukses');
      requestAnimationFrame(() => selesai.current?.focus());
    } catch { setTahap('gagal'); } finally { jalan.current = false; }
  };
  const langganan = async () => {
    setKabar('kirim');
    try {
      const r = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email, name: data.name, locale }) });
      setKabar(r.ok ? 'sudah' : 'gagal');
    } catch { setKabar('gagal'); }
  };

  if (tahap === 'sukses') return (
    <div className="sukses">
      <h2 ref={selesai} tabIndex={-1}>{t.success.headline}</h2>
      <p>{t.success.body}</p>
      <div className="kabar" aria-live="polite">
        {kabar === 'sudah' ? <p>{t.newsletter.thanks}</p> : <><p>{t.newsletter.body}</p><button type="button" className="tombol garis" disabled={kabar === 'kirim'} onClick={langganan}>{t.newsletter.accept}</button>{kabar === 'gagal' && <p className="salah">{t.submissionError}</p>}</>}
      </div>
      <button type="button" className="tautan" onClick={() => { setData(KOSONG); setTahap('isi'); setKabar('tanya'); }}>{t.success.another}</button>
    </div>
  );

  const sifat = (k: keyof Data, bantu?: boolean) => ({
    id: `k-${k}`, name: k, 'aria-invalid': salah[k] ? true : undefined,
    'aria-describedby': [salah[k] && `k-${k}-salah`, bantu && `k-${k}-bantu`].filter(Boolean).join(' ') || undefined,
  });
  const pesan = (k: keyof Data) => salah[k] && <p className="salah" id={`k-${k}-salah`}>{salah[k]}</p>;
  const pilihan = (nilai: (v: string) => boolean) => t.form.categories.filter((c) => nilai(c.value)).map((c) => <option key={c.value} value={c.value}>{c.label}</option>);

  return (
    <form ref={form} className="form" onSubmit={kirim} noValidate>
      <p className="kecil penuh">{u.kontak.wajib}</p>
      <div className="kolom"><label htmlFor="k-name">{t.form.name} *</label><input {...sifat('name')} type="text" autoComplete="name" required value={data.name} onChange={(e) => ubah('name', e.target.value)} />{pesan('name')}</div>
      <div className="kolom"><label htmlFor="k-email">{t.form.email} *</label><input {...sifat('email')} type="email" autoComplete="email" required value={data.email} onChange={(e) => ubah('email', e.target.value)} />{pesan('email')}</div>
      <div className="kolom"><label htmlFor="k-phone">{t.form.phone}</label><input {...sifat('phone', true)} type="tel" autoComplete="tel" value={data.phone} onChange={(e) => ubah('phone', e.target.value)} /><p className="kecil" id="k-phone-bantu">{t.form.phoneHelper}</p></div>
      <div className="kolom"><label htmlFor="k-company">{t.form.company}</label><input {...sifat('company', true)} type="text" autoComplete="organization" value={data.company} onChange={(e) => ubah('company', e.target.value)} /><p className="kecil" id="k-company-bantu">{t.form.companyHelper}</p></div>
      <div className="kolom"><label htmlFor="k-category">{t.form.category} *</label>
        <select {...sifat('category')} required value={data.category} onChange={(e) => ubah('category', e.target.value)}>
          <option value="">{t.form.categoryPlaceholder}</option>
          <optgroup label={u.kontak.layanan}>{pilihan((v) => LAYANAN.includes(v))}</optgroup>
          <optgroup label={u.kontak.produk}>{pilihan((v) => !LAYANAN.includes(v) && !LAIN.includes(v))}</optgroup>
          <optgroup label={u.kontak.lainnya}>{pilihan((v) => LAIN.includes(v))}</optgroup>
        </select>{pesan('category')}</div>
      <div className="kolom"><label htmlFor="k-budget">{t.form.budget}</label>
        <select {...sifat('budget', true)} value={data.budget} onChange={(e) => ubah('budget', e.target.value)}><option value="">{t.form.budgetPlaceholder}</option>{t.form.budgets.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}</select><p className="kecil" id="k-budget-bantu">{t.form.budgetHelper}</p></div>
      <div className="kolom penuh"><label htmlFor="k-message">{t.form.message} *</label><textarea {...sifat('message', true)} rows={6} required value={data.message} onChange={(e) => ubah('message', e.target.value)} />{pesan('message')}<p className="kecil" id="k-message-bantu">{t.form.messageHelper}</p></div>
      <div className="kolom penuh"><label className="setuju"><input {...sifat('consent')} type="checkbox" required checked={data.consent} onChange={(e) => ubah('consent', e.target.checked)} /><span>{t.form.consent} *</span></label>{pesan('consent')}</div>
      <div className="penuh kirim"><button type="submit" className="tombol" disabled={tahap === 'kirim'}>{tahap === 'kirim' ? t.form.sending : t.form.submit}</button>
        <p role="status" className="salah">{tahap === 'gagal' ? t.submissionError : Object.values(salah).some(Boolean) ? u.kontak.periksa : ''}</p></div>
    </form>
  );
}
