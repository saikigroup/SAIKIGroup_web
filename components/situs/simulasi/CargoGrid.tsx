'use client';

import { useState } from 'react';
import { Check, ClipboardList, FileCheck, Search, Truck } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

const VENDOR = [['Sinar Logistics', 7800000], ['Majujaya Carrier', 8200000], ['Samudra Lines', 8500000]] as const;
const SOPIR = [['Joko Susilo', 'Hino Wingbox (B 9801 TX)'], ['Andi Wijaya', 'Fuso Tronton (B 9142 SF)']] as const;
const rp = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

const Kosong = ({ I, isi }: { I: typeof Truck; isi: string }) => <div className="kosong"><I aria-hidden="true" /><p>{isi}</p></div>;

/** Meniru LiveDemoSandbox di cargogrid.net: empat tab, panel timbul dan cekung, data contoh. */
export function CargoGrid({ locale }: { locale: Locale }) {
  const en = locale === 'en', t = (a: string, b: string) => (en ? b : a);
  const [tab, setTab] = useState(0), [vendor, setVendor] = useState(0), [harga, setHarga] = useState(12000000), [hitung, setHitung] = useState(false);
  const [sopir, setSopir] = useState(0), [jalan, setJalan] = useState(false), [resi, setResi] = useState('CG-9104'), [cari, setCari] = useState('CG-9104'), [tagih, setTagih] = useState(false);
  const beli = VENDOR[vendor][1], untung = harga - beli, persen = Math.round((untung / harga) * 100), aman = persen >= 15, tol = 450000, total = (harga + tol) * 1.11;
  const tabs = [[ClipboardList, t('Komersial (RFQ)', 'Commercial (RFQ)')], [Truck, t('Dispatch Operasional', 'Operations Dispatch')], [Search, t('Tracking Klien', 'Client Tracking')], [FileCheck, t('Billing Keuangan', 'Finance Billing')]] as const;
  const pindah = (e: React.KeyboardEvent) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = (tab + d + 4) % 4; setTab(n); document.getElementById('cg-tab-' + n)?.focus(); } };

  return (
    <div className="sim sim-cg">
      <div className="tabs" role="tablist" aria-label={t('Modul CargoGrid', 'CargoGrid modules')} onKeyDown={pindah}>
        {tabs.map(([I, x], i) => <button key={x} type="button" role="tab" id={'cg-tab-' + i} aria-selected={i === tab} aria-controls="cg-layar" tabIndex={i === tab ? 0 : -1} onClick={() => setTab(i)}><I aria-hidden="true" /><span>{x}</span></button>)}
      </div>
      <div className="bingkai">
        <div className="palang"><span className="lampu" aria-hidden="true"><i /><i /><i /></span><b>CargoGrid Demo Workspace</b><span className="s-data"><i aria-hidden="true" />{t('Data Demo Simulasi', 'Simulated Demo Data')}</span></div>
        <div className="layar" id="cg-layar" role="tabpanel" aria-labelledby={'cg-tab-' + tab} key={tab}>
          {tab === 0 && <>
            <header><div><h3>{t('Commercial Pricing Calculator', 'Commercial Pricing Costing')}</h3><p className="mono">RFQ-2026-90412: Jakarta (Tanjung Priok) → Surabaya (Tanjung Perak)</p></div><span className="cip">Cargo: FCL 1x40&apos; Dry Container</span></header>
            <div className="dua-panel">
              <div className="cekung">
                <p className="label teal">{t('Langkah 1: Pilih Vendor & Estimasi Margin', 'Step 1: Select carrier & adjust price')}</p>
                <p className="s-tanya">{t('Pilih Vendor Terdaftar (Procurement Rate):', 'Select Vendor Contract Rate (Procurement):')}</p>
                <div className="vendor">{VENDOR.map(([nama, biaya], i) => <button key={nama} type="button" className="s-pilihan" aria-pressed={i === vendor} onClick={() => { setVendor(i); setHitung(false); }}><b>{nama}</b><span>{rp(biaya)}</span></button>)}</div>
                <label className="geser"><span>{t('Kalkulasi Selling Price Penawaran:', 'Configure Offer Selling Price:')}<b>{rp(harga)}</b></span><input type="range" min={9000000} max={15000000} step={500000} value={harga} aria-valuetext={rp(harga)} onChange={(e) => { setHarga(+e.target.value); setHitung(false); }} /></label>
                <button type="button" className="utama" onClick={() => setHitung(true)}>{t('Kalkulasi Win-Margin Guardrail', 'Run Win-Margin Guardrail')} →</button>
              </div>
              <div className="timbul" aria-live="polite">
                <p className="label">{t('Kalkulasi Otomatis Margin:', 'Automated compliance verification:')}</p>
                {hitung ? <div className="s-hasil">
                  <p className="baris"><span>Buying Cost ({VENDOR[vendor][0]}):</span><b>{rp(beli)}</b></p>
                  <p className="baris"><span>Selling Price ({t('Penawaran', 'Offered')}):</span><b>{rp(harga)}</b></p>
                  <p className="label">{t('Estimasi margin keuntungan:', 'Estimated profit margin:')}</p>
                  <p className={'s-besar ' + (aman ? 'hijau' : 'merah')}>{rp(untung)}</p>
                  <p className={'cap ' + (aman ? 'hijau' : 'merah')}>Margin: {persen}% • {aman ? t('AMAN', 'COMPLIANT') : t('DI BAWAH BATAS', 'BELOW LIMIT')}</p>
                  <p className={'s-kabar ' + (aman ? 'hijau' : 'merah')}>{aman && <Check aria-hidden="true" />}<span>{aman ? t('Margin di atas batas minimal 15%. Tombol "Kirim Penawaran Harga PDF" aktif.', 'The margin meets the 15% company rule. "Publish Digital PDF Quotation" is enabled.') : t('Margin di bawah batas minimal 15%. Penawaran ini ditahan sebelum terkirim.', 'The margin is below the 15% company rule. This quotation is held before it goes out.')}</span></p>
                </div> : <Kosong I={ClipboardList} isi={t('Ubah parameter di kiri dan klik tombol kalkulasi untuk melihat estimasi margin.', 'Adjust the settings, then calculate an estimated margin preview.')} />}
              </div>
            </div>
          </>}
          {tab === 1 && <>
            <header><div><h3>Operations Dispatch &amp; Fleet Routing</h3><p className="mono">Job Order: #CG-9104 • {t('Jakarta Utara ke Surabaya Timur', 'North Jakarta to East Surabaya')}</p></div><span className="cip">{t('Rute Darat: FTL Box Truck', 'Road Trip: FTL Box Truck')}</span></header>
            <div className="dua-panel rata">
              <div className="cekung">
                <p className="label teal">{t('Langkah 1: Assign Driver Armada', 'Step 1: Assign driver & vehicle')}</p>
                <p className="s-tanya">{t('Pilih Driver Tersedia di Pool:', 'Select Available Driver from Fleet Pool:')}</p>
                {SOPIR.map(([nama, mobil], i) => <label key={nama} className="s-pilihan sopir" data-pilih={i === sopir || undefined}><input type="radio" name="cg-sopir" checked={i === sopir} onChange={() => { setSopir(i); setJalan(false); }} /><span><b>{nama}</b><span>{mobil}</span></span><em>Ready</em></label>)}
                <button type="button" className="utama" onClick={() => setJalan(true)}>{t('Dispatch Supir via Driver App', 'Dispatch via Mobile Driver App')} →</button>
              </div>
              <div className="timbul" aria-live="polite">
                <p className="label">{t('Simulasi Dispatch Monitor:', 'Simulated dispatch monitor:')}</p>
                {jalan ? <div className="s-hasil">
                  <div className="kotak"><p><span className="label">{t('Supir bertugas:', 'Assigned driver:')}</span><b>{SOPIR[sopir][0]}</b></p><p><span className="label">{t('Status driver portal:', 'App connected state:')}</span><b className="hijau">● {t('ON TRIP (SIMULASI)', 'ON TRIP (SIMULATED)')}</b></p></div>
                  <ol className="jalur"><li><b>Jakarta (Tanjung Priok)</b><span>{t('Pick-up selesai & manifest dicetak', 'Cargo loaded & manifest printed')}</span></li><li className="kini"><b>Semarang (Rest Area Tol)</b><span>{t('In Transit • Driver melaporkan aman', 'In Transit • Driver reported all clear')}</span></li><li className="nanti"><b>Surabaya (Tanjung Perak)</b><span>{t('Scheduled Arrival • ePOD pending', 'Arrival pending • ePOD incomplete')}</span></li></ol>
                </div> : <Kosong I={Truck} isi={t('Klik "Dispatch Supir" untuk mengirim order langsung ke smartphone driver.', 'Select a driver and click "Dispatch" to send the order to their phone.')} />}
              </div>
            </div>
          </>}
          {tab === 2 && <>
            <header><div><h3>{t('White-Label Customer Portal Tracking', 'Branded Public Tracking Console')}</h3><p>{t('Halaman pelacakan berlogo brand logistik Anda sendiri.', 'A tracking portal that carries your own company logo.')}</p></div><p className="kanan"><span className="label">{t('Customer portal URL:', 'Custom portal domain:')}</span><b className="mono teal">tracking.perusahaan-anda.com</b></p></header>
            <form className="cekung" onSubmit={(e) => { e.preventDefault(); setCari(resi.trim().toUpperCase()); }}>
              <label className="label" htmlFor="cg-resi">{t('Masukkan nomor kontainer / resi pengiriman:', 'Enter container number or booking code:')}</label>
              <div className="s-cari"><span><Search aria-hidden="true" /><input id="cg-resi" type="text" value={resi} onChange={(e) => setResi(e.target.value)} placeholder="CG-9104" autoComplete="off" /></span><button type="submit" className="utama">{t('Lacak Pengiriman', 'Search Code')}</button></div>
            </form>
            {cari === 'CG-9104' ? <div className="timbul lacak" aria-live="polite">
              <div className="atas"><p><span className="label">{t('Kode booking:', 'Booking code:')}</span><b className="mono">CG-9104 • PT Contoh Otomotif</b></p><p className="kanan"><span className="label">{t('Status cargo:', 'Shipment status:')}</span><b className="cap teal">IN TRANSIT (ON TIME)</b></p></div>
              <div className="tiga"><p><span className="label">{t('Asal pengiriman:', 'Origin hub:')}</span><b>Tanjung Priok, Jakarta</b></p><p><span className="label">{t('Tujuan pengiriman:', 'Destination hub:')}</span><b>Rungkut, Surabaya</b></p><p><span className="label">{t('Estimasi tiba (ETA):', 'Estimated arrival (ETA):')}</span><b>{t('08 Juli 2026 • 14:00 WIB', 'July 08, 2026 • 14:00 GMT+7')}</b></p></div>
              <div className="kotak"><b>{t('Dokumen Digital Tersedia:', 'Digital Documents Available:')}</b><span className="berkas"><span><FileCheck aria-hidden="true" />{t('Surat Jalan', 'Delivery Order')}</span><span><FileCheck aria-hidden="true" />{t('ePOD Bukti Terima', 'Signed ePOD')}</span></span></div>
            </div> : <p className="timbul takada" role="status">{t('No. resi tidak ditemukan. Coba ketik "CG-9104" di kolom di atas.', 'Tracking number not found. Type "CG-9104" in the field above.')}</p>}
          </>}
          {tab === 3 && <>
            <header><div><h3>{t('Finance Billing Readiness Dashboard', 'Billing Readiness Validation Dashboard')}</h3><p>{t('Verifikasi bukti pengiriman, lalu cetak invoice tanpa input ulang data.', 'Verify delivery documents, then create the invoice without retyping any data.')}</p></div><span className="cip hijau">{t('MODUL AR / AP', 'AR / AP MODULE')}</span></header>
            <div className="dua-panel rata">
              <div className="cekung">
                <p className="label teal">{t('Dokumen Bukti Operasional Terverifikasi:', 'Verified operational proofs:')}</p>
                {[[t('Bukti Tanda Terima POD Fisik:', 'Physical Paper POD Receipt:'), 'UPLOADED'], [t('Verifikasi Manifest Supir:', 'Driver Route Log Match:'), 'PASSED'], [t('Biaya Tambahan (Surcharge / Tol):', 'Tolls & Port Surcharges:'), 'RECONCILED']].map(([a, b]) => <p key={a} className="periksa"><span>{a}</span><b className="hijau"><Check aria-hidden="true" />{b}</b></p>)}
                <button type="button" className="utama oranye" onClick={() => setTagih(true)}>{t('Cetak Tax-Compliant E-Invoice', 'Generate Tax E-Invoice Draft')} →</button>
              </div>
              <div className="timbul" aria-live="polite">
                <p className="label">{t('E-Invoice Draft Preview:', 'Digital e-invoice draft preview:')}</p>
                {tagih ? <div className="faktur">
                  <div className="atas"><p><b className="teal">CARGOGRID PLATFORM</b><span>Jakarta, Indonesia</span></p><p className="kanan"><b>{t('FAKTUR TAGIHAN', 'INVOICE')}</b><span>No: INV-2026-90412</span></p></div>
                  <p>{t('Ditujukan kepada:', 'Billed to:')} <b>PT Contoh Otomotif</b></p>
                  <p className="baris"><span>{t('Biaya Pengiriman Kontainer 40ft Dry', 'Ocean Freight Fee (40ft Container)')}</span><b>{rp(harga)}</b></p>
                  <p className="baris"><span>{t('Surcharge Tol & Manifest Handling', 'Toll & Manifest Handling Surcharge')}</span><b>{rp(tol)}</b></p>
                  <p className="baris total"><span>{t('Grand Total (PPN 11% inc):', 'Grand Total (11% VAT inc):')}</span><b>{rp(total)}</b></p>
                  <p className="s-kabar hijau"><Check aria-hidden="true" /><span>{t('Sukses. Jurnal AR & buku besar diposting otomatis.', 'Done. Accounts receivable and the general ledger are updated.')}</span></p>
                </div> : <Kosong I={FileCheck} isi={t('Klik "Cetak E-Invoice" untuk melihat tagihan yang dibuat otomatis dari data di atas.', 'Click "Generate E-Invoice" to compose the draft from the operational records.')} />}
              </div>
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}
