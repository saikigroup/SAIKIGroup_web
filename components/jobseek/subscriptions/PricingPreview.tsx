'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { recommend, quickUsage, type Catalog, type Language, type Plan, type Usage } from './logic.mjs';
import { translations, quickFields, presets, quickLimits } from './copy';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ComparisonMatrix, PlanIcon } from './ComparisonMatrix';
import { X } from 'lucide-react';
import './pricing.css';

const featured = ['job_search','job_fit','cv_optimization','question_prediction','answer_generation','stt_minutes'];
const number = (n: number, locale: Language) => new Intl.NumberFormat(locale === 'id' ? 'id-ID':'en-US',{maximumFractionDigits:2}).format(n);
const money = (n:number,locale:Language) => `Rp${number(n,locale)}`;
const newQuick = (index:number):Usage => Object.fromEntries(quickFields.map(([key],i)=>[key,presets[index].v[i]]));
const emptyUsage = (catalog:Catalog) => Object.fromEntries(catalog.features.map(f=>[f.key,0]));
const periodLabel=(period:string,locale:Language)=>(({daily:locale==='id'?'per hari':'per day',weekly:locale==='id'?'per minggu':'per week',monthly:locale==='id'?'per bulan':'per month',license_period:locale==='id'?'per masa lisensi':'per license'} as Record<string,string>)[period]??period);
const sanitizedInt = (s:string,max=10000) => Math.min(max, Math.max(0, Math.floor(Number(s)||0)));

function CapacityArt({plan,index}:{plan:Plan;index:number}){return <div className="jp-capacity jp-capacity-lucide" aria-hidden="true"><div className="jp-plan-icon"><PlanIcon code={plan.code}/></div><span>{String(index+1).padStart(2,'0')} / 05</span></div>;}

export function PricingPreview({locale,view='pricing',planCode}:{locale:Language;view?:'pricing'|'checkout';planCode?:string}) {
  const [catalog,setCatalog]=useState<Catalog|null>(null);
  const [failed,setFailed]=useState(false);
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/api/jobseek/catalog',{cache:'no-store',signal:controller.signal})
      .then(async res=>{if(!res.ok)throw new Error('catalog_unavailable');const data=await res.json();if(data.ok!==true||typeof data.catalog?.version!=='string')throw new Error('catalog_unavailable');if(!controller.signal.aborted)setCatalog(data.catalog);})
      .catch(()=>{if(!controller.signal.aborted)setFailed(true);});
    return ()=>controller.abort();
  },[retry]);
  if(!catalog)return <section className="jp" id="pricing"><h2>{translations[locale].heading}</h2><p role="status">{failed?(locale==='id'?'Katalog belum dapat diakses. Harga dan rekomendasi paket tidak tersedia.':'Catalog unavailable. Prices and recommendations cannot be displayed.'):(locale==='id'?'Memuat katalog paket…':'Loading subscription catalog…')}</p>{failed&&<button type="button" className="jp-button" onClick={()=>{setFailed(false);setRetry(n=>n+1);}}>{locale==='id'?'Coba lagi':'Retry'}</button>}</section>;
  return <PricingContent key={`${locale}:${view}:${planCode??''}:${catalog.version}`} locale={locale} catalog={catalog} view={view} planCode={planCode}/>;
}
function PricingContent({locale,catalog,view,planCode}:{locale:Language;catalog:Catalog;view:'pricing'|'checkout';planCode?:string}) {
  const router=useRouter();const root=`/${locale}/jobseek-studio`;
  const t=translations[locale];
  const [quick,setQuick]=useState<Usage>(()=>newQuick(0));
  const [usage,setUsage]=useState<Usage>(()=>quickUsage(catalog.features,newQuick(0),emptyUsage(catalog)));
  const [mode,setMode]=useState<'quick'|'advanced'>('quick');
  const [stage,setStage]=useState(0);
  const stages=locale==='id'?['Profil karier','Pencarian kerja dan CV','Persiapan interview','Riset dan diagnostik']:['Career profile','Job search and CV','Interview preparation','Research and diagnostics'];
  const stageFields=[['imports','gaps','conversations','experiences','excel'],['searches','vacancies','optimizations','cvs'],['positions','batches','answers','audioSessions','audioMinutes'],['knowledge','research','connectionTests']];
  const [buffer,setBuffer]=useState(0);
  const selected=view==='checkout'?catalog.plans.find(plan=>plan.code===planCode&&plan.available)??null:null;
  const [quotaPlan,setQuotaPlan]=useState<Plan|null>(null);const quotaDialog=useRef<HTMLDialogElement>(null);
  const openQuota=(plan:Plan)=>setQuotaPlan(plan);
  const [duration,setDuration]=useState(catalog.defaultDuration??1);

  const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [receipt,setReceipt]=useState<{reference:string;status:string;total_idr:number|null}|null>(null);const idempotency=useRef('');
  const l=(id:string,en:string)=>locale==='id'?id:en;
  const submitOrder=async(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();if(!catalog.commercialEnabled)return;if(!selected||busy)return;const fd=new FormData(event.currentTarget);setBusy(true);setError('');try{if(!idempotency.current)idempotency.current=crypto.randomUUID();const response=await fetch('/api/jobseek/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idempotency:idempotency.current,name:fd.get('name'),email:fd.get('email'),whatsapp:fd.get('whatsapp'),career_stage:fd.get('career_stage'),requested_start_date:fd.get('requested_start_date'),notes:fd.get('notes'),package:selected.code,locale,catalog_version:catalog.version,duration_months:duration,terms_accepted:fd.get('terms')==='on',terms_version:'jobseek-terms-001'})});const x=await response.json();if(!response.ok||!x.ok)throw Error('submit');setReceipt(x.data);}catch{setError(l('Pesanan belum dapat dikonfirmasi. Coba kembali dengan data yang sama atau hubungi info@saiki.id.','Order could not be confirmed. Retry with the same information or contact info@saiki.id.'));}finally{setBusy(false);}};

  const recommendation=recommend(catalog,usage,buffer);
  const result=recommendation.recommended;
  const resultRow=recommendation.rows.find(row=>row.plan.code===result?.code);
  useEffect(()=>{if(quotaPlan&&quotaDialog.current&&!quotaDialog.current.open)quotaDialog.current.showModal();},[quotaPlan]);
  const choose=(plan:Plan)=>{if(plan.available)router.push(`${root}/checkout?plan=${encodeURIComponent(plan.code)}`);};
  const applyPreset=(i:number)=>{const next=newQuick(i);setQuick(next);setUsage(quickUsage(catalog.features,next,emptyUsage(catalog)));};
  const updateQuick=(key:string,v:number)=>{const next={...quick,[key]:v};setQuick(next);setUsage(old=>quickUsage(catalog.features,next,old));};
  const quota=(plan:Plan,key:string)=>{const q=plan.quotas[key];return (q.limit===null?t.unlimited:number(q.limit,locale))+' · '+periodLabel(q.period,locale);};
  const price=(plan:Plan|null)=>plan?plan.price===null?t.quote:money(plan.price,locale)+t.monthly:t.none;
  const label=(key:string)=>catalog.features.find(f=>f.key===key)?.label[locale]??key;
  const close=()=>router.push(`${root}/pricing`);
  if(view==='checkout')return <section className="jp jp-checkout" aria-labelledby="jp-checkout-title"><Link className="jp-link" href={`${root}/pricing`}>← {l('Kembali ke paket','Back to plans')}</Link>{!selected?<><h2 id="jp-checkout-title">{l('Paket belum dipilih','No plan selected')}</h2><p>{l('Pilih paket yang tersedia dari halaman pricing.','Select an available plan from pricing.')}</p></>:<div className="jp-checkout-card">{selected&&<form onSubmit={submitOrder}><span className="jp-kicker">{t.summary}</span><h3 id="jp-checkout-title">{selected.code}</h3><p>{selected.positioning[locale]}</p><p>{price(selected)}</p><label className="jp-control">{t.duration}<input type="number" min="1" max="120" step="1" value={duration} disabled={busy||Boolean(receipt)} onChange={e=>setDuration(Math.max(1,sanitizedInt(e.currentTarget.value,120)))}/></label><div className="jp-preview-total"><span>{t.total}</span><strong>{selected.price===null?t.quote:money(selected.price*duration,locale)}</strong></div>{receipt?<div role="status"><h4>{l('Pesanan diterima','Request received')}</h4><p>{receipt.reference}</p><p>{l('Tim kami akan meninjau pesanan dan mengirim instruksi pembayaran. Lisensi belum aktif.','Our team will review your request and send payment instructions. Your license is not activated.')}</p><button type="button" className="jp-button" onClick={close}>{t.close}</button></div>:catalog.commercialEnabled?<><label className="jp-control">{l('Nama lengkap','Full name')}<input required name="name" maxLength={200} autoComplete="name" disabled={busy}/></label><label className="jp-control">Email<input required type="email" name="email" maxLength={320} autoComplete="email" disabled={busy}/></label><label className="jp-control">WhatsApp ({l('opsional','optional')})<input name="whatsapp" maxLength={40} autoComplete="tel" disabled={busy}/></label><label className="jp-control">{l('Tahap karier (opsional)','Career stage (optional)')}<input name="career_stage" maxLength={100} disabled={busy}/></label><label className="jp-control">{l('Tanggal mulai yang diinginkan (opsional)','Preferred start date (optional)')}<input type="date" name="requested_start_date" disabled={busy}/></label><label className="jp-control">{l('Catatan / kebutuhan custom','Notes / custom requirements')}<textarea name="notes" maxLength={4000} disabled={busy}/></label><label className="jp-terms"><input name="terms" type="checkbox" required disabled={busy}/> {l('Saya menyetujui','I agree to the')} <a href={`/${locale}/terms`} target="_blank" rel="noreferrer">{l('Syarat & Ketentuan','Terms & Conditions')}</a> {l('dan','and')} <a href={`/${locale}/privacy-policy`} target="_blank" rel="noreferrer">{l('Kebijakan Privasi','Privacy Policy')}</a>.</label><p className="jp-notice">{l('Pesanan tidak mengaktifkan lisensi secara otomatis.','Submitting this request does not activate a license.')}</p>{error&&<p role="alert">{error}</p>}<button className="jp-button" type="submit" disabled={busy}>{busy?l('Mengirim…','Submitting…'):l('Ajukan langganan','Submit subscription request')}</button><button className="jp-text-button" type="button" onClick={close} disabled={busy}>{t.close}</button></>:<><p className="jp-notice">{t.checkoutNotice}</p><a className="jp-link" href={`/${locale}/${locale==="id"?"kontak":"contact"}?product=jobseek-studio&source=jobseek-studio&cta=pricing`}>{l('Hubungi tim SAIKI','Contact SAIKI')}</a><button className="jp-button" type="button" onClick={close}>{l("Kembali ke paket","Back to plans")}</button></>}</form>}</div>}</section>;
  return <section className="jp" id="pricing" aria-labelledby="jp-heading">
    <header className="jp-intro"><div><span className="jp-kicker">09 / {t.eyebrow}</span><h2 id="jp-heading">{t.heading}</h2></div><div><p>{t.intro}</p><a className="jp-link" href="#find-your-plan">{t.find} ↗</a></div></header>
    <p className="jp-notice" role="status">{catalog.commercialEnabled?l('Pilih paket dan ajukan pesanan. Lisensi diberikan setelah pembayaran diverifikasi.','Choose a plan and submit your order. License delivery follows verified payment.'):l('Harga dan kuota dari katalog SAIKI. Pemesanan belum dibuka.','Prices and quotas from the SAIKI catalog. Ordering is not open yet.')}</p>
    <div className="jp-collection">
      {catalog.plans.map((plan,i)=><article key={plan.code} className={`jp-plan jp-plan-${plan.code.toLowerCase()}`}>
        <CapacityArt plan={plan} index={i}/><div className="jp-plan-head"><span className="jp-code">{plan.displayName||plan.code}</span>{plan.code==='PRO'&&plan.available&&<span className="jp-rec">{t.recommended}</span>}<p>{plan.description||plan.positioning[locale]}</p><div className="jp-price">{plan.price===null?t.quote:money(plan.price,locale)}</div>{plan.price!==null&&<small>{t.monthly}</small>}</div>
        <dl className="jp-feature-list">{featured.map(key=><div key={key}><dt>{label(key)}<small>{catalog.features.find(f=>f.key===key)?.unit[locale]}</small></dt><dd>{quota(plan,key)}</dd></div>)}</dl>
        <button type="button" className="jp-quota-button" onClick={()=>openQuota(plan)}>{t.details} ↗</button>
        <button type="button" className="jp-button" disabled={!plan.available} onClick={()=>choose(plan)}>{!plan.available?(locale==='id'?'Belum tersedia':'Unavailable'):plan.code==='CUSTOM'?l('Minta penawaran','Request a quote'):catalog.commercialEnabled?l('Pilih paket','Select plan'):t.select} <span aria-hidden="true">↗</span></button>
      </article>)}
    </div>
    <section id="compare-plans" className="jp-comparison" aria-labelledby="jp-compare"><span className="jp-kicker">03 / FULL MATRIX</span><h2 id="jp-compare">{t.compare}</h2><ComparisonMatrix catalog={catalog} locale={locale} recommended={result?.code} usage={recommendation.buffered} choose={choose}/><div className="jp-policy"><h3>{t.local}</h3><p>{t.localCopy}</p><p>{t.policy}</p></div></section>
    <section id="find-your-plan" className="jp-assessment" aria-labelledby="jp-find"><span className="jp-kicker">02 / PLAN FIT</span><h2 id="jp-find">{t.find}</h2><p>{t.noAI}</p>
      <div className="jp-assessment-grid"><div className="jp-input-panel">
        <div className="jp-segment" role="group" aria-label={t.estimate}><button aria-pressed={mode==='quick'} type="button" onClick={()=>setMode('quick')}>{t.quick}</button><button aria-pressed={mode==='advanced'} type="button" onClick={()=>setMode('advanced')}>{t.advanced}</button></div>
        <p className="jp-help">{t.manual}</p>
        <label className="jp-control">{t.preset}<select defaultValue="" onChange={e=>{if(e.currentTarget.value!=='')applyPreset(Number(e.currentTarget.value));}}><option value="">{locale==='id'?'Pilih profil':'Choose a preset'}</option>{presets.map((p,i)=><option key={i} value={i}>{p[locale]}</option>)}</select></label>
        {mode==='quick'&&<div className="jp-guided"><small>{stage+1} / {stages.length}</small><h3>{stages[stage]}</h3><progress max={stages.length} value={stage+1}/></div>}
        <div className="jp-fields">{mode==='quick'?quickFields.filter(([key])=>stageFields[stage].includes(key)).map(([key,en,id])=><label key={key} className="jp-control">{locale==='id'?id:en}<span className="jp-slider-line"><input aria-label={locale==="id"?id:en} type="range" min="0" max={Math.max(quickLimits[key],quick[key]??0)} step="1" value={quick[key]??0} onChange={e=>updateQuick(key,sanitizedInt(e.currentTarget.value))}/><input aria-label={l("Jumlah untuk ","Exact amount for ")+(locale==="id"?id:en)} type="number" min="0" max="10000" step="1" value={quick[key]??0} onChange={e=>updateQuick(key,sanitizedInt(e.currentTarget.value))}/></span></label>):catalog.features.map(f=><label key={f.key} className="jp-control">{f.label[locale]}<small>{f.unit[locale]}</small><input type="number" min="0" max="100000000" step={f.key==='stt_minutes'?'0.01':'1'} value={usage[f.key]??0} onChange={e=>setUsage(old=>({...old,[f.key]:f.key==='stt_minutes'?Math.min(1e8,Math.max(0,Math.round((Number(e.currentTarget.value)||0)*100)/100)):sanitizedInt(e.currentTarget.value,100000000)}))}/></label>)}</div>
        {mode==='quick'&&<div className="jp-stage-nav"><button type="button" disabled={stage===0} onClick={()=>setStage(n=>n-1)}>{locale==='id'?'Kembali':'Back'}</button><button type="button" disabled={stage===stages.length-1} onClick={()=>setStage(n=>n+1)}>{locale==='id'?'Lanjut':'Next'}</button></div>}
        <label className="jp-control jp-buffer">{t.buffer}: {buffer}%<input type="range" min="0" max="100" step="5" value={buffer} onChange={e=>setBuffer(Number(e.currentTarget.value))}/></label>
        <button type="button" className="jp-text-button" onClick={()=>{setQuick(Object.fromEntries(quickFields.map(([key])=>[key,0])));setUsage(emptyUsage(catalog));setBuffer(0);setStage(0);}}>{t.clear}</button>
      </div><div className="jp-result" aria-live="polite">
        <span className="jp-kicker">CAPACITY MATCH</span><div className="jp-result-head" key={result?.code??'none'}><h3>{result?.code??t.none}</h3><p>{price(result)}</p></div>
        <div className="jp-result-summary"><div><small>{t.minimum}</small><strong>{recommendation.minimum?.code??t.none}</strong><span>{price(recommendation.minimum)}</span></div><div><small>{t.headroom} ({buffer}%)</small><strong>{result?.code??t.none}</strong></div><div><small>{t.higher}</small><strong>{recommendation.alternative?.code??'—'}</strong></div></div>
        <h4>{t.use} · {t.remaining}</h4><div className="jp-meter-list">{catalog.features.map(f=>{const q=result?.quotas[f.key];const used=recommendation.buffered[f.key];const cap=q?.limit;const rem=resultRow?.remaining[f.key];return <div key={f.key} className="jp-meter-row"><div><span>{f.label[locale]}</span><strong>{number(used,locale)} / {cap===null?t.unlimited:cap===undefined?'—':number(cap,locale)}{q?' · '+periodLabel(q.period,locale):''}</strong></div><div className="jp-meter" aria-hidden="true"><i style={{width:cap===null?'0%':cap?`${Math.min(100,used/cap*100)}%`:'0%'}}/></div><small>{t.remaining}: {rem===null?t.unlimited:rem===undefined?'—':number(rem,locale)}</small></div>;})}</div>
        <h4>{t.upgrade}</h4>{recommendation.rows.filter(r=>!r.sufficient && (result===null || (result.price===null?r.plan.price!==null:r.plan.price!==null&&r.plan.price<result.price))).map(r=><p className="jp-gap" key={r.plan.code}><strong>{r.plan.code}: </strong>{r.gaps.map(label).join(', ')}{r.unknown.length>0?` · ${t.unknown}: ${r.unknown.map(label).join(', ')}`:''}</p>)}
        {recommendation.alternative&&result&&<button type="button" className="jp-quota-button" onClick={()=>{if(recommendation.alternative)openQuota(recommendation.alternative);}}>{t.extra}: {recommendation.alternative.code} ↗</button>}
        {result&&<button type="button" className="jp-button" onClick={()=>choose(result)}>{t.select} {result.code} ↗</button>}<a className="jp-link" href="#compare-plans">{t.compare} ↓</a>
      </div></div>
    </section>
    <section id="how-to-subscribe" className="jp-how"><span className="jp-kicker">04 / ACCESS</span><h2>{t.how}</h2><ol>{t.steps.map((s,i)=><li key={s}><b>0{i+1}</b>{s}</li>)}</ol></section>
    <dialog className="jp-dialog jp-quota-dialog" ref={quotaDialog} onClose={()=>setQuotaPlan(null)} aria-labelledby="jp-quota-title">{quotaPlan&&<><header className="jp-quota-head"><div><span className="jp-kicker">{t.details}</span><h3 id="jp-quota-title">{quotaPlan.displayName||quotaPlan.code}</h3><p>{price(quotaPlan)}</p></div><button type="button" className="jp-quota-close" onClick={()=>quotaDialog.current?.close()}><X size={19} aria-hidden="true"/> {t.close}</button></header><div className="jp-quota-body" tabIndex={0} aria-label={t.details}><p className="jp-quota-count">{catalog.features.length} {l('kuota AI · Klik penjelasan untuk detail','AI quotas · Open explanation for details')}</p><dl className="jp-quota-grid">{catalog.features.map(f=><div key={f.key} data-quota-key={f.key}><dt><strong>{f.label[locale]}</strong></dt><dd><strong>{quotaPlan.quotas[f.key].limit===null?t.unlimited:number(quotaPlan.quotas[f.key].limit!,locale)}</strong> <small>· {periodLabel(quotaPlan.quotas[f.key].period,locale)}{f.key==='stt_minutes'?l(' · menit',' · min'):''}</small></dd><details><summary>{l('Penjelasan','Explanation')}</summary><p>{f.description[locale]}</p><small>{f.unit[locale]}</small></details></div>)}</dl></div><footer><button type="button" className="jp-button" disabled={!quotaPlan.available} onClick={()=>{const plan=quotaPlan;quotaDialog.current?.close();choose(plan);}}>{quotaPlan.code==='CUSTOM'?l('Minta penawaran','Request a quote'):l('Pilih paket','Select plan')} ↗</button></footer></>}</dialog>
  </section>;
}
