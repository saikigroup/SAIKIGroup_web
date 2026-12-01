import assert from 'node:assert/strict';
import fs from 'node:fs';
import {recommend, evaluatePlan, quickUsage, normalizedUsage} from '../components/jobseek/subscriptions/logic.mjs';
const catalog=JSON.parse(fs.readFileSync(new URL('../components/jobseek/subscriptions/approved-catalog.json',import.meta.url),'utf8'));
let count=0;const test=(name,fn)=>{fn();count++;console.log('PASS',name);};
const limits=[[1,3,5,10],[1,3,5,10],[5,10,25,75],[1,5,10,25],[1,1,3,5],[3,10,25,75],[1,3,5,10],[3,10,25,50],[3,10,25,100],[1,5,10,50],[1,3,10,25],[3,5,10,75],[25,75,200,500],[25,100,300,750],[3,5,10,25]];
test('exact 5 plans, prices, 75 quotas, period, translations; ordering disabled',()=>{assert.equal(catalog.commercialEnabled,false);assert.equal(catalog.features.length,15);assert.deepEqual(catalog.plans.map(p=>p.price),[54900,124900,399900,999000,null]);assert.equal(new Set(catalog.features.map(f=>f.key)).size,15);catalog.features.forEach((f,i)=>{for(const locale of ['id','en'])for(const field of ['description','label','unit'])assert.ok(f[field][locale]);catalog.plans.forEach((p,j)=>{assert.equal(p.quotas[f.key].limit,j===4?null:limits[i][j]);assert.equal(p.quotas[f.key].period,'monthly');});});});
test('zero usage',()=>assert.equal(recommend(catalog,{}).recommended.code,'BASIC'));
for(let p=0;p<4;p++){test('all exact boundaries '+catalog.plans[p].code,()=>{const u=Object.fromEntries(catalog.features.map(f=>[f.key,catalog.plans[p].quotas[f.key].limit]));assert.equal(recommend(catalog,u).recommended.code,catalog.plans[p].code);});}
for(const f of catalog.features){test('single over MAX '+f.key,()=>assert.equal(recommend(catalog,{[f.key]:catalog.plans[3].quotas[f.key].limit+1}).recommended.code,'CUSTOM'));}
test('multiple simultaneous bottlenecks',()=>assert.equal(recommend(catalog,{job_search:5,job_fit:26,stt_minutes:100}).recommended.code,'MAX'));
test('buffer opt in changes package, retains minimum',()=>{const r=recommend(catalog,{job_search:3},20);assert.equal(r.minimum.code,'BASIC');assert.equal(r.recommended.code,'PLUS');assert.equal(r.buffered.job_search,4);});
test('quick mapping batches and duration',()=>{const r=quickUsage(catalog.features,{positions:4,batches:2,answers:12,audioSessions:3,audioMinutes:25},{cv_import:2});assert.equal(r.question_prediction,8);assert.equal(r.answer_generation,48);assert.equal(r.stt_minutes,75);assert.equal(r.cv_import,2);});
test('negative nonnumeric fractional operation and buffer inputs rejected',()=>{for(const x of [-1,NaN,Infinity,1.2,'2'])assert.throws(()=>normalizedUsage(catalog.features,{job_search:x}));assert.throws(()=>recommend(catalog,{},101));});
test('monthly estimates do not imply daily capacity',()=>{const p=structuredClone(catalog.plans[0]);p.quotas.job_search.period='daily';const r=evaluatePlan(catalog.features,p,normalizedUsage(catalog.features,{job_search:1}));assert.equal(r.sufficient,false);assert.deepEqual(r.unknown,['job_search']);});
test('unavailable plans and changed prices',()=>{const c=structuredClone(catalog);c.plans[0].available=false;assert.equal(recommend(c,{}).recommended.code,'PLUS');c.plans[2].price=1;assert.equal(recommend(c,{}).recommended.code,'PRO');});
test('updated quotas used immediately',()=>{const c=structuredClone(catalog);c.plans[0].quotas.job_search.limit=11;assert.equal(recommend(c,{job_search:11}).recommended.code,'BASIC');});
test('no available custom when standard capacity exceeded',()=>{const c=structuredClone(catalog);c.plans[4].available=false;assert.equal(recommend(c,{job_search:51}).recommended,null);});
test('remaining and upgrade gaps',()=>{const r=recommend(catalog,{job_search:4});assert.deepEqual(r.rows[0].gaps,['job_search']);assert.equal(r.rows[1].remaining.job_search,6);assert.equal(r.alternative.code,'PRO');});
test('fractional processed audio duration retained',()=>{const r=recommend(catalog,{stt_minutes:24.25});assert.equal(r.buffered.stt_minutes,24.25);assert.equal(r.recommended.code,'BASIC');assert.equal(r.rows[0].remaining.stt_minutes,.75);});
console.log(`${count} checks passed`);
