# Run after node tests/jobseek-fixture.cjs. Requires Python Playwright + Chromium.
from pathlib import Path
import json, os, tempfile
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
output=Path(os.environ.get('JOBSEEK_QA_OUTPUT', tempfile.gettempdir()))
output.mkdir(parents=True,exist_ok=True)
results=[];errors=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
 page.on('pageerror',lambda e:errors.append(str(e)))
 for loc in ['id','en']:
  import re,base64,mimetypes
  html=(Path(tempfile.gettempdir()) / f'jobseek-fixture-{loc}.html').read_text()
  def embed(m):
   path=m.group(1);f=root/'public'/path.lstrip('/');return 'src="data:'+mimetypes.guess_type(str(f))[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()+'"'
  html=re.sub(r'src="(/images/[^" ]+)"',embed,html)
  native=(root/'components/jobseek/motion/native.js').read_text().replace('export function','function')
  html=html.replace("import {initializeNative} from '/native.js';",native)
  page.set_content(html);page.wait_for_function('!!window.jobseekNative',timeout=8000);
  for w in [320,375,393,430,768,1024,1440,1920,2560,3840]:
   page.set_viewport_size({'width':w,'height':900 if w>=768 else 852});page.wait_for_timeout(80)
   overflow=page.evaluate('document.documentElement.scrollWidth > innerWidth+1');sceneissues=[]
   for i in range(6):
    page.evaluate('(i)=>document.querySelectorAll(".film")[i].click()',i)
    detail=page.evaluate('''()=>{const s=document.querySelector('.scene.active'),c=s.querySelector('.scene-copy'),h=c.querySelector('h2'),r=c.getBoundingClientRect(),b=h.getBoundingClientRect(),sr=s.getBoundingClientRect();return {active:s.dataset.scene,overflow:c.scrollWidth>c.clientWidth+2||h.scrollWidth>h.clientWidth+2||r.right>sr.right+3||r.left<sr.left-3||r.bottom>sr.bottom+3,h:h.textContent,fg:getComputedStyle(h).color,bg:getComputedStyle(c).backgroundColor}}''')
    if detail['overflow'] or int(detail['active'])!=i:sceneissues.append({'scene':i,**detail})
   reelissues=[]
   for j in range(6):
    reel=page.evaluate('''()=>{let r=document.querySelector('.feature-reel'),v=r.querySelector('.reel-viewport'),c=r.querySelector('[data-slot="0"]'),t=c.querySelector('.reel-copy'),b=c.getBoundingClientRect(),vb=v.getBoundingClientRect();return {index:Number(c.dataset.reelCard),height:r.getBoundingClientRect().height,clipped:b.left<vb.left-1||b.right>vb.right+1||b.top<vb.top-1||b.bottom>vb.bottom+1,copyOverflow:t.scrollWidth>t.clientWidth+1||t.scrollHeight>c.clientHeight-8,perspective:getComputedStyle(v).perspective,transform:getComputedStyle(r.querySelector('[data-slot="1"]')).transform}}''')
    if reel['index']!=j or reel['clipped'] or reel['copyOverflow'] or reel['perspective']!='650px' or 'matrix3d' not in reel['transform']:reelissues.append(reel)
    page.evaluate('document.querySelector(".reel-forward").click()')
   results.append({'locale':loc,'width':w,'overflow':overflow,'sceneIssues':sceneissues,'reelIssues':reelissues,'reelPass':not reelissues})
  page.set_viewport_size({'width':1440,'height':900});page.evaluate('window.scrollTo(0,0)');page.evaluate('document.querySelectorAll(".film")[0].click()');page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(120);page.screenshot(path=str(output / f'jobseek-{loc}-desktop.png'))
  page.set_viewport_size({'width':393,'height':852});page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(120);page.screenshot(path=str(output / f'jobseek-{loc}-mobile.png'))
  page.evaluate('document.querySelectorAll(".orbit-node")[4].click()');page.evaluate('document.querySelector(".orbit-link").click()');assert page.locator('.scene.active').get_attribute('data-scene')=='4';page.evaluate('document.querySelectorAll(".demo-tab")[3].click()');assert page.locator('#panel-3').is_visible();page.locator('#tab-3').focus();page.keyboard.press('ArrowRight');assert page.locator('#panel-4').is_visible();page.locator('.faq-list summary').first.click();assert page.locator('.faq-list details').first.get_attribute('open') is not None
  assert len(page.locator('a[href*="product=jobseek-studio"]').all())==4
  page.evaluate('document.querySelectorAll(".film")[1].click()');page.locator('.scene.active').scroll_into_view_if_needed();page.locator('.scene.active img').evaluate('(img)=>img.decode()');page.wait_for_timeout(180);page.screenshot(path=str(output / f'jobseek-{loc}-feature-mobile.png'))
 browser.close()
(output / 'jobseek-browser-results.json').write_text(json.dumps({'results':results,'pageErrors':errors},indent=2));print('tested',len(results),'locale/width combinations; scenes',len(results)*6,'errors',errors);print('issue combinations',[(x['locale'],x['width'],x['overflow'],[z['scene'] for z in x['sceneIssues']],x['reelPass']) for x in results if x['overflow'] or x['sceneIssues'] or not x['reelPass']]);

assert not errors and all(not x["overflow"] and not x["sceneIssues"] and x["reelPass"] for x in results)
