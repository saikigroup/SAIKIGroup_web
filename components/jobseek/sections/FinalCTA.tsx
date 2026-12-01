/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';
import { jobseekContactHref } from '../links';

export function FinalCTA({locale}: { locale: Locale }) {
  return (
<section className={"finale"} id={"closing"}>
<svg aria-hidden={"true"} className={"artmark closing-dial"} focusable={"false"} viewBox={"0 0 1000 700"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"}>
<circle cx={"650"} cy={"350"} r={"305"} strokeDasharray={"80 15 3 15"}>
</circle>
<path d={"M937.00 350.00 L955.00 350.00"} opacity={"0.85"}>
</path>
<path d={"M947.41 368.71 L954.40 369.15"} opacity={"0.34"}>
</path>
<path d={"M945.65 387.35 L952.59 388.23"} opacity={"0.34"}>
</path>
<path d={"M942.72 405.84 L949.60 407.15"} opacity={"0.34"}>
</path>
<path d={"M938.64 424.11 L945.42 425.85"} opacity={"0.34"}>
</path>
<path d={"M933.41 442.09 L940.07 444.25"} opacity={"0.34"}>
</path>
<path d={"M916.85 455.65 L933.58 462.28"} opacity={"0.85"}>
</path>
<path d={"M919.64 476.88 L925.97 479.86"} opacity={"0.34"}>
</path>
<path d={"M911.14 493.56 L917.27 496.93"} opacity={"0.34"}>
</path>
<path d={"M901.61 509.68 L907.52 513.43"} opacity={"0.34"}>
</path>
<path d={"M891.09 525.16 L896.75 529.27"} opacity={"0.34"}>
</path>
<path d={"M879.61 539.95 L885.01 544.41"} opacity={"0.34"}>
</path>
<path d={"M859.21 546.47 L872.34 558.79"} opacity={"0.85"}>
</path>
<path d={"M854.00 567.23 L858.79 572.34"} opacity={"0.34"}>
</path>
<path d={"M839.95 579.61 L844.41 585.01"} opacity={"0.34"}>
</path>
<path d={"M825.16 591.09 L829.27 596.75"} opacity={"0.34"}>
</path>
<path d={"M809.68 601.61 L813.43 607.52"} opacity={"0.34"}>
</path>
<path d={"M793.56 611.14 L796.93 617.27"} opacity={"0.34"}>
</path>
<path d={"M772.20 609.69 L779.86 625.97"} opacity={"0.85"}>
</path>
<path d={"M759.70 627.07 L762.28 633.58"} opacity={"0.34"}>
</path>
<path d={"M742.09 633.41 L744.25 640.07"} opacity={"0.34"}>
</path>
<path d={"M724.11 638.64 L725.85 645.42"} opacity={"0.34"}>
</path>
<path d={"M705.84 642.72 L707.15 649.60"} opacity={"0.34"}>
</path>
<path d={"M687.35 645.65 L688.23 652.59"} opacity={"0.34"}>
</path>
<path d={"M668.02 636.43 L669.15 654.40"} opacity={"0.85"}>
</path>
<path d={"M650.00 648.00 L650.00 655.00"} opacity={"0.34"}>
</path>
<path d={"M631.29 647.41 L630.85 654.40"} opacity={"0.34"}>
</path>
<path d={"M612.65 645.65 L611.77 652.59"} opacity={"0.34"}>
</path>
<path d={"M594.16 642.72 L592.85 649.60"} opacity={"0.34"}>
</path>
<path d={"M575.89 638.64 L574.15 645.42"} opacity={"0.34"}>
</path>
<path d={"M561.31 622.95 L555.75 640.07"} opacity={"0.85"}>
</path>
<path d={"M540.30 627.07 L537.72 633.58"} opacity={"0.34"}>
</path>
<path d={"M523.12 619.64 L520.14 625.97"} opacity={"0.34"}>
</path>
<path d={"M506.44 611.14 L503.07 617.27"} opacity={"0.34"}>
</path>
<path d={"M490.32 601.61 L486.57 607.52"} opacity={"0.34"}>
</path>
<path d={"M474.84 591.09 L470.73 596.75"} opacity={"0.34"}>
</path>
<path d={"M467.06 571.14 L455.59 585.01"} opacity={"0.85"}>
</path>
<path d={"M446.00 567.23 L441.21 572.34"} opacity={"0.34"}>
</path>
<path d={"M432.77 554.00 L427.66 558.79"} opacity={"0.34"}>
</path>
<path d={"M420.39 539.95 L414.99 544.41"} opacity={"0.34"}>
</path>
<path d={"M408.91 525.16 L403.25 529.27"} opacity={"0.34"}>
</path>
<path d={"M398.39 509.68 L392.48 513.43"} opacity={"0.34"}>
</path>
<path d={"M398.50 488.26 L382.73 496.93"} opacity={"0.85"}>
</path>
<path d={"M380.36 476.88 L374.03 479.86"} opacity={"0.34"}>
</path>
<path d={"M372.93 459.70 L366.42 462.28"} opacity={"0.34"}>
</path>
<path d={"M366.59 442.09 L359.93 444.25"} opacity={"0.34"}>
</path>
<path d={"M361.36 424.11 L354.58 425.85"} opacity={"0.34"}>
</path>
<path d={"M357.28 405.84 L350.40 407.15"} opacity={"0.34"}>
</path>
<path d={"M365.26 385.97 L347.41 388.23"} opacity={"0.85"}>
</path>
<path d={"M352.59 368.71 L345.60 369.15"} opacity={"0.34"}>
</path>
<path d={"M352.00 350.00 L345.00 350.00"} opacity={"0.34"}>
</path>
<path d={"M352.59 331.29 L345.60 330.85"} opacity={"0.34"}>
</path>
<path d={"M354.35 312.65 L347.41 311.77"} opacity={"0.34"}>
</path>
<path d={"M357.28 294.16 L350.40 292.85"} opacity={"0.34"}>
</path>
<path d={"M372.02 278.63 L354.58 274.15"} opacity={"0.85"}>
</path>
<path d={"M366.59 257.91 L359.93 255.75"} opacity={"0.34"}>
</path>
<path d={"M372.93 240.30 L366.42 237.72"} opacity={"0.34"}>
</path>
<path d={"M380.36 223.12 L374.03 220.14"} opacity={"0.34"}>
</path>
<path d={"M388.86 206.44 L382.73 203.07"} opacity={"0.34"}>
</path>
<path d={"M398.39 190.32 L392.48 186.57"} opacity={"0.34"}>
</path>
<path d={"M417.81 181.31 L403.25 170.73"} opacity={"0.85"}>
</path>
<path d={"M420.39 160.05 L414.99 155.59"} opacity={"0.34"}>
</path>
<path d={"M432.77 146.00 L427.66 141.21"} opacity={"0.34"}>
</path>
<path d={"M446.00 132.77 L441.21 127.66"} opacity={"0.34"}>
</path>
<path d={"M460.05 120.39 L455.59 114.99"} opacity={"0.34"}>
</path>
<path d={"M474.84 108.91 L470.73 103.25"} opacity={"0.34"}>
</path>
<path d={"M496.22 107.68 L486.57 92.48"} opacity={"0.85"}>
</path>
<path d={"M506.44 88.86 L503.07 82.73"} opacity={"0.34"}>
</path>
<path d={"M523.12 80.36 L520.14 74.03"} opacity={"0.34"}>
</path>
<path d={"M540.30 72.93 L537.72 66.42"} opacity={"0.34"}>
</path>
<path d={"M557.91 66.59 L555.75 59.93"} opacity={"0.34"}>
</path>
<path d={"M575.89 61.36 L574.15 54.58"} opacity={"0.34"}>
</path>
<path d={"M596.22 68.08 L592.85 50.40"} opacity={"0.85"}>
</path>
<path d={"M612.65 54.35 L611.77 47.41"} opacity={"0.34"}>
</path>
<path d={"M631.29 52.59 L630.85 45.60"} opacity={"0.34"}>
</path>
<path d={"M650.00 52.00 L650.00 45.00"} opacity={"0.34"}>
</path>
<path d={"M668.71 52.59 L669.15 45.60"} opacity={"0.34"}>
</path>
<path d={"M687.35 54.35 L688.23 47.41"} opacity={"0.34"}>
</path>
<path d={"M703.78 68.08 L707.15 50.40"} opacity={"0.85"}>
</path>
<path d={"M724.11 61.36 L725.85 54.58"} opacity={"0.34"}>
</path>
<path d={"M742.09 66.59 L744.25 59.93"} opacity={"0.34"}>
</path>
<path d={"M759.70 72.93 L762.28 66.42"} opacity={"0.34"}>
</path>
<path d={"M776.88 80.36 L779.86 74.03"} opacity={"0.34"}>
</path>
<path d={"M793.56 88.86 L796.93 82.73"} opacity={"0.34"}>
</path>
<path d={"M803.78 107.68 L813.43 92.48"} opacity={"0.85"}>
</path>
<path d={"M825.16 108.91 L829.27 103.25"} opacity={"0.34"}>
</path>
<path d={"M839.95 120.39 L844.41 114.99"} opacity={"0.34"}>
</path>
<path d={"M854.00 132.77 L858.79 127.66"} opacity={"0.34"}>
</path>
<path d={"M867.23 146.00 L872.34 141.21"} opacity={"0.34"}>
</path>
<path d={"M879.61 160.05 L885.01 155.59"} opacity={"0.34"}>
</path>
<path d={"M882.19 181.31 L896.75 170.73"} opacity={"0.85"}>
</path>
<path d={"M901.61 190.32 L907.52 186.57"} opacity={"0.34"}>
</path>
<path d={"M911.14 206.44 L917.27 203.07"} opacity={"0.34"}>
</path>
<path d={"M919.64 223.12 L925.97 220.14"} opacity={"0.34"}>
</path>
<path d={"M927.07 240.30 L933.58 237.72"} opacity={"0.34"}>
</path>
<path d={"M933.41 257.91 L940.07 255.75"} opacity={"0.34"}>
</path>
<path d={"M927.98 278.63 L945.42 274.15"} opacity={"0.85"}>
</path>
<path d={"M942.72 294.16 L949.60 292.85"} opacity={"0.34"}>
</path>
<path d={"M945.65 312.65 L952.59 311.77"} opacity={"0.34"}>
</path>
<path d={"M947.41 331.29 L954.40 330.85"} opacity={"0.34"}>
</path>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"70"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"94"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"118"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"142"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"166"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"190"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"214"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"238"}>
</circle>
<circle cx={"650"} cy={"350"} opacity={".25"} r={"262"}>
</circle>
</g>
</svg>
<div aria-hidden={"true"} className={"finale-ghost"}>{"NEXT."}</div>
<div className={"finale-art"} data-parallax={".13"}>
<img alt={copy.t175[locale]} className={""} decoding={"async"} height={"1254"} loading={"lazy"} src={"/images/jobseek/illustrations/career-growth.webp"} width={"1254"} fetchPriority={"low"} />
</div>
<div className={"finale-content"}>
<span className={"tiny"}>{"10 / YOUR NEXT CHAPTER"}</span>
<h2>
<span className={""}>{copy.t176[locale]}</span>
<br />
<span className={""}>{copy.t177[locale]}</span>
</h2>
<p className={""}>{copy.t178[locale]}</p>
<a className={"button"} href={jobseekContactHref(locale, "final")}>
<span className={""}>{copy.t005[locale]}</span> <span aria-hidden={"true"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"arrow-up-right"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M7 17 17 7M7 7h10v10"}>
</path>
</svg>
</span>
</a>
</div>
</section>
  );
}
