/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';
import { SpatialDeck } from '../SpatialDeck';

export function PersonaShowcase({locale}: { locale: Locale }) {
  return (
<section className={"audience pad"} id={"audience"}>
<svg aria-hidden={"true"} className={"artmark audience-stripes"} focusable={"false"} viewBox={"0 0 1200 600"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.2"}>
<path d={"M-300 600 L100 0"} opacity={".4"}>
</path>
<path d={"M-190 600 L210 0"} opacity={".4"}>
</path>
<path d={"M-80 600 L320 0"} opacity={".4"}>
</path>
<path d={"M30 600 L430 0"} opacity={".4"}>
</path>
<path d={"M140 600 L540 0"} opacity={".4"}>
</path>
<path d={"M250 600 L650 0"} opacity={".4"}>
</path>
<path d={"M360 600 L760 0"} opacity={".4"}>
</path>
<path d={"M470 600 L870 0"} opacity={".4"}>
</path>
<path d={"M580 600 L980 0"} opacity={".4"}>
</path>
<path d={"M690 600 L1090 0"} opacity={".4"}>
</path>
<path d={"M800 600 L1200 0"} opacity={".4"}>
</path>
<path d={"M910 600 L1310 0"} opacity={".4"}>
</path>
<path d={"M1020 600 L1420 0"} opacity={".4"}>
</path>
<path d={"M1130 600 L1530 0"} opacity={".4"}>
</path>
<path d={"M1240 600 L1640 0"} opacity={".4"}>
</path>
<path d={"M0 450H1200M0 150H1200"} strokeDasharray={"4 8"}>
</path>
</g>
</svg>
<div className={"chapter"}>
<span>{"06"}</span>
<span className={""}>{copy.t133[locale]}</span>
<i>
</i>
</div>
<h2>
<span className={""}>{copy.t134[locale]}</span>
<br />
<span className={"outline"}>{copy.t135[locale]}</span>
</h2>
<SpatialDeck locale={locale} kind="persona" label={locale==='id'?'Tahap karier':'Career stages'} names={['Fresh Graduate','Experienced Professional','Career Switcher']} initial={1}>{[
{title:'Fresh Graduate',src:'fresh-graduate.webp',alt:copy.t136[locale],description:copy.t137[locale]},
{title:'Experienced Professional',src:'experienced-professional.webp',alt:copy.t138[locale],description:copy.t139[locale]},
{title:'Career Switcher',src:'career-switcher.webp',alt:copy.t140[locale],description:copy.t141[locale]}
].map((item,i)=><article className="js-persona-card" key={item.title}><img src={'/images/jobseek/illustrations/'+item.src} alt={item.alt} width={850} height={828} loading="lazy" decoding="async"/><div className="js-persona-copy"><small>{String(i+1).padStart(2,'0')} / CAREER STAGE</small><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</SpatialDeck>
</section>
  );
}
