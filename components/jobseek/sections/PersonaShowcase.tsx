/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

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
<div className={"people"}>
<div className="persona-track">
<article className={"person person-0"}>
<div aria-hidden={"true"} className={"person-index"}>{"01"}</div>
<img alt={copy.t136[locale]} className={""} decoding={"async"} height={"828"} loading={"lazy"} src={"/images/jobseek/illustrations/fresh-graduate.webp"} width={"850"} fetchPriority={"low"} />
<div className={"person-info"}>
<span className={"tiny"}>{"01 / CAREER STAGE"}</span>
<h3>{"Fresh Graduate"}</h3>
<p>{copy.t137[locale]}</p>
</div>
</article>
<article className={"person person-1"}>
<div aria-hidden={"true"} className={"person-index"}>{"02"}</div>
<img alt={copy.t138[locale]} className={""} decoding={"async"} height={"775"} loading={"lazy"} src={"/images/jobseek/illustrations/experienced-professional.webp"} width={"850"} fetchPriority={"low"} />
<div className={"person-info"}>
<span className={"tiny"}>{"02 / CAREER STAGE"}</span>
<h3>{"Experienced Professional"}</h3>
<p>{copy.t139[locale]}</p>
</div>
</article>
<article className={"person person-2"}>
<div aria-hidden={"true"} className={"person-index"}>{"03"}</div>
<img alt={copy.t140[locale]} className={""} decoding={"async"} height={"782"} loading={"lazy"} src={"/images/jobseek/illustrations/career-switcher.webp"} width={"850"} fetchPriority={"low"} />
<div className={"person-info"}>
<span className={"tiny"}>{"03 / CAREER STAGE"}</span>
<h3>{"Career Switcher"}</h3>
<p>{copy.t141[locale]}</p>
</div>
</article>
</div>
</div>
<div aria-label={"Audience carousel controls"} className={"persona-controls"} hidden>
<button aria-label={"Previous persona"} className={"persona-prev"} type={"button"}>
<svg className={"ui-icon"} data-icon-name={"chevron-left"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m15 18-6-6 6-6"}>
</path>
</svg>
</button>
<div className={"persona-pagination"}>
</div>
<button aria-label={"Next persona"} className={"persona-next"} type={"button"}>
<svg className={"ui-icon"} data-icon-name={"chevron-right"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m9 18 6-6-6-6"}>
</path>
</svg>
</button>
</div>
</section>
  );
}
