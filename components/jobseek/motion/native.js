// Route-scoped progressive enhancement, also used if optional motion fails.
export function initializeNative(root, locale) {
  const $ = (q, p = root) => p.querySelector(q);
  const $$ = (q, p = root) => [...p.querySelectorAll(q)];
  const abort = new AbortController();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listen = (el, event, fn, options = {}) => el?.addEventListener(event, fn, { ...options, signal: abort.signal });
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const scenes = $$('.scene'), films = $$('.film'), nodes = $$('.orbit-node'), tabs = $$('[role=tab]');
  const stage = $('#stage'), prev = $('#prev'), next = $('#next'), journey = $('.journey'), sticky = $('.journey-sticky');
  let active = 0, chosen = 0, personaIndex = 0, adapter = null, frame = 0, range = 0, pinned = false;
  let tickerObserver, personaObserver;
  const motion = () => reduced.matches ? 'auto' : 'smooth';
  const header = () => parseFloat(getComputedStyle(root).getPropertyValue('--nav')) || 64;
  function sync(i) {
    active = clamp(i, 0, scenes.length - 1);
    scenes.forEach((scene, j) => { scene.classList.toggle('active', j === active); scene.setAttribute('aria-hidden', String(j !== active)); scene.inert = j !== active; if (j === active) { const img = scene.querySelector('img'); if(img) img.loading = 'eager'; } });
    films.forEach((film, j) => film.setAttribute('aria-current', String(j === active)));
    prev.disabled = active === 0; next.disabled = active === scenes.length - 1;
    $('#filmmeter').style.width = `${(active + 1) / scenes.length * 100}%`;
    $('#reel-n').textContent = String(active + 1).padStart(2, '0');
    $('.reel-progress').style.strokeDashoffset = String(125.66 * (1 - (active + 1) / scenes.length));
    const f = films[active], strip = f.parentElement;
    strip.scrollTo({left: Math.max(0, f.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + f.clientWidth / 2), behavior: motion()});
  }
  function activate(i, fromScroll = false) {
    i = clamp(i, 0, scenes.length - 1);
    if (adapter) adapter.go(i, fromScroll);
    sync(i);
  }
  function go(i) {
    i = clamp(i, 0, scenes.length - 1);
    activate(i);
    if (pinned) window.scrollTo({ top: journey.getBoundingClientRect().top + window.scrollY - header() + range * i / (scenes.length - 1), behavior: 'instant' });
  }
  films.forEach((film, i) => listen(film, 'click', () => go(i)));
  listen(prev, 'click', () => go(active - 1)); listen(next, 'click', () => go(active + 1));
  stage.tabIndex = 0; stage.setAttribute('aria-label', locale === 'id' ? 'Galeri fitur' : 'Feature gallery');
  listen(stage, 'keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(active + (e.key === 'ArrowRight' ? 1 : -1)); }});
  let touchX = 0, touchY = 0;
  listen(stage, 'touchstart', e => { touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY; }, { passive: true });
  listen(stage, 'touchend', e => { if (adapter) return; const x = e.changedTouches[0].clientX - touchX, y = e.changedTouches[0].clientY - touchY; if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) go(active + (x < 0 ? 1 : -1)); }, { passive: true });
  function choose(i) {
    chosen = i; nodes.forEach((node, j) => node.setAttribute('aria-pressed', String(i === j)));
    $('.orbit-count').textContent = String(i + 1).padStart(2, '0');
    $('#orbit-name').textContent = $('strong', nodes[i]).textContent;
    $('#orbit-desc span').textContent = $('h2', scenes[i]).textContent;
    const arc = $('.dial-progress'), dot = $('.dial-dot');
    if (arc) arc.style.transform = `rotate(${60 * i}deg)`;
    if (dot) dot.setAttribute('transform', `rotate(${60 * i} 520 270)`);
  }
  const dial = $('.atlas-dial');
  if (dial) {
    const arc = document.createElementNS('http://www.w3.org/2000/svg', 'path'); arc.setAttribute('d','M 417.5 92.46 A 205 205 0 0 1 622.5 92.46'); arc.setAttribute('fill','none'); arc.setAttribute('class','dial-progress'); dial.append(arc);
    const dot = document.createElementNS('http://www.w3.org/2000/svg','circle'); dot.setAttribute('r','4'); dot.setAttribute('cx','520'); dot.setAttribute('cy','65'); dot.setAttribute('class','dial-dot'); dial.append(dot);
  }
  nodes.forEach((node, i) => { listen(node,'click',() => choose(i)); listen(node,'keydown',e => { if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return; e.preventDefault(); const j = (i + (['ArrowLeft','ArrowUp'].includes(e.key) ? nodes.length - 1 : 1)) % nodes.length; choose(j); nodes[j].focus(); }); });
  listen($('.orbit-link'), 'click', e => { e.preventDefault(); go(chosen); if (!pinned) journey.scrollIntoView({behavior: motion(), block:'start'}); });
  function demo(i, focus = false) { tabs.forEach((b,j) => { b.setAttribute('aria-selected', String(i===j)); b.tabIndex = i===j ? 0 : -1; $(`#${b.getAttribute('aria-controls')}`).hidden = i !== j; }); const tab=tabs[i], strip=tab.parentElement; if(strip.scrollWidth>strip.clientWidth+2) strip.scrollTo({left:Math.max(0,tab.offsetLeft-strip.offsetLeft-strip.clientWidth/2+tab.clientWidth/2),behavior:motion()}); if(focus) tab.focus({preventScroll:true}); }
  tabs.forEach((tab,i) => { listen(tab,'click',()=>demo(i)); listen(tab,'keydown',e=>{let j=i;if(['ArrowRight','ArrowDown'].includes(e.key))j=(i+1)%tabs.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();demo(j,true);}); });
  initializePractice(root, locale, listen);
  const people = $('.people'), persons = $$('.person');
  const controls = $('.persona-controls');
  const pagination = $('.persona-pagination');
  function personaGo(i) {
    personaIndex = clamp(i, 0, persons.length-1);
    if(adapter) adapter.persona(personaIndex);
    else if (people.scrollWidth > people.clientWidth + 2) people.scrollTo({left:persons[personaIndex].offsetLeft - people.offsetLeft,behavior:motion()});
    pagination.textContent = `${personaIndex + 1} / ${persons.length}`;
  }
  listen($('.persona-prev'),'click',()=>personaGo(personaIndex-1)); listen($('.persona-next'),'click',()=>personaGo(personaIndex+1));
  controls.hidden = false; personaGo(0);
  const reel = $('.feature-reel'), reelCards = $$('.reel-card'), reelBack = $('.reel-back'), reelControls = $('.reel-controls'), reelPause = $('.reel-pause');
  let reelIndex = 0, reelTimer = 0, reelVisible = !('IntersectionObserver' in window), reelPaused = false, reelHover = false, reelFocus = false, reelTouchX = 0, reelTouchY = 0;
  const reelCount = reelCards.length;
  const reelSlot = i => ((i - reelIndex + reelCount + 2) % reelCount) - 2;
  function renderReel(direction = 1) {
    reelCards.forEach((card, i) => {
      const old = Number(card.dataset.slot), slot = reelSlot(i);
      // An item wrapping through the hidden far edge must not cross the visible center.
      const target = slot === 3 ? (direction > 0 ? -3 : 3) : slot;
      const jump = !Number.isNaN(old) && Math.abs(old - target) > 2;
      if (jump) { card.dataset.jump = 'true'; card.dataset.slot = String(Math.sign(target)*3); void card.offsetWidth; delete card.dataset.jump; void card.offsetWidth; }
      card.dataset.slot = String(target);
      if (slot === 3) card.setAttribute('aria-hidden','true'); else card.removeAttribute('aria-hidden');
    });
  }
  function stopReel() { if(reelTimer) window.clearTimeout(reelTimer); reelTimer = 0; }
  function scheduleReel() {
    stopReel();
    if (!reelVisible || reelPaused || reelHover || reelFocus || reduced.matches || document.hidden) return;
    reelTimer = window.setTimeout(()=>{ moveReel(1); }, 2800);
  }
  function moveReel(direction) { reelIndex = (reelIndex + direction + reelCount) % reelCount; renderReel(direction); scheduleReel(); }
  function updatePause() {
    reelPause.dataset.paused = String(reelPaused || reduced.matches);
    reelPause.disabled = reduced.matches;
    reelPause.setAttribute('aria-label', locale === 'id' ? (reelPaused || reduced.matches ? 'Putar carousel' : 'Jeda carousel') : (reelPaused || reduced.matches ? 'Play carousel' : 'Pause carousel'));
  }
  if (reel && reelCount === 6) {
    renderReel(); reel.dataset.ready = 'true'; reelBack.hidden = false; reelControls.hidden = false; updatePause();
    listen(reelBack,'click',()=>moveReel(-1)); listen($('.reel-forward'),'click',()=>moveReel(1));
    listen(reelPause,'click',()=>{ reelPaused = !reelPaused; updatePause(); scheduleReel(); });
    listen(reel,'mouseenter',()=>{ reelHover = true; stopReel(); });
    listen(reel,'mouseleave',()=>{ reelHover = false; scheduleReel(); });
    listen(reel,'focusin',()=>{ reelFocus = true; stopReel(); });
    listen(reel,'focusout',e=>{ if(!reel.contains(e.relatedTarget)){reelFocus=false;scheduleReel();} });
    listen(reel,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveReel(e.key==='ArrowRight'?1:-1);}});
    listen(reel,'touchstart',e=>{reelTouchX=e.changedTouches[0].clientX;reelTouchY=e.changedTouches[0].clientY;stopReel();},{passive:true});
    listen(reel,'touchend',e=>{const x=e.changedTouches[0].clientX-reelTouchX,y=e.changedTouches[0].clientY-reelTouchY;if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3)moveReel(x<0?1:-1);else scheduleReel();},{passive:true});
    listen(reel,'touchcancel',scheduleReel,{passive:true});
    listen(reduced,'change',()=>{updatePause();scheduleReel();}); listen(document,'visibilitychange',scheduleReel);
    if('IntersectionObserver' in window){tickerObserver=new IntersectionObserver(entries=>{reelVisible=entries[0].isIntersecting;scheduleReel();});tickerObserver.observe(reel);}else scheduleReel();
  }
  function layout() { pinned = innerWidth > 1024 && innerHeight >= 830 && !reduced.matches && sticky.offsetHeight <= innerHeight-header()+2; journey.classList.toggle('pinned',pinned); range=pinned?Math.round(innerHeight*.55*(scenes.length-1)):0; journey.style.height=pinned?`${sticky.offsetHeight+range}px`:''; schedule(); }
  function onFrame() { frame=0; if(pinned){const progress=clamp((header()-journey.getBoundingClientRect().top)/Math.max(range,1),0,1); const i=Math.round(progress*(scenes.length-1)); if(i!==active)activate(i,true);} }
  function schedule(){if(!frame)frame=requestAnimationFrame(onFrame);}
  root.classList.add('enhanced'); sync(0); choose(0); demo(0); layout();
  listen(window,'scroll',schedule,{passive:true});listen(window,'resize',layout,{passive:true});listen(reduced,'change',layout);
  if('IntersectionObserver' in window){personaObserver=new IntersectionObserver(entries=>{if(adapter)return;entries.forEach(e=>{if(e.intersectionRatio>.75&&people.scrollWidth>people.clientWidth+2){personaIndex=persons.indexOf(e.target);pagination.textContent=`${personaIndex+1} / ${persons.length}`;}});},{root:people,threshold:.75});persons.forEach(p=>personaObserver.observe(p));}
  return { get active(){return active;}, get personaIndex(){return personaIndex;}, sync, syncPersona(i){personaIndex=i;pagination.textContent=`${i+1} / ${persons.length}`;}, setAdapter(a){adapter=a;layout();}, layout, destroy(){abort.abort();if(frame)cancelAnimationFrame(frame);tickerObserver?.disconnect();personaObserver?.disconnect();root.classList.remove('enhanced','library-motion');journey.classList.remove('pinned');journey.style.height='';scenes.forEach(s=>{s.classList.remove('active');s.removeAttribute('aria-hidden');s.inert=false;});$('.dial-progress')?.remove();$('.dial-dot')?.remove();stopReel();if(reel){delete reel.dataset.ready;reelCards.forEach(c=>{delete c.dataset.slot;delete c.dataset.jump;c.removeAttribute('aria-hidden');});reelBack.hidden=true;reelControls.hidden=true;}controls.hidden=true; } };
}

// Public practice lab: deterministic, local-only text analysis. No network or storage.
function initializePractice(root, locale, listen) {
  const lab = root.querySelector('[data-practice-demo]');
  if (!lab) return;
  const $ = id => lab.querySelector(`#practice-${id}`);
  const action = name => lab.querySelector(`[data-practice="${name}"]`);
  const t = (id, en) => locale === 'id' ? id : en;
  const roles = {
    marketing: { title:'Marketing / Business Development', skills:['marketing','campaign','sales','crm','conversion','analytics','negotiation','segmentation'], cv:t('Saya mengelola campaign marketing untuk segmen B2B, menggunakan CRM untuk memantau sales pipeline. Saya meningkatkan conversion rate sebesar 15% dalam tiga bulan.','I managed a B2B marketing campaign, used CRM to monitor the sales pipeline and improved conversion rate by 15% in three months.'), jd:t('Mengelola marketing campaign, CRM, sales pipeline, analytics, negotiation, dan segmentation.','Manage marketing campaigns, CRM, sales pipeline, analytics, negotiation and segmentation.') },
    operations: { title:'Operations / Supply Chain', skills:['operations','inventory','logistics','procurement','forecasting','kpi','warehouse','process improvement'], cv:t('Saya mengelola operations dan inventory di warehouse serta memantau KPI. Saya mengurangi waktu proses sebesar 12%.','I managed operations and inventory in a warehouse, tracked KPI performance and reduced processing time by 12%.'), jd:t('Mengelola operations, warehouse, inventory, procurement, forecasting, logistics, dan process improvement.','Manage operations, warehouse, inventory, procurement, forecasting, logistics and process improvement.') },
    analyst: { title:'Business / Data Analyst', skills:['excel','sql','python','dashboard','analytics','statistics','visualization','reporting'], cv:t('Saya menggunakan Excel dan SQL untuk reporting penjualan, membuat dashboard mingguan, dan mengurangi waktu reporting sebesar 20%.','I used Excel and SQL for sales reporting, created a weekly dashboard and reduced reporting time by 20%.'), jd:t('Menganalisis data menggunakan SQL, Python, Excel, statistics, dashboard, visualization, dan reporting.','Analyse data using SQL, Python, Excel, statistics, dashboards, visualization and reporting.') },
    graduate: { title:'Fresh Graduate / Entry Level', skills:['excel','communication','teamwork','research','presentation','project','analysis','problem solving'], cv:t('Dalam project kampus, saya melakukan research dan analysis menggunakan Excel bersama tim beranggotakan 4 orang. Saya menyiapkan presentation hasil riset.','In a university project, I conducted research and analysis using Excel with a team of 4. I prepared a presentation of our findings.'), jd:t('Memiliki communication, teamwork, Excel, research, presentation, dan problem solving yang baik.','Strong communication, teamwork, Excel, research, presentation and problem solving skills.') }
  };
  const aliases = {campaign:['kampanye','campaigns'],sales:['penjualan'],conversion:['konversi'],analytics:['analitik'],negotiation:['negosiasi'],segmentation:['segmentasi'],operations:['operasional'],inventory:['persediaan','stok'],logistics:['logistik'],procurement:['pengadaan'],forecasting:['peramalan'],warehouse:['gudang'], 'process improvement':['perbaikan proses'],statistics:['statistik'],visualization:['visualisasi'],reporting:['pelaporan'],dashboard:['dashboards'],communication:['komunikasi'],teamwork:['kerja sama','kerjasama'],research:['riset','penelitian'],presentation:['presentasi'],project:['proyek'],analysis:['analisis'],'problem solving':['pemecahan masalah']};
  const role = () => roles[$('role').value] || roles.marketing;
  const text = id => $(id).value.trim();
  const has = (str, term) => [term, ...(aliases[term] || [])].some(v => (` ${str.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ')} `).includes(` ${v.toLowerCase()} `));
  const skills = (str) => role().skills.filter(s => has(str,s));
  const num = str => /\d+(?:[.,]\d+)?\s*%|\b\d+[.,]?\d*\s*(?:days?|hours?|months?|weeks?|people|clients?|customers?|hours?|hari|jam|bulan|minggu|orang|pelanggan|klien|unit|jobs?|juta|million)\b/i.test(str);
  const act = str => /\b(?:mengelola|memimpin|membuat|menyusun|mengurangi|meningkatkan|menganalisis|melakukan|mengembangkan|mengimplementasikan|menyiapkan|memantau|managed|led|built|created|analysed|analyzed|developed|improved|reduced|increased|implemented|conducted|prepared|tracked|used|designed)\b/i.test(str);
  const outcome = str => num(str) || /\b(?:hasil|berhasil|meningkat|menurun|tercapai|selesai|improved|achieved|reduced|increased|completed|outcome|result)\b/i.test(str);
  const context = str => /\b(?:ketika|saat|dalam|proyek|project|team|tim|during|when|while|at|for)\b/i.test(str);
  const words = str => str.split(/\s+/).filter(Boolean).length;
  let questions = [], index = 0, evaluated = false, finished = false, lastAnswer = '', answers = [];
  function result(id, title, lines) {
    const el = $(id); el.replaceChildren();
    const head = document.createElement('strong'); head.textContent=title; el.append(head);
    if(lines.length){const list=document.createElement('ul');lines.forEach(line=>{const li=document.createElement('li');li.textContent=line;list.append(li);});el.append(list);}
    el.hidden=false;
  }
  function hide(id) { $(id).hidden = true; $(id).replaceChildren(); }
  function go(i) { lab.querySelector(`#tab-${i}`).click(); }
  function matchData(){ const required=skills(text('jd')), have=skills(text('cv')); return {required, matched:required.filter(x=>have.includes(x)), gaps:required.filter(x=>!have.includes(x))}; }
  function makeQuestions(){
    const title=role().title, stage=$('stage').value, gap=matchData().gaps[0];
    const first = stage==='director' ? t(`Apa prioritas 90 hari pertama kamu untuk posisi ${title}?`, `What would your first 90-day priorities be in a ${title} role?`) : stage==='user' ? t(`Ceritakan pengalaman paling relevan dengan tanggung jawab ${title}.`, `Describe your most relevant experience for a ${title} role.`) : t(`Ceritakan latar belakang kamu dan alasan tertarik pada posisi ${title}.`, `Tell me about your background and why you are interested in a ${title} role.`);
    const second=gap?t(`Lowongan menyebut ${gap}. Apa pengalaman terkait atau bagaimana kamu akan menutup gap tersebut?`,`The vacancy mentions ${gap}. What experience do you have with it, or how would you address that gap?`):t(`Ceritakan satu tantangan terkait ${role().skills[0]} yang kamu hadapi. Apa tindakanmu?`,`Describe a challenge involving ${role().skills[0]}. What did you do?`);
    const third=stage==='director'?t('Bagaimana kamu menentukan prioritas saat target dan sumber daya tidak seimbang? Berikan contoh.','How do you prioritise when targets and resources are misaligned? Give an example.'):t('Ceritakan satu hasil pekerjaan atau proyek yang bisa kamu jelaskan secara konkret. Apa kontribusi pribadi kamu?','Describe a work or project outcome you can explain concretely. What was your personal contribution?');
    return [first,second,third];
  }
  function resetInterview(){questions=[];index=0;evaluated=false;finished=false;lastAnswer='';answers=[];$('answer').value='';$('progress').textContent=t('Pertanyaan 1 / 3','Question 1 / 3');$('question').textContent=t('Pilih Mulai sesi untuk memulai latihan.','Select Start session to begin.');action('next').disabled=true;action('next').textContent=t('Pertanyaan berikutnya','Next question');hide('question-result');hide('answer-result');$('original').hidden=true;$('original-text').textContent='';['s','t','a','r'].forEach(k=>{$(`star-${k}`).value='';});$('draft').value='';$('draft').hidden=true;$('draft-label').hidden=true;action('copy').hidden=true;hide('refinement-result');$('copy-status').textContent='';}
  function questionAt(){ $('progress').textContent=t(`Pertanyaan ${index+1} / ${questions.length}`,`Question ${index+1} / ${questions.length}`);$('question').textContent=questions[index];$('answer').value='';evaluated=false;action('next').disabled=true;action('next').textContent=index===questions.length-1?t('Selesaikan sesi','Finish session'):t('Pertanyaan berikutnya','Next question');hide('answer-result'); }
  function start(){resetInterview();questions=makeQuestions();questionAt();go(3);$('answer').focus({preventScroll:true});}
  listen($('role'),'change',()=>{hide('cv-result');hide('match-result');resetInterview();});
  listen($('stage'),'change',resetInterview);
  listen($('cv'),'input',()=>{hide('cv-result');hide('match-result');hide('question-result');});
  listen($('jd'),'input',()=>{hide('match-result');hide('question-result');});
  listen(action('sample-cv'),'click',()=>{$('cv').value=role().cv;hide('cv-result');hide('match-result');hide('question-result');});
  listen(action('sample-jd'),'click',()=>{$('jd').value=role().jd;hide('match-result');hide('question-result');});
  listen(action('cv'),'click',()=>{const v=text('cv');if(!v){result('cv-result',t('Masukkan ringkasan CV terlebih dahulu.','Enter a CV summary first.'),[]);$('cv').focus();return;}const hits=skills(v);result('cv-result',t('Hasil pemeriksaan teks','Text check result'),[t(`Istilah skill terdeteksi (${hits.length}): ${hits.join(', ')||'belum ada'}.`,`Detected skill terms (${hits.length}): ${hits.join(', ')||'none yet'}.`),act(v)?t('Kata kerja aksi terdeteksi.','Action verbs detected.'):t('Tambahkan kata kerja yang menunjukkan kontribusi pribadi.','Add verbs that show your personal contribution.'),num(v)?t('Indikasi angka/hasil terukur ditemukan; pastikan angkanya faktual.','Measurable figures detected; ensure they are factual.'):t('Tambahkan ukuran hasil yang faktual jika tersedia.','Add a factual measure of the outcome if available.'),words(v)<20?t('Ringkasan masih singkat; tambahkan konteks dan hasil.','The summary is short; add context and outcomes.'):t('Periksa relevansi setiap pengalaman dengan target posisi.','Check each experience for relevance to the target role.')]);});
  listen(action('match'),'click',()=>{if(!text('cv')||!text('jd')){result('match-result',t('CV dan lowongan diperlukan.','Both CV and vacancy text are required.'),[]);return;}const {required,matched,gaps}=matchData();result('match-result',required.length?t(`${matched.length} dari ${required.length} istilah skill lowongan ditemukan di CV`,`${matched.length} of ${required.length} vacancy skill terms found in CV`):t('Tidak ada istilah skill dari bank demo yang terdeteksi.','No skill terms from the demo dictionary detected.'),[t(`Terdeteksi di kedua teks: ${matched.join(', ')||'belum ada'}.`,`Found in both texts: ${matched.join(', ')||'none yet'}.`),t(`Belum terlihat di CV: ${gaps.join(', ')||'tidak ada dari istilah yang terdeteksi'}.`,`Not seen in CV: ${gaps.join(', ')||'none among detected terms'}.`),t('Ini pencocokan kata kunci, bukan skor ATS atau verifikasi kompetensi.','This is keyword matching, not an ATS score or competency verification.')]);});
  listen(action('questions'),'click',()=>{result('question-result',t('Tiga pertanyaan latihan','Three practice questions'),makeQuestions());});
  lab.querySelectorAll('[data-practice="start"]').forEach(el=>listen(el,'click',start));
  listen($('answer'),'input',()=>{if(evaluated){evaluated=false;action('next').disabled=true;hide('answer-result');}});
  listen(action('answer'),'click',()=>{if(!questions.length||finished){result('answer-result',t('Mulai sesi baru terlebih dahulu.','Start a new session first.'),[]);return;}const v=text('answer');if(!v){result('answer-result',t('Tulis jawaban kamu terlebih dahulu.','Write your answer first.'),[]);$('answer').focus();return;}lastAnswer=v;answers[index]=v;evaluated=true;action('next').disabled=false;result('answer-result',t('Feedback jawaban','Answer feedback'),[t(`${words(v)} kata. ${words(v)<25?'Coba elaborasi dengan contoh konkret.':'Periksa kembali apakah jawaban langsung menjawab pertanyaan.'}`,`${words(v)} words. ${words(v)<25?'Try elaborating with a concrete example.':'Check that the answer directly addresses the question.'}`),context(v)?t('Penanda konteks ditemukan.','Context cue detected.'):t('Jelaskan situasi atau tanggung jawab yang relevan.','Explain the relevant situation or responsibility.'),act(v)?t('Kata kerja aksi ditemukan.','Action cue detected.'):t('Jelaskan tindakan pribadi, bukan hanya pekerjaan tim.','Explain your personal actions, not just the team’s work.'),outcome(v)?t('Penanda hasil ditemukan; pastikan hasilnya dapat dijelaskan.','Outcome cue detected; ensure you can explain the result.'):t('Sertakan hasil yang benar-benar terjadi.','Include an outcome that actually occurred.'),num(v)?t('Angka terdeteksi; periksa akurasinya.','A figure was detected; check its accuracy.'):t('Jika relevan, tambahkan ukuran hasil yang faktual.','If relevant, add a factual measure of the result.')]);});
  listen(action('next'),'click',()=>{if(!evaluated||finished)return;if(index<questions.length-1){index++;questionAt();$('answer').focus({preventScroll:true});}else{finished=true;action('next').disabled=true;$('progress').textContent=t('Sesi selesai','Session complete');result('answer-result',t('Latihan selesai','Practice completed'),[t(`${answers.filter(Boolean).length} dari ${questions.length} pertanyaan dijawab dan dievaluasi.`,`${answers.filter(Boolean).length} of ${questions.length} questions answered and evaluated.`),t('Gunakan Answer Refinement untuk menyusun jawaban terakhir.','Use Answer Refinement to structure your last answer.')]);}});
  listen(action('refine'),'click',()=>{const v=text('answer')||lastAnswer;if(v){if($('original-text').textContent!==v){['s','t','a','r'].forEach(k=>{$(`star-${k}`).value='';});$('draft').value='';$('draft').hidden=true;$('draft-label').hidden=true;action('copy').hidden=true;hide('refinement-result');}$('original-text').textContent=v;$('original').hidden=false;}go(4);});
  ['s','t','a','r'].forEach(k=>listen($(`star-${k}`),'input',()=>{$('draft').hidden=true;$('draft-label').hidden=true;action('copy').hidden=true;hide('refinement-result');$('copy-status').textContent='';}));
  listen(action('compose'),'click',()=>{const values=['s','t','a','r'].map(k=>text(`star-${k}`));if(values.some(v=>!v)){result('refinement-result',t('Lengkapi semua bagian STAR dengan fakta kamu.','Complete all four STAR sections with your own facts.'),[]);return;}$('draft').value=values.map((v,i)=>`${['Situation','Task','Action','Result'][i]}: ${v}`).join('\n\n');$('draft').hidden=false;$('draft-label').hidden=false;action('copy').hidden=false;result('refinement-result',t('Draft STAR siap.','STAR draft ready.'),[t('Draft menggunakan masukan kamu tanpa menambah fakta. Edit sebelum digunakan.','The draft uses your input without adding facts. Edit it before use.')]);});
  listen(action('copy'),'click',async()=>{try{await navigator.clipboard.writeText($('draft').value);$('copy-status').textContent=t('Draft disalin.','Draft copied.');}catch{$('draft').focus();$('draft').select();$('copy-status').textContent=t('Teks dipilih. Gunakan Ctrl+C atau menu Salin.','Text selected. Use Ctrl+C or the Copy menu.');}});
  for(let i=1;i<=2;i++)listen(action(`go-${i}`),'click',()=>go(i));
  listen(action('reset'),'click',()=>{$('cv').value='';$('jd').value='';$('role').value='marketing';$('stage').value='hr';hide('cv-result');hide('match-result');resetInterview();go(0);});
}
