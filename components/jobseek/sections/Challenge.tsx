/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

export function Challenge({locale}: { locale: Locale }) {
  return (
<section className={"challenge pad"} id={"challenge"}>
<svg aria-hidden={"true"} className={"artmark challenge-hatch"} focusable={"false"} viewBox={"0 0 850 700"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.3"}>
<path d={"M-150 700 L350 0"} opacity={"0.55"}>
</path>
<path d={"M-119 700 L381 0"} opacity={"0.15"}>
</path>
<path d={"M-88 700 L412 0"} opacity={"0.15"}>
</path>
<path d={"M-57 700 L443 0"} opacity={"0.15"}>
</path>
<path d={"M-26 700 L474 0"} opacity={"0.55"}>
</path>
<path d={"M5 700 L505 0"} opacity={"0.15"}>
</path>
<path d={"M36 700 L536 0"} opacity={"0.15"}>
</path>
<path d={"M67 700 L567 0"} opacity={"0.15"}>
</path>
<path d={"M98 700 L598 0"} opacity={"0.55"}>
</path>
<path d={"M129 700 L629 0"} opacity={"0.15"}>
</path>
<path d={"M160 700 L660 0"} opacity={"0.15"}>
</path>
<path d={"M191 700 L691 0"} opacity={"0.15"}>
</path>
<path d={"M222 700 L722 0"} opacity={"0.55"}>
</path>
<path d={"M253 700 L753 0"} opacity={"0.15"}>
</path>
<path d={"M284 700 L784 0"} opacity={"0.15"}>
</path>
<path d={"M315 700 L815 0"} opacity={"0.15"}>
</path>
<path d={"M346 700 L846 0"} opacity={"0.55"}>
</path>
<path d={"M377 700 L877 0"} opacity={"0.15"}>
</path>
<path d={"M408 700 L908 0"} opacity={"0.15"}>
</path>
<path d={"M439 700 L939 0"} opacity={"0.15"}>
</path>
<path d={"M50 350H800M425 35V665"} strokeDasharray={"2 10"}>
</path>
<circle cx={"425"} cy={"350"} r={"230"} strokeDasharray={"40 12 2 12"} strokeWidth={"2"}>
</circle>
<circle cx={"425"} cy={"350"} opacity={".3"} r={"190"}>
</circle>
</g>
</svg>
<div className={"chapter"}>
<span>{"01"}</span>
<span className={""}>{copy.t008[locale]}</span>
<i>
</i>
</div>
<div className={"problem-poster"}>
<h2>
<span className={""}>{copy.t009[locale]}</span>
<span className={"blue"}>{copy.t010[locale]}</span>
<span className={"outline"}>{copy.t011[locale]}</span>
</h2>
<div className={"problem-art"} data-parallax={".10"}>
<img alt={copy.t012[locale]} className={""} decoding={"async"} height={"662"} loading={"lazy"} src={"/images/jobseek/illustrations/challenges.webp"} width={"850"} fetchPriority={"low"} />
</div>
<div className={"question q1"}>
<b>{"01"}</b>
<span className={""}>{copy.t013[locale]}</span>
</div>
<div className={"question q2"}>
<b>{"02"}</b>
<span className={""}>{copy.t014[locale]}</span>
</div>
<div className={"question q3"}>
<b>{"03"}</b>
<span className={""}>{copy.t015[locale]}</span>
</div>
<div className={"question q4"}>
<b>{"04"}</b>
<span className={""}>{copy.t016[locale]}</span>
</div>
<div aria-hidden={"true"} className={"problem-grid"}>
</div>
</div>
</section>
  );
}
