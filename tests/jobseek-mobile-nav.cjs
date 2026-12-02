// Offline render contract for all four product routes; no DB or SMTP.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const file='components/jobseek/JobSeekHeader.tsx';
const source=read(file);
const {outputText,diagnostics}=ts.transpileModule(source,{fileName:file,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
assert.equal(diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
const jsx=(type,props)=>({type,props:props||{}}),Fragment=Symbol('fragment');
const mocks={'react/jsx-runtime':{jsx,jsxs:jsx,Fragment},react:{useEffect:()=>{},useRef:()=>({current:null})},'next/link':{__esModule:true,default:props=>jsx('a',props)},'lucide-react':{Menu:props=>jsx('svg',props),X:props=>jsx('svg',props)},'@/components/layout/LanguageSwitch':{LanguageSwitch:({locale})=>jsx('div',{className:'nav-language',children:['id','en'].map(l=>jsx('a',{href:`/${l}/jobseek-studio`,'aria-current':locale===l?'true':undefined,'aria-label':l==='id'?'Bahasa Indonesia':'English',children:l.toUpperCase()}))})}};
const mod={exports:{}};vm.runInThisContext('(function(require,module,exports){'+outputText+'\n})')(id=>id.endsWith('.css')?{}:mocks[id],mod,mod.exports);
const expand=node=>Array.isArray(node)?node.flatMap(expand):node==null||typeof node==='boolean'||typeof node==='string'||typeof node==='number'?[]:typeof node.type==='function'?expand(node.type(node.props)):node.type===Fragment?expand(node.props.children):[{...node,children:expand(node.props.children)}];
const find=(nodes,pred)=>nodes.flatMap(n=>[...(pred(n)?[n]:[]),...find(n.children,pred)]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function html(n){if(Array.isArray(n))return n.map(html).join('');if(n==null||typeof n==='boolean')return '';if(typeof n==='string'||typeof n==='number')return esc(n);if(typeof n.type==='function')return html(n.type(n.props));if(n.type===Fragment)return html(n.props.children);const attrs=Object.entries(n.props).filter(([k,v])=>!['children','ref','key'].includes(k)&&!k.startsWith('on')&&v!=null&&typeof v!=='boolean').map(([k,v])=>` ${k==='className'?'class':k}="${esc(v)}"`).join('');return `<${n.type}${attrs}>`+(['img'].includes(n.type)?'':html(n.props.children)+`</${n.type}>`);}
for(const locale of ['id','en'])for(const view of ['landing','pricing','demo','checkout'])for(const subscriptionEnabled of [true,false]){
 const tree=mod.exports.JobSeekHeader({locale,view,subscriptionEnabled});const nodes=expand(tree),navs=find(nodes,n=>n.type==='nav');assert.equal(navs.length,2);assert.equal(find(nodes,n=>n.type==='summary').length,1);const rootHref=`/${locale}/jobseek-studio`;const expected=[view==='landing'?'#discovery':rootHref,rootHref+'/demo',...(subscriptionEnabled?[rootHref+'/pricing']:[])];
 for(const nav of navs){assert.deepEqual(nav.children.filter(n=>n.type==='a').map(n=>n.props.href),expected);assert.equal(find([nav],n=>n.props.className==='nav-language').length,1);}
 assert(!/Contact us|Hubungi kami/i.test(html(tree)));if(process.argv[2]==='--fixture'&&locale==='id'&&view==='landing'&&subscriptionEnabled)fs.writeFileSync(process.argv[3],`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;font:15px Arial}.jobseek{--pad:24px;overflow-x:clip;isolation:isolate}${read('components/jobseek/styles/product-header.css')}</style></head><body><div class="jobseek">${html(tree)}<section id="discovery" style="height:1200px">Features</section></div></body></html>`);
}
for(const p of ['components/jobseek/JobSeekLanding.tsx','components/jobseek/JobSeekSubpage.tsx']){const c=read(p);assert.equal((c.match(/<JobSeekHeader\b/g)||[]).length,1);assert(!c.includes('navcta'));}
console.log('PASS 16 render contracts: ID/EN, four routes, enabled/disabled; identical mobile and desktop links; no header contact CTA.');
