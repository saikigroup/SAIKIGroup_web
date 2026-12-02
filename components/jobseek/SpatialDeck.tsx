'use client';
import { useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import './styles/spatial.css';
export function SpatialDeck({locale,label,names,children,initial=0,kind='persona'}:{locale:Locale;label:string;names:string[];children:ReactNode[];initial?:number;kind?:'persona'|'plan'}){
  const [active,setActive]=useState(Math.max(0,Math.min(initial,names.length-1)));
  const gesture=useRef<{x:number;y:number}|null>(null);const suppressClick=useRef(0);
  const go=(i:number)=>setActive(Math.max(0,Math.min(names.length-1,i)));const id=locale==='id';
  return <div className={`js-spatial js-spatial-${kind}`} data-spatial={kind} data-active={active} role="region" aria-roledescription="carousel" aria-label={label}>
    <div className="js-spatial-stage" tabIndex={0} aria-label={id?'Gunakan panah untuk memilih kartu':'Use arrow keys to choose a card'} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:names.length-1);}}} onTouchStart={e=>{gesture.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchCancel={()=>{gesture.current=null;}} onTouchEnd={e=>{const g=gesture.current;gesture.current=null;if(!g)return;const x=e.changedTouches[0].clientX-g.x,y=e.changedTouches[0].clientY-g.y;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)*1.25){suppressClick.current=Date.now()+500;go(active+(x<0?1:-1));}}}>
      {children.map((child,i)=>{const offset=i-active,abs=Math.abs(offset),side=offset===0?0:Math.sign(offset);const style={'--slot':offset,'--side':side,'--depth':abs,'--scale':Math.max(.65,1-abs*.13),zIndex:10-abs} as CSSProperties;return <div className="js-spatial-slot" data-slot={offset} key={names[i]} style={style}><div className="js-spatial-card" inert={offset!==0} aria-hidden={offset!==0?true:undefined}>{child}</div>{offset!==0&&abs<=2&&<button type="button" className="js-spatial-pick" tabIndex={-1} aria-label={(id?'Tampilkan ':'Show ')+names[i]} onClick={()=>{if(Date.now()>suppressClick.current)go(i);}}/>}</div>;})}
    </div>
    <div className="js-spatial-nav"><button type="button" aria-label={id?'Kartu sebelumnya':'Previous card'} disabled={active===0} onClick={()=>go(active-1)}><ChevronLeft aria-hidden="true"/></button><div className="js-spatial-dots" role="group" aria-label={label}>{names.map((name,i)=><button type="button" key={name} aria-label={name} aria-pressed={i===active} onClick={()=>go(i)}><span/></button>)}</div><button type="button" aria-label={id?'Kartu berikutnya':'Next card'} disabled={active===names.length-1} onClick={()=>go(active+1)}><ChevronRight aria-hidden="true"/></button></div>
    <p className="js-spatial-counter" aria-live="polite">{String(active+1).padStart(2,'0')} / {String(names.length).padStart(2,'0')} · {names[active]}</p>
  </div>;
}
