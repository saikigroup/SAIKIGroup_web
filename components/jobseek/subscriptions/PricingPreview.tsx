'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { recommend, quickUsage, type Catalog, type Language, type Plan, type Usage } from './logic.mjs';
import { translations, quickFields, presets } from './copy';
import './pricing.css';

const featured = ['job_search','job_fit','cv_optimization','question_prediction','answer_generation','stt_minutes'];
const groupId: Record<string,string> = {'Career Intelligence':'Intelijen Karier','Knowledge Center':'Pusat Pengetahuan','Job Discovery':'Pencarian Lowongan','CV Studio':'Studio CV','Interview Preparation':'Persiapan Interview','AI Diagnostics':'Diagnostik AI'};
const number = (n: number, locale: Language) => new Intl.NumberFormat(locale === 'id' ? 'id-ID':'en-US',{maximumFractionDigits:2}).format(n);
const money = (n:number,locale:Language) => `Rp${number(n,locale)}`;
const newQuick = (index:number):Usage => Object.fromEntries(quickFields.map(([key],i)=>[key,presets[index].v[i]]));
const emptyUsage = (catalog:Catalog) => Object.fromEntries(catalog.features.map(f=>[f.key,0]));
const periodLabel=(period:string,locale:Language)=>(({daily:locale==='id'?'per hari':'per day',weekly:locale==='id'?'per minggu':'per week',monthly:locale==='id'?'per bulan':'per month',license_period:locale==='id'?'per masa lisensi':'per license'} as Record<string,string>)[period]??period);
const sanitizedInt = (s:string,max=10000) => Math.min(max, Math.max(0, Math.floor(Number(s)||0)));

function CapacityArt({ plan, index }: {plan: Plan; index:number}) {
  return <div className={`jp-capacity jp-capacity-${plan.code.toLowerCase()}`} aria-hidden="true">
    <svg viewBox="0 0 240 118" fill="none">
      <defs><linearGradient id={`jp-g-${plan.code}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8eeeff"/><stop offset="1" stopColor="#0263f4"/></linearGradient></defs>
      {Array.from({length:5},(_,i)=><path key={i} d={`M${18+i*11} ${96-i*10} L${105+i*5} ${10+i*7} L${221-i*9} ${38+i*10} L${153-i*5} ${108-i*8} Z`} stroke={`url(#jp-g-${plan.code})`} strokeWidth={i<=index?1.8:.7} opacity={i <= index ? .86 : .18} className={i<=index?'jp-active-layer':''} style={{animationDelay:`${i*90}ms`}}/>)}
      <path d="M17 96 H224 M17 96 V19" stroke="currentColor" opacity=".3" strokeDasharray="2 5"/>
      {Array.from({length:5},(_,i)=><rect key={i} x={30+i*38} y={90-i*14} width="22" height={7+i*14} rx="3" fill={`url(#jp-g-${plan.code})`} opacity={i <= index ? .9 : .13}/>)}
    </svg><span>{String(index+1).padStart(2,'0')} / 05</span>
  </div>;
}

export function PricingPreview({locale}:{locale:Language}) {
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
  return <PricingContent locale={locale} catalog={catalog}/>;
}
function PricingContent({locale,catalog}:{locale:Language;catalog:Catalog}) {
  const groups=[...new Set(catalog.features.map(f=>f.group))];
  const t=translations[locale];
  const [quick,setQuick]=useState<Usage>(()=>newQuick(0));
  const [usage,setUsage]=useState<Usage>(()=>quickUsage(catalog.features,newQuick(0),emptyUsage(catalog)));
  const [mode,setMode]=useState<'quick'|'advanced'>('quick');
  const [stage,setStage]=useState(0);
  const stages=locale==='id'?['Profil karier','Pencarian kerja dan CV','Persiapan interview','Riset dan diagnostik']:['Career profile','Job search and CV','Interview preparation','Research and diagnostics'];
  const stageFields=[['imports','gaps','conversations','experiences','excel'],['searches','vacancies','optimizations','cvs'],['positions','batches','answers','audioSessions','audioMinutes'],['knowledge','research','connectionTests']];
  const [buffer,setBuffer]=useState(0);
  const [selected,setSelected]=useState<Plan|null>(null);
  const [duration,setDuration]=useState(1);
  const [selectedCode,setSelectedCode]=useState<string|null>(null);
  const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [receipt,setReceipt]=useState<{reference:string;status:string;total_idr:number|null}|null>(null);const idempotency=useRef('');
  const l=(id:string,en:string)=>locale==='id'?id:en;
  const submitOrder=async(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();if(!catalog.commercialEnabled){close();return;}if(!selected||busy)return;const fd=new FormData(event.currentTarget);setBusy(true);setError('');try{if(!idempotency.current)idempotency.current=crypto.randomUUID();const response=await fetch('/api/jobseek/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idempotency:idempotency.current,name:fd.get('name'),email:fd.get('email'),whatsapp:fd.get('whatsapp'),career_stage:fd.get('career_stage'),requested_start_date:fd.get('requested_start_date'),notes:fd.get('notes'),package:selected.code,locale,catalog_version:catalog.version,duration_months:duration,terms_accepted:fd.get('terms')==='on',terms_version:'jobseek-terms-001'})});const x=await response.json();if(!response.ok||!x.ok)throw Error('submit');setReceipt(x.data);}catch{setError(l('Pesanan belum dapat dikonfirmasi. Coba kembali dengan data yang sama atau hubungi info@saiki.id.','Order could not be confirmed. Retry with the same information or contact info@saiki.id.'));}finally{setBusy(false);}};
  const dialog=useRef<HTMLDialogElement>(null);
  const recommendation=recommend(catalog,usage,buffer);
  const result=recommendation.recommended;
  const resultRow=recommendation.rows.find(row=>row.plan.code===result?.code);
  useEffect(()=>{if(selected && dialog.current && !dialog.current.open)dialog.current.showModal();},[selected]);
  const choose=(plan:Plan)=>{if(!plan.available)return;setDuration(catalog.defaultDuration??1);setReceipt(null);setError('');idempotency.current='';setSelected(plan);setSelectedCode(plan.code);};
  const applyPreset=(i:number)=>{const next=newQuick(i);setQuick(next);setUsage(quickUsage(catalog.features,next,emptyUsage(catalog)));};
  const updateQuick=(key:string,v:number)=>{const next={...quick,[key]:v};setQuick(next);setUsage(old=>quickUsage(catalog.features,next,old));};
  const quota=(plan:Plan,key:string)=>{const q=plan.quotas[key];return (q.limit===null?t.unlimited:number(q.limit,locale))+' · '+periodLabel(q.period,locale);};
  const price=(plan:Plan|null)=>plan?plan.price===null?t.quote:money(plan.price,locale)+t.monthly:t.none;
  const label=(key:string)=>catalog.features.find(f=>f.key===key)?.label[locale]??key;
  const close=()=>{dialog.current?.close();setSelected(null);};
  return <section className="jp" id="pricing" aria-labelledby="jp-heading">
    <header className="jp-intro"><div><span className="jp-kicker">09 / {t.eyebrow}</span><h2 id="jp-heading">{t.heading}</h2></div><div><p>{t.intro}</p><a className="jp-link" href="#find-your-plan">{t.find} ↗</a></div></header>
    <p className="jp-notice" role="status">{catalog.commercialEnabled?l('Pilih paket dan ajukan pesanan. Lisensi diberikan setelah pembayaran diverifikasi.','Choose a plan and submit your order. License delivery follows verified payment.'):l('Harga dan kuota dari katalog SAIKI. Pemesanan belum dibuka.','Prices and quotas from the SAIKI catalog. Ordering is not open yet.')}</p>
    <div className="jp-collection">
      {catalog.plans.map((plan,i)=><article key={plan.code} className={`jp-plan jp-plan-${plan.code.toLowerCase()}`}>
        <CapacityArt plan={plan} index={i}/><div className="jp-plan-head"><span className="jp-code">{plan.displayName||plan.code}</span>{plan.recommended&&plan.available&&<span className="jp-rec">{t.recommended}</span>}<p>{plan.description||plan.positioning[locale]}</p><div className="jp-price">{plan.price===null?t.quote:money(plan.price,locale)}</div>{plan.price!==null&&<small>{t.monthly}</small>}</div>
        <dl className="jp-feature-list">{featured.map(key=><div key={key}><dt>{label(key)}<small>{catalog.features.find(f=>f.key===key)?.unit[locale]}</small></dt><dd>{quota(plan,key)}</dd></div>)}</dl>
        <details className="jp-details"><summary>{t.details}</summary><dl>{catalog.features.map(f=><div key={f.key}><dt>{f.label[locale]}<small>{f.description[locale]} · {f.unit[locale]}</small></dt><dd>{quota(plan,f.key)}</dd></div>)}</dl></details>
        <button type="button" className="jp-button" disabled={!plan.available} onClick={()=>choose(plan)}>{!plan.available?(locale==='id'?'Belum tersedia':'Unavailable'):plan.code==='CUSTOM'?l('Minta penawaran','Request a quote'):catalog.commercialEnabled?l('Pilih paket','Select plan'):t.select} <span aria-hidden="true">↗</span></button>
      </article>)}
    </div>
    <section id="find-your-plan" className="jp-assessment" aria-labelledby="jp-find"><span className="jp-kicker">02 / PLAN FIT</span><h2 id="jp-find">{t.find}</h2><p>{t.noAI}</p>
      <div className="jp-assessment-grid"><div className="jp-input-panel">
        <div className="jp-segment" role="group" aria-label={t.estimate}><button aria-pressed={mode==='quick'} type="button" onClick={()=>setMode('quick')}>{t.quick}</button><button aria-pressed={mode==='advanced'} type="button" onClick={()=>setMode('advanced')}>{t.advanced}</button></div>
        <p className="jp-help">{t.manual}</p>
        <label className="jp-control">{t.preset}<select defaultValue="" onChange={e=>{if(e.currentTarget.value!=='')applyPreset(Number(e.currentTarget.value));}}><option value="">{locale==='id'?'Pilih profil':'Choose a preset'}</option>{presets.map((p,i)=><option key={i} value={i}>{p[locale]}</option>)}</select></label>
        {mode==='quick'&&<div className="jp-guided"><small>{stage+1} / {stages.length}</small><h3>{stages[stage]}</h3><progress max={stages.length} value={stage+1}/></div>}
        <div className="jp-fields">{mode==='quick'?quickFields.filter(([key])=>stageFields[stage].includes(key)).map(([key,en,id])=><label key={key} className="jp-control">{locale==='id'?id:en}<input type="number" min="0" max="10000" step="1" value={quick[key]??0} onChange={e=>updateQuick(key,sanitizedInt(e.currentTarget.value))}/></label>):catalog.features.map(f=><label key={f.key} className="jp-control">{f.label[locale]}<small>{f.unit[locale]}</small><input type="number" min="0" max="100000000" step={f.key==='stt_minutes'?'0.01':'1'} value={usage[f.key]??0} onChange={e=>setUsage(old=>({...old,[f.key]:f.key==='stt_minutes'?Math.min(1e8,Math.max(0,Math.round((Number(e.currentTarget.value)||0)*100)/100)):sanitizedInt(e.currentTarget.value,100000000)}))}/></label>)}</div>
        {mode==='quick'&&<div className="jp-stage-nav"><button type="button" disabled={stage===0} onClick={()=>setStage(n=>n-1)}>{locale==='id'?'Kembali':'Back'}</button><button type="button" disabled={stage===stages.length-1} onClick={()=>setStage(n=>n+1)}>{locale==='id'?'Lanjut':'Next'}</button></div>}
        <label className="jp-control jp-buffer">{t.buffer}: {buffer}%<input type="range" min="0" max="100" step="5" value={buffer} onChange={e=>setBuffer(Number(e.currentTarget.value))}/></label>
        <button type="button" className="jp-text-button" onClick={()=>{setQuick(Object.fromEntries(quickFields.map(([key])=>[key,0])));setUsage(emptyUsage(catalog));setBuffer(0);setStage(0);}}>{t.clear}</button>
      </div><div className="jp-result" aria-live="polite">
        <span className="jp-kicker">CAPACITY MATCH</span><div className="jp-result-head" key={result?.code??'none'}><h3>{result?.code??t.none}</h3><p>{price(result)}</p></div>
        <div className="jp-result-summary"><div><small>{t.minimum}</small><strong>{recommendation.minimum?.code??t.none}</strong><span>{price(recommendation.minimum)}</span></div><div><small>{t.headroom} ({buffer}%)</small><strong>{result?.code??t.none}</strong></div><div><small>{t.higher}</small><strong>{recommendation.alternative?.code??'—'}</strong></div></div>
        <h4>{t.use} · {t.remaining}</h4><div className="jp-meter-list">{catalog.features.map(f=>{const q=result?.quotas[f.key];const used=recommendation.buffered[f.key];const cap=q?.limit;const rem=resultRow?.remaining[f.key];return <div key={f.key} className="jp-meter-row"><div><span>{f.label[locale]}</span><strong>{number(used,locale)} / {cap===null?t.unlimited:cap===undefined?'—':number(cap,locale)}{q?' · '+periodLabel(q.period,locale):''}</strong></div><div className="jp-meter" aria-hidden="true"><i style={{width:cap===null?'0%':cap?`${Math.min(100,used/cap*100)}%`:'0%'}}/></div><small>{t.remaining}: {rem===null?t.unlimited:rem===undefined?'—':number(rem,locale)}</small></div>;})}</div>
        <h4>{t.upgrade}</h4>{recommendation.rows.filter(r=>!r.sufficient && (result===null || (result.price===null?r.plan.price!==null:r.plan.price!==null&&r.plan.price<result.price))).map(r=><p className="jp-gap" key={r.plan.code}><strong>{r.plan.code}: </strong>{r.gaps.map(label).join(', ')}{r.unknown.length>0?` · ${t.unknown}: ${r.unknown.map(label).join(', ')}`:''}</p>)}
        {recommendation.alternative&&result&&<details className="jp-details"><summary>{t.extra}: {recommendation.alternative.code}</summary><dl>{catalog.features.filter(f=>{const a=recommendation.alternative!.quotas[f.key].limit,b=result.quotas[f.key].limit;return a===null?b!==null:b!==null&&a>b;}).map(f=><div key={f.key}><dt>{f.label[locale]}</dt><dd>{quota(recommendation.alternative!,f.key)}</dd></div>)}</dl></details>}
        {result&&<button type="button" className="jp-button" onClick={()=>choose(result)}>{t.select} {result.code} ↗</button>}<a className="jp-link" href="#compare-plans">{t.compare} ↓</a>
      </div></div>
    </section>
    <section id="compare-plans" className="jp-comparison" aria-labelledby="jp-compare"><span className="jp-kicker">03 / FULL MATRIX</span><h2 id="jp-compare">{t.compare}</h2><div className="jp-table-scroll" role="region" aria-label={t.compare} tabIndex={0}><table><thead><tr><th scope="col">{t.feature}</th>{catalog.plans.map(p=><th key={p.code} scope="col" className={`${result?.code===p.code?'jp-highlight':''} ${selectedCode===p.code?'jp-selected':''}`}>{p.code}<small>{price(p)}</small>{selectedCode===p.code&&<small>{t.selected}</small>}<button type="button" disabled={!p.available} onClick={()=>choose(p)}>{p.available?t.select:(locale==='id'?'Belum tersedia':'Unavailable')}</button></th>)}</tr></thead><tbody>{groups.map(g=><GroupRows key={g} catalog={catalog} group={g} locale={locale} recommended={result?.code} selectedCode={selectedCode} usage={recommendation.buffered}/>)}</tbody></table></div><div className="jp-policy"><h3>{t.local}</h3><p>{t.localCopy}</p><p>{t.policy}</p></div></section>
    <section id="how-to-subscribe" className="jp-how"><span className="jp-kicker">04 / ACCESS</span><h2>{t.how}</h2><ol>{t.steps.map((s,i)=><li key={s}><b>0{i+1}</b>{s}</li>)}</ol></section>
    <dialog className="jp-dialog" ref={dialog} onClose={()=>setSelected(null)} onCancel={()=>setSelected(null)} aria-labelledby="jp-dialog-title">{selected&&<form onSubmit={submitOrder}><span className="jp-kicker">{t.summary}</span><h3 id="jp-dialog-title">{selected.code}</h3><p>{selected.positioning[locale]}</p><p>{price(selected)}</p><label className="jp-control">{t.duration}<input type="number" min="1" max="120" step="1" value={duration} disabled={busy||Boolean(receipt)} onChange={e=>setDuration(Math.max(1,sanitizedInt(e.currentTarget.value,120)))}/></label><div className="jp-preview-total"><span>{t.total}</span><strong>{selected.price===null?t.quote:money(selected.price*duration,locale)}</strong></div>{receipt?<div role="status"><h4>{l('Pesanan diterima','Request received')}</h4><p>{receipt.reference}</p><p>{l('Tim kami akan meninjau pesanan dan mengirim instruksi pembayaran. Lisensi belum aktif.','Our team will review your request and send payment instructions. Your license is not activated.')}</p><button type="button" className="jp-button" onClick={close}>{t.close}</button></div>:catalog.commercialEnabled?<><label className="jp-control">{l('Nama lengkap','Full name')}<input required name="name" maxLength={200} autoComplete="name" disabled={busy}/></label><label className="jp-control">Email<input required type="email" name="email" maxLength={320} autoComplete="email" disabled={busy}/></label><label className="jp-control">WhatsApp ({l('opsional','optional')})<input name="whatsapp" maxLength={40} autoComplete="tel" disabled={busy}/></label><label className="jp-control">{l('Tahap karier (opsional)','Career stage (optional)')}<input name="career_stage" maxLength={100} disabled={busy}/></label><label className="jp-control">{l('Tanggal mulai yang diinginkan (opsional)','Preferred start date (optional)')}<input type="date" name="requested_start_date" disabled={busy}/></label><label className="jp-control">{l('Catatan / kebutuhan custom','Notes / custom requirements')}<textarea name="notes" maxLength={4000} disabled={busy}/></label><label className="jp-terms"><input name="terms" type="checkbox" required disabled={busy}/> {l('Saya menyetujui','I agree to the')} <a href={`/${locale}/terms`} target="_blank" rel="noreferrer">{l('Syarat & Ketentuan','Terms & Conditions')}</a> {l('dan','and')} <a href={`/${locale}/privacy-policy`} target="_blank" rel="noreferrer">{l('Kebijakan Privasi','Privacy Policy')}</a>.</label><p className="jp-notice">{l('Pesanan tidak mengaktifkan lisensi secara otomatis.','Submitting this request does not activate a license.')}</p>{error&&<p role="alert">{error}</p>}<button className="jp-button" type="submit" disabled={busy}>{busy?l('Mengirim…','Submitting…'):l('Ajukan langganan','Submit subscription request')}</button><button className="jp-text-button" type="button" onClick={close} disabled={busy}>{t.close}</button></>:<><p className="jp-notice">{t.checkoutNotice}</p><a className="jp-link" href={`/${locale}/kontak?product=jobseek-studio&source=jobseek-studio&cta=pricing`}>{l('Hubungi tim SAIKI','Contact SAIKI')}</a><button className="jp-button" type="submit">{t.close}</button></>}</form>}</dialog>
  </section>;
}

function GroupRows({catalog,group,locale,recommended,selectedCode,usage}:{catalog:Catalog;group:string;locale:Language;recommended?:string;selectedCode:string|null;usage:Usage}) {
  const t=translations[locale];
  return <><tr className="jp-group"><th scope="row" colSpan={6}>{locale==='id'?groupId[group]:group}</th></tr>{catalog.features.filter(f=>f.group===group).map(f=><tr key={f.key}><th scope="row"><details><summary>{f.label[locale]}</summary><p>{f.description[locale]}</p></details><small>{f.unit[locale]}</small></th>{catalog.plans.map(p=>{const q=p.quotas[f.key];const insufficient=q.limit!==null&&q.period==='monthly'&&usage[f.key]>q.limit;return <td key={p.code} className={`${p.code===recommended?'jp-highlight':''} ${p.code===selectedCode?'jp-selected':''} ${insufficient?'jp-insufficient':''}`}>{q.limit===null?t.unlimited:number(q.limit,locale)}<small>{periodLabel(q.period,locale)}</small>{insufficient&&<small>{t.notEnough}</small>}</td>;})}</tr>)}</>;
}
