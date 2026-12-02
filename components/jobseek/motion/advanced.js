import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/effect-coverflow';
import 'swiper/css/a11y';
import { A11y, EffectCreative, EffectCoverflow, Parallax } from 'swiper/modules';

// No global CDN scripts; everything here is loaded exclusively by the product route.
export function initializeAdvanced(root, native) {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, MorphSVGPlugin);
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];
  const abort = new AbortController();
  const listen = (el, e, fn) => el?.addEventListener(e, fn, {signal:abort.signal});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1025px) and (pointer:fine) and (hover:hover)');
  const stage = $('#stage'), people = $('.people'), sceneTrack = $('.scene-track'), personaTrack = $('.persona-track');
  let feature, persona, split, context, morph, observer;
  let updating=false, destroyed=false;
  const mark = (on) => { root.classList.toggle('library-motion',on);root.classList.toggle('enhanced',!on);stage.classList.toggle('swiper',on);people.classList.toggle('swiper',on);sceneTrack.classList.toggle('swiper-wrapper',on);personaTrack.classList.toggle('swiper-wrapper',on);$$('.scene,.person').forEach(x=>x.classList.toggle('swiper-slide',on)); };
  function destroy(){if(destroyed)return;destroyed=true;abort.abort();observer?.disconnect();feature?.destroy(true,true);persona?.destroy(true,true);context?.revert();split?.revert();mark(false);native.setAdapter(null);}
  try {
    mark(true);
    feature = new Swiper(stage,{modules:[A11y,EffectCreative,Parallax],initialSlide:native.active,effect:'creative',speed:650,autoHeight:true,allowTouchMove:false,simulateTouch:false,grabCursor:false,watchSlidesProgress:true,creativeEffect:{prev:{translate:['-26%',0,-300],rotate:[0,15,-4],scale:.87,opacity:.2},next:{translate:['100%',0,-90],rotate:[0,-9,3],scale:.96,opacity:.8}},on:{slideChange(s){if(!updating)native.sync(s.activeIndex);}}});
    persona = new Swiper(people,{modules:[A11y,EffectCoverflow,Parallax],initialSlide:native.personaIndex,effect:'coverflow',centeredSlides:true,slidesPerView:1.15,spaceBetween:14,grabCursor:true,speed:550,coverflowEffect:{rotate:0,stretch:0,depth:170,modifier:1.2,scale:.87,slideShadows:false},breakpoints:{761:{slidesPerView:2.35,spaceBetween:24}},on:{slideChange(s){native.syncPersona(s.activeIndex);}}});
    native.setAdapter({go(i){updating=true;feature.slideTo(i,650);updating=false;},persona(i){persona.slideTo(i);}});
    // Use native browser scrolling on all devices; ScrollTrigger observes it directly.
    context = gsap.context(()=>{
      gsap.timeline({defaults:{ease:'power3.out'}}).fromTo('.hero-title .hline',{y:30,opacity:.3},{y:0,opacity:1,duration:.85,stagger:.12}).fromTo('.hero-art img',{scale:.93,opacity:.5},{scale:1,opacity:1,duration:1.05},.12);
      split=SplitText.create($('.hero-title .eyebrow'),{type:'chars',charsClass:'motion-char'});gsap.fromTo(split.chars,{y:10,opacity:.35},{y:0,opacity:1,stagger:.013,duration:.4});
      [['.question','.problem-poster'],['.path-step','.path-map'],['.orbit-node','.orbit-board']].forEach(([items,trigger])=>gsap.fromTo(items,{y:20,opacity:.5},{y:0,opacity:1,stagger:.08,duration:.6,scrollTrigger:{trigger:$(trigger),start:'top 80%',once:true}}));
      if(desktop.matches){gsap.to('.hero-art img',{y:-55,ease:'none',scrollTrigger:{trigger:$('.hero'),start:'top top',end:'bottom top',scrub:1}});gsap.to('.ribbon img',{y:-45,rotation:12,ease:'none',scrollTrigger:{trigger:$('.manifesto'),start:'top bottom',end:'bottom top',scrub:1}});const source=$('.morph-path'),target=$('.morph-target');if(source&&target){morph=gsap.to(source,{morphSVG:target,repeat:-1,yoyo:true,duration:3.4,ease:'sine.inOut',paused:true});if('IntersectionObserver'in window){observer=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?morph.resume():morph.pause()));observer.observe($('.hero'));}else morph.play();}}
      const tabs=$('.demo-tab');if(tabs.length){const indicator=document.createElement('i');indicator.className='demo-flip-indicator';indicator.style.cssText='display:block;height:3px;background:linear-gradient(90deg,#0263f4,#00f9f0);border-radius:4px;margin-top:8px';(tabs.find(t=>t.getAttribute('aria-selected')==='true')||tabs[0]).append(indicator);tabs.forEach(t=>listen(t,'click',()=>{const state=Flip.getState(indicator);t.append(indicator);Flip.from(state,{duration:.4,ease:'power2.inOut',absolute:true});}));abort.signal.addEventListener('abort',()=>indicator.remove(),{once:true});}
    },root);
    listen(reduced,'change',()=>{if(reduced.matches)destroy();});
    ScrollTrigger.refresh();
    return destroy;
  }catch(error){destroy();console.warn('JobSeek motion enhancement unavailable',error);return ()=>{};}
}
