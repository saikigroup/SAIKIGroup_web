/** Staging semantic keys, not authoritative gateway operation IDs. */
export function normalizedUsage(features, input) {
  return Object.fromEntries(features.map(f=>{const v=input[f.key]??0;if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>1e8||(f.key!=='stt_minutes'&&!Number.isInteger(v)))throw new Error('Invalid usage: '+f.key);return [f.key,v]}));
}
export function requirementWithBuffer(features, usage, buffer=0){
  if(!Number.isFinite(buffer)||buffer<0||buffer>100)throw new Error('Invalid buffer');
  return Object.fromEntries(features.map(f=>[f.key,(f.key==='stt_minutes'?Math.ceil((usage[f.key]*(100+buffer)/100)*100-1e-8)/100:Math.ceil(usage[f.key]*(100+buffer)/100))]));
}
export function evaluatePlan(features,plan,usage){
  const gaps=[], unknown=[], remaining={};
  for(const f of features){const q=plan.quotas[f.key];if(!q || !['daily','weekly','monthly','license_period'].includes(q.period)||!(q.limit===null||(Number.isFinite(q.limit)&&q.limit>=0))){unknown.push(f.key);continue;}
    if(q.limit===null){remaining[f.key]=null;continue;}
    // Monthly usage alone cannot prove compliance with daily/weekly/license period limits.
    if(q.period!=='monthly'){if(usage[f.key]>0)unknown.push(f.key);else remaining[f.key]=q.limit;continue;}
    remaining[f.key]=q.limit-usage[f.key];if(remaining[f.key]<0)gaps.push(f.key);
  }
  return {sufficient:gaps.length===0&&unknown.length===0,gaps,unknown,remaining};
}
export function recommend(catalog,input,buffer=0){
  const usage=normalizedUsage(catalog.features,input);
  const buffered=requirementWithBuffer(catalog.features,usage,buffer);
  const sorted=catalog.plans.filter(p=>p.available&&p.price!==null).sort((a,b)=>a.price-b.price);
  const custom=catalog.plans.find(p=>p.code==='CUSTOM'&&p.available);
  const candidates=[...sorted,...(custom?[custom]:[])];
  const choose=u=>candidates.find(p=>evaluatePlan(catalog.features,p,u).sufficient)??null;
  const minimum=choose(usage), recommended=choose(buffered);
  const alternative=recommended?candidates.slice(candidates.indexOf(recommended)+1).find(p=>evaluatePlan(catalog.features,p,buffered).sufficient)??null:null;
  return {usage,buffered,minimum,recommended,alternative,rows:candidates.map(plan=>({plan,...evaluatePlan(catalog.features,plan,buffered)}))};
}
export function quickUsage(features,quick,base={}){
  const valid=k=>{const v=quick[k]??0;if(!Number.isFinite(v)||v<0||v>10000||!Number.isInteger(v))throw new Error('Invalid assessment: '+k);return v;};
  const profile={};for(const [key,feature] of Object.entries({imports:'cv_import',gaps:'career_gap',conversations:'career_conversation',experiences:'experience_structuring',excel:'excel_mapping',connectionTests:'connection_test'})){if(Object.hasOwn(quick,key))profile[feature]=valid(key);}
  return normalizedUsage(features,{...base,...profile,job_search:valid('searches'),job_fit:valid('vacancies'),cv_optimization:valid('optimizations'),cv_generation:valid('cvs'),question_prediction:valid('positions')*valid('batches'),answer_generation:valid('positions')*valid('answers'),stt_minutes:valid('audioSessions')*valid('audioMinutes'),general_knowledge:valid('knowledge'),web_research:valid('research')});
}
