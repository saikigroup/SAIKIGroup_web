// Isolated route tests (mock Supabase, no secrets or network). Run after npm ci:
// node tests/portfolio-routes.cjs
const fs = require('node:fs');
const ts = require('typescript');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function compile(file, modules) {
  const source = fs.readFileSync(path.join(root,file),'utf8');
  const {outputText, diagnostics} = ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX},fileName:file,reportDiagnostics:true});
  assert.equal(diagnostics.filter(x=>x.category===ts.DiagnosticCategory.Error).length,0,file);
  const mod={exports:{}};new Function('exports','require','module',outputText)(mod.exports,k=>modules[k]||require(k),mod);return mod.exports;
}
const common=compile('lib/portfolio.ts',{});
assert(common.validPortfolioSlug('lasabustywearwebapp'));
for(const slug of ['','../admin','UPPER','a/b','a--b','a?x=1','x'.repeat(101)]) assert(!common.validPortfolioSlug(slug),slug);
const html='<!doctype html><html><body>Demo</body></html>';
const files=new Map();let row=null;let requested=[];
const db={from(){let filters={},mode='read',values; const q={select(){return q},order(){return q},eq(k,v){filters[k]=v;return q},insert(v){mode='insert';values=v;return q},update(v){mode='update';values=v;return q},delete(){mode='delete';return q},async maybeSingle(){return finish()},async single(){return finish()}};
function finish(){let exists=row&&Object.entries(filters).every(([k,v])=>row[k]===v);if(mode==='insert'){if(row)return {data:null,error:{message:'duplicate'}};row={created_at:new Date().toISOString(),...values};return {data:{...row},error:null};}if(mode==='update'&&exists){row={...row,...values};return {data:{...row},error:null};}if(mode==='delete'&&exists){const data={...row};row=null;return {data,error:null};}return {data:exists?{...row}:null,error:null};}return q;},storage:{from(){return {async createSignedUploadUrl(path){requested.push(path);return {data:{token:'mock-token'},error:null}},async download(path){return files.has(path)?{data:new Blob([files.get(path)]),error:null}:{data:null,error:{message:'missing'} }},async remove(paths){paths.forEach(p=>files.delete(p));return {error:null}}}}}};
const next={NextResponse:{json(data,init){return new Response(JSON.stringify(data),{...init,headers:{...init?.headers,'Content-Type':'application/json'}})}}};
const modules={'@/lib/portfolio':common,'@/lib/supabase':{getSupabaseAdmin:()=>db},'next/server':next};
const admin=compile('app/api/admin/portfolio/route.ts',modules),wrapper=compile('app/portfolio/[slug]/route.ts',modules),preview=compile('app/portfolio/[slug]/preview/route.ts',modules);
const slug='lasabustywearwebapp'; const params=()=>({params:Promise.resolve({slug})}); const publicReq=new Request('https://saiki.id/portfolio/'+slug);process.env.ADMIN_PASSWORD='local-test-only';
const req=(body,auth=true,method='POST')=>new Request('https://saiki.id/api/admin/portfolio',{method,headers:{'Content-Type':'application/json',...(auth?{'x-admin-password':'local-test-only'}:{})},...(body?{body:JSON.stringify(body)}:{})});
(async()=>{
  assert.equal((await admin.GET(req(null,false,'GET'))).status,401);
  assert.equal((await admin.POST(req({slug,action:'prepare'},false))).status,401);
  assert.equal((await wrapper.GET(publicReq,params())).status,404);
  const base={slug,title:'LASA & Busty',client_name:'LASA',filename:'demo.html',size_bytes:html.length,expected_updated_at:null};
  assert.equal((await admin.POST(req({...base,action:'prepare',size_bytes:common.MAX_PORTFOLIO_BYTES+1}))).status,400);
  const prep=await (await admin.POST(req({...base,action:'prepare'}))).json();assert(prep.success);assert(common.validPortfolioPath(slug,prep.data.path));
  assert.equal((await admin.POST(req({...base,action:'save',published:false,object_path:prep.data.path}))).status,400);
  files.set(prep.data.path,html);
  const save=await admin.POST(req({...base,action:'save',published:false,object_path:prep.data.path}));assert.equal(save.status,200);assert.equal((await wrapper.GET(publicReq,params())).status,404);assert.equal((await preview.GET(publicReq,params())).status,404);
  assert.equal((await admin.POST(req({...base,action:'prepare'}))).status,409);
  assert.equal((await admin.POST(req({...base,action:'save',published:true,expected_updated_at:row.updated_at}))).status,200);
  const view=await wrapper.GET(publicReq,params());assert.equal(view.status,200);assert((await view.text()).includes('sandbox="allow-scripts"'));
  const raw=await preview.GET(publicReq,params());assert.equal(raw.status,200);assert.equal(await raw.text(),html);assert(raw.headers.get('content-security-policy').includes('sandbox allow-scripts'));assert(raw.headers.get('content-security-policy').includes("connect-src 'none'"));assert.equal(raw.headers.get('cache-control'),'no-store');
  const replacement=await (await admin.POST(req({...base,action:'prepare',expected_updated_at:row.updated_at}))).json();files.set(replacement.data.path,html.replace('Demo','New demo'));
  const replace=await admin.POST(req({...base,action:'save',published:true,object_path:replacement.data.path,expected_updated_at:row.updated_at}));assert.equal(replace.status,200);assert(!files.has(prep.data.path));assert((await (await preview.GET(publicReq,params())).text()).includes('New demo'));
  assert.equal((await admin.POST(req({...base,action:'save',published:false,expected_updated_at:row.updated_at}))).status,200);assert.equal((await wrapper.GET(publicReq,params())).status,404);assert.equal((await preview.GET(publicReq,params())).status,404);
  assert.equal((await admin.DELETE(req({slug,expected_updated_at:row.updated_at},true,'DELETE'))).status,200);assert.equal(files.size,0);assert.equal(row,null);
  console.log('PASS: slug/path validation, admin authorization, size limit, missing upload, draft, duplicate slug, publish, sandbox headers, replacement, unpublish, delete (mock database/storage).');
})().catch(err=>{console.error(err);process.exitCode=1;});
