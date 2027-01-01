// Run with node tests/jobseek-release.cjs. Uses local TypeScript; no database or SMTP calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const results = [];
const report = (s) => { results.push(s); console.log('PASS',s); };
function makeLoader(mocks = {}) {
 const cache = new Map();
 function load(file) {
  file = path.resolve(file); if(cache.has(file)) return cache.get(file).exports;
  const mod={exports:{}};cache.set(file,mod);
  const {outputText,diagnostics}=ts.transpileModule(fs.readFileSync(file,'utf8'),{fileName:file,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS}});
  assert.equal(diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0, file);
  function req(id) { if(Object.hasOwn(mocks,id))return mocks[id]; if(id.endsWith('.css'))return {}; if(id.startsWith('@/')||id.startsWith('.')){const base=id.startsWith('@/')?path.join(root,id.slice(2)):path.join(path.dirname(file),id);for(const candidate of [base,base+'.ts',base+'.tsx',base+'.js',path.join(base,'index.ts')])if(fs.existsSync(candidate)&&fs.statSync(candidate).isFile())return load(candidate); }return require(id); }
  vm.runInThisContext('(function(require,module,exports){'+outputText+'\n})',{filename:file})(req,mod,mod.exports);return mod.exports;
 }return load;
}
(async()=>{
 let saved=[], confirmations=[], notifications=[];let dbMode='ok';
 const mocks={ 'next/server': {NextResponse:{json:(body,{status=200}={})=>({body,status})}}, '@/lib/supabase': {TABLES:{INQUIRIES:'saikiweb_inquiries'},getSupabase:()=>dbMode==='missing'?null:({from:table=>({insert:async values=>{assert.equal(table,'saikiweb_inquiries');if(dbMode==='fail')return {error:{message:'mock failure'}};saved.push(...values);return {error:null};}})})}, '@/lib/email':{sendVisitorConfirmation:async data=>confirmations.push(data),sendAdminNotification:async data=>notifications.push(data)}};
 const load=makeLoader(mocks),registry=load(path.join(root,'lib/inquiry-categories.ts')),i18n=load(path.join(root,'lib/i18n.ts')),links=load(path.join(root,'components/jobseek/links.ts')),api=load(path.join(root,'app/api/inquiry/route.ts'));
 for(const locale of ['id','en']){
  const home=load(path.join(root,`content/locales/${locale}/home.ts`)).home, contact=load(path.join(root,`content/locales/${locale}/contact.ts`)).contact;
  assert.deepEqual(home.products.items.map(x=>x.name),['BlastMail','apick','JobSeek Studio','CargoGrid']);assert.equal(home.products.items[2].url,`/${locale}/jobseek-studio`);const cargo=home.products.items[3];assert.equal(cargo.url,'https://www.cargogrid.net/');assert.equal(cargo.logo,'/images/products/cargogrid_vertical.svg');assert.equal(cargo.logoLayout,'vertical');assert.equal(cargo.status,locale==='id'?'ERP Logistik Terintegrasi':'Integrated Logistics ERP System');for(const featureName of ['Lead Management','CRM','Sales & Quotation','Procurement & Vendor Management','Operations Management','TMS','WMS','Shipment Tracking','Customer Portal','Billing','Accounting','Financial Reporting'])assert.ok(cargo.description.includes(featureName),`${locale}: missing ${featureName}`);assert.equal(cargo.linkText,locale==='id'?'Pelajari lebih lanjut':'Learn more');assert.ok(fs.existsSync(path.join(root,'public',cargo.logo)));
  assert.deepEqual(contact.form.categories.map(x=>x.value),registry.inquiryCategoryValues.filter(x=>x!=='blastmail'));assert.equal(contact.form.categories.find(x=>x.value==='jobseek-studio').label,'JobSeek Studio');
  for(const cta of ['hero','access','final','navigation']){const url=new URL(links.jobseekContactHref(locale,cta),'https://saiki.id');assert.equal(url.pathname,locale==='id'?'/id/kontak':'/en/contact');assert.equal(registry.getPreselectedCategory(url.searchParams.get('product')),'jobseek-studio');assert.deepEqual(registry.getJobSeekCTAContext(url.searchParams.get('source'),url.searchParams.get('cta')),{source:'jobseek-studio',cta});}
  assert.equal(i18n.switchLocale(`/${locale}/jobseek-studio`,locale==='id'?'en':'id'),`/${locale==='id'?'en':'id'}/jobseek-studio`);
  report(`${locale}: home order, CargoGrid external href and logo, localized JobSeek href, contact options, all 4 CTA links, locale route`);
 }
 assert.equal(registry.getPreselectedCategory(undefined),'');assert.equal(registry.getPreselectedCategory('unknown'),'');assert.equal(registry.getPreselectedCategory(['jobseek-studio','general']),'');assert.equal(registry.getPreselectedCategory('general'),'general');report('missing, invalid, repeated and valid product query handling');
 const baseline={name:'Test only',email:'qa@example.invalid',message:'Mock inquiry only',locale:'id',consent:true,current_page:'/id/kontak?source=jobseek-studio&cta=hero'};
 for(const category of registry.inquiryCategoryValues){const body={...baseline,category};const response=await api.POST({json:async()=>body});assert.equal(response.status,200);assert.equal(response.body.success,true);assert.equal(saved.at(-1).saikiweb_category,category);assert.equal(saved.at(-1).saikiweb_current_page,baseline.current_page);assert.equal(confirmations.at(-1).category,category);assert.equal(notifications.at(-1).category,category);}
 const english=await api.POST({json:async()=>({...baseline,locale:'en',category:'jobseek-studio'})});assert.equal(english.status,200);assert.equal(saved.at(-1).saikiweb_locale,'en');assert.equal(confirmations.at(-1).locale,'en');report('all categories and English JobSeek: API -> mocked DB -> both mocked notifications');
 const count=saved.length;for(const body of [{...baseline,category:'unknown'},{...baseline,category:'jobseek-studio',email:'invalid'},{...baseline,category:'jobseek-studio',name:22},{...baseline,category:'jobseek-studio',message:'short'},{...baseline,category:'jobseek-studio',phone:{}},{...baseline,category:'jobseek-studio',locale:'xx'}])assert.equal((await api.POST({json:async()=>body})).status,400);assert.equal(saved.length,count);report('invalid API payloads rejected without writes');
 dbMode='missing';assert.equal((await api.POST({json:async()=>({...baseline,category:'jobseek-studio'})})).status,503);dbMode='fail';assert.equal((await api.POST({json:async()=>({...baseline,category:'jobseek-studio'})})).status,500);assert.equal(saved.length,count);report('DB absent and insert failure return non-success; no notifications on failed storage');
 const mail=[];process.env.SMTP_USER='test@example.invalid';process.env.SMTP_PASS='mock-only';
 const emailModule=makeLoader({'nodemailer':{default:{createTransport:()=>({sendMail:async m=>{mail.push(m);return {};}})}}})(path.join(root,'lib/email.ts'));
 for(const locale of ['id','en'])for(const category of ['jobseek-studio','blastmail','apick','general']){const data={...baseline,category,locale};await emailModule.sendVisitorConfirmation(data);await emailModule.sendAdminNotification(data);const label=registry.productCategories.find(p=>p.value===category)?.label;if(label){assert.ok(mail.at(-2).html.includes(label));assert.ok(mail.at(-1).html.includes(label));assert.ok(mail.at(-1).subject.includes(label));}}
 assert.equal(mail.length,16);report('actual bilingual email templates rendered through mock SMTP transporter (16 messages)');
 console.log(`\n${results.length} groups passed; ${saved.length} mock-only inquiries; no network operations.`);
})().catch(e=>{console.error(e);process.exitCode=1;});
