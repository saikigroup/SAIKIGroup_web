/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';
import { jobseekContactHref } from '../links';

export function Hero({locale}: { locale: Locale }) {
  return (
<section className={"hero"} id={"top"}>
<div aria-hidden={"true"} className={"hero-scan"}>
</div>
<div aria-hidden={"true"} className={"hero-serial"}>
<span>{"J / S"}</span>
<i>
</i>
<small>{"CAREER SYSTEMS"}<br />{"01 / 06"}</small>
</div>
<div aria-hidden={"true"} className={"hero-sidecode"}>{"PREPARE / PRACTICE / PROGRESS"}</div>
<svg aria-hidden={"true"} className={"artmark hero-instrument"} focusable={"false"} viewBox={"0 0 1100 850"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.1"}>
<circle cx={"555"} cy={"430"} opacity={".25"} r={"355"}>
</circle>
<circle cx={"555"} cy={"430"} opacity={".22"} r={"315"}>
</circle>
<circle cx={"555"} cy={"430"} opacity={".5"} r={"272"} strokeDasharray={"2 12"}>
</circle>
<path d={"M892.00 430.00 L910.00 430.00"} opacity={"0.85"}>
</path>
<path d={"M902.52 448.21 L909.51 448.58"} opacity={"0.34"}>
</path>
<path d={"M901.09 466.38 L908.06 467.11"} opacity={"0.34"}>
</path>
<path d={"M898.72 484.44 L905.63 485.53"} opacity={"0.34"}>
</path>
<path d={"M895.40 502.35 L902.24 503.81"} opacity={"0.34"}>
</path>
<path d={"M891.14 520.07 L897.90 521.88"} opacity={"0.34"}>
</path>
<path d={"M875.51 534.14 L892.63 539.70"} opacity={"0.85"}>
</path>
<path d={"M879.89 554.71 L886.42 557.22"} opacity={"0.34"}>
</path>
<path d={"M872.91 571.54 L879.31 574.39"} opacity={"0.34"}>
</path>
<path d={"M865.07 587.99 L871.31 591.17"} opacity={"0.34"}>
</path>
<path d={"M856.38 604.00 L862.44 607.50"} opacity={"0.34"}>
</path>
<path d={"M846.86 619.53 L852.73 623.35"} opacity={"0.34"}>
</path>
<path d={"M827.64 628.08 L842.20 638.66"} opacity={"0.85"}>
</path>
<path d={"M825.45 649.00 L830.89 653.41"} opacity={"0.34"}>
</path>
<path d={"M813.61 662.86 L818.82 667.54"} opacity={"0.34"}>
</path>
<path d={"M801.07 676.07 L806.02 681.02"} opacity={"0.34"}>
</path>
<path d={"M787.86 688.61 L792.54 693.82"} opacity={"0.34"}>
</path>
<path d={"M774.00 700.45 L778.41 705.89"} opacity={"0.34"}>
</path>
<path d={"M753.08 702.64 L763.66 717.20"} opacity={"0.85"}>
</path>
<path d={"M744.53 721.86 L748.35 727.73"} opacity={"0.34"}>
</path>
<path d={"M729.00 731.38 L732.50 737.44"} opacity={"0.34"}>
</path>
<path d={"M712.99 740.07 L716.17 746.31"} opacity={"0.34"}>
</path>
<path d={"M696.54 747.91 L699.39 754.31"} opacity={"0.34"}>
</path>
<path d={"M679.71 754.89 L682.22 761.42"} opacity={"0.34"}>
</path>
<path d={"M659.14 750.51 L664.70 767.63"} opacity={"0.85"}>
</path>
<path d={"M645.07 766.14 L646.88 772.90"} opacity={"0.34"}>
</path>
<path d={"M627.35 770.40 L628.81 777.24"} opacity={"0.34"}>
</path>
<path d={"M609.44 773.72 L610.53 780.63"} opacity={"0.34"}>
</path>
<path d={"M591.38 776.09 L592.11 783.06"} opacity={"0.34"}>
</path>
<path d={"M573.21 777.52 L573.58 784.51"} opacity={"0.34"}>
</path>
<path d={"M555.00 767.00 L555.00 785.00"} opacity={"0.85"}>
</path>
<path d={"M536.79 777.52 L536.42 784.51"} opacity={"0.34"}>
</path>
<path d={"M518.62 776.09 L517.89 783.06"} opacity={"0.34"}>
</path>
<path d={"M500.56 773.72 L499.47 780.63"} opacity={"0.34"}>
</path>
<path d={"M482.65 770.40 L481.19 777.24"} opacity={"0.34"}>
</path>
<path d={"M464.93 766.14 L463.12 772.90"} opacity={"0.34"}>
</path>
<path d={"M450.86 750.51 L445.30 767.63"} opacity={"0.85"}>
</path>
<path d={"M430.29 754.89 L427.78 761.42"} opacity={"0.34"}>
</path>
<path d={"M413.46 747.91 L410.61 754.31"} opacity={"0.34"}>
</path>
<path d={"M397.01 740.07 L393.83 746.31"} opacity={"0.34"}>
</path>
<path d={"M381.00 731.38 L377.50 737.44"} opacity={"0.34"}>
</path>
<path d={"M365.47 721.86 L361.65 727.73"} opacity={"0.34"}>
</path>
<path d={"M356.92 702.64 L346.34 717.20"} opacity={"0.85"}>
</path>
<path d={"M336.00 700.45 L331.59 705.89"} opacity={"0.34"}>
</path>
<path d={"M322.14 688.61 L317.46 693.82"} opacity={"0.34"}>
</path>
<path d={"M308.93 676.07 L303.98 681.02"} opacity={"0.34"}>
</path>
<path d={"M296.39 662.86 L291.18 667.54"} opacity={"0.34"}>
</path>
<path d={"M284.55 649.00 L279.11 653.41"} opacity={"0.34"}>
</path>
<path d={"M282.36 628.08 L267.80 638.66"} opacity={"0.85"}>
</path>
<path d={"M263.14 619.53 L257.27 623.35"} opacity={"0.34"}>
</path>
<path d={"M253.62 604.00 L247.56 607.50"} opacity={"0.34"}>
</path>
<path d={"M244.93 587.99 L238.69 591.17"} opacity={"0.34"}>
</path>
<path d={"M237.09 571.54 L230.69 574.39"} opacity={"0.34"}>
</path>
<path d={"M230.11 554.71 L223.58 557.22"} opacity={"0.34"}>
</path>
<path d={"M234.49 534.14 L217.37 539.70"} opacity={"0.85"}>
</path>
<path d={"M218.86 520.07 L212.10 521.88"} opacity={"0.34"}>
</path>
<path d={"M214.60 502.35 L207.76 503.81"} opacity={"0.34"}>
</path>
<path d={"M211.28 484.44 L204.37 485.53"} opacity={"0.34"}>
</path>
<path d={"M208.91 466.38 L201.94 467.11"} opacity={"0.34"}>
</path>
<path d={"M207.48 448.21 L200.49 448.58"} opacity={"0.34"}>
</path>
<path d={"M218.00 430.00 L200.00 430.00"} opacity={"0.85"}>
</path>
<path d={"M207.48 411.79 L200.49 411.42"} opacity={"0.34"}>
</path>
<path d={"M208.91 393.62 L201.94 392.89"} opacity={"0.34"}>
</path>
<path d={"M211.28 375.56 L204.37 374.47"} opacity={"0.34"}>
</path>
<path d={"M214.60 357.65 L207.76 356.19"} opacity={"0.34"}>
</path>
<path d={"M218.86 339.93 L212.10 338.12"} opacity={"0.34"}>
</path>
<path d={"M234.49 325.86 L217.37 320.30"} opacity={"0.85"}>
</path>
<path d={"M230.11 305.29 L223.58 302.78"} opacity={"0.34"}>
</path>
<path d={"M237.09 288.46 L230.69 285.61"} opacity={"0.34"}>
</path>
<path d={"M244.93 272.01 L238.69 268.83"} opacity={"0.34"}>
</path>
<path d={"M253.62 256.00 L247.56 252.50"} opacity={"0.34"}>
</path>
<path d={"M263.14 240.47 L257.27 236.65"} opacity={"0.34"}>
</path>
<path d={"M282.36 231.92 L267.80 221.34"} opacity={"0.85"}>
</path>
<path d={"M284.55 211.00 L279.11 206.59"} opacity={"0.34"}>
</path>
<path d={"M296.39 197.14 L291.18 192.46"} opacity={"0.34"}>
</path>
<path d={"M308.93 183.93 L303.98 178.98"} opacity={"0.34"}>
</path>
<path d={"M322.14 171.39 L317.46 166.18"} opacity={"0.34"}>
</path>
<path d={"M336.00 159.55 L331.59 154.11"} opacity={"0.34"}>
</path>
<path d={"M356.92 157.36 L346.34 142.80"} opacity={"0.85"}>
</path>
<path d={"M365.47 138.14 L361.65 132.27"} opacity={"0.34"}>
</path>
<path d={"M381.00 128.62 L377.50 122.56"} opacity={"0.34"}>
</path>
<path d={"M397.01 119.93 L393.83 113.69"} opacity={"0.34"}>
</path>
<path d={"M413.46 112.09 L410.61 105.69"} opacity={"0.34"}>
</path>
<path d={"M430.29 105.11 L427.78 98.58"} opacity={"0.34"}>
</path>
<path d={"M450.86 109.49 L445.30 92.37"} opacity={"0.85"}>
</path>
<path d={"M464.93 93.86 L463.12 87.10"} opacity={"0.34"}>
</path>
<path d={"M482.65 89.60 L481.19 82.76"} opacity={"0.34"}>
</path>
<path d={"M500.56 86.28 L499.47 79.37"} opacity={"0.34"}>
</path>
<path d={"M518.62 83.91 L517.89 76.94"} opacity={"0.34"}>
</path>
<path d={"M536.79 82.48 L536.42 75.49"} opacity={"0.34"}>
</path>
<path d={"M555.00 93.00 L555.00 75.00"} opacity={"0.85"}>
</path>
<path d={"M573.21 82.48 L573.58 75.49"} opacity={"0.34"}>
</path>
<path d={"M591.38 83.91 L592.11 76.94"} opacity={"0.34"}>
</path>
<path d={"M609.44 86.28 L610.53 79.37"} opacity={"0.34"}>
</path>
<path d={"M627.35 89.60 L628.81 82.76"} opacity={"0.34"}>
</path>
<path d={"M645.07 93.86 L646.88 87.10"} opacity={"0.34"}>
</path>
<path d={"M659.14 109.49 L664.70 92.37"} opacity={"0.85"}>
</path>
<path d={"M679.71 105.11 L682.22 98.58"} opacity={"0.34"}>
</path>
<path d={"M696.54 112.09 L699.39 105.69"} opacity={"0.34"}>
</path>
<path d={"M712.99 119.93 L716.17 113.69"} opacity={"0.34"}>
</path>
<path d={"M729.00 128.62 L732.50 122.56"} opacity={"0.34"}>
</path>
<path d={"M744.53 138.14 L748.35 132.27"} opacity={"0.34"}>
</path>
<path d={"M753.08 157.36 L763.66 142.80"} opacity={"0.85"}>
</path>
<path d={"M774.00 159.55 L778.41 154.11"} opacity={"0.34"}>
</path>
<path d={"M787.86 171.39 L792.54 166.18"} opacity={"0.34"}>
</path>
<path d={"M801.07 183.93 L806.02 178.98"} opacity={"0.34"}>
</path>
<path d={"M813.61 197.14 L818.82 192.46"} opacity={"0.34"}>
</path>
<path d={"M825.45 211.00 L830.89 206.59"} opacity={"0.34"}>
</path>
<path d={"M827.64 231.92 L842.20 221.34"} opacity={"0.85"}>
</path>
<path d={"M846.86 240.47 L852.73 236.65"} opacity={"0.34"}>
</path>
<path d={"M856.38 256.00 L862.44 252.50"} opacity={"0.34"}>
</path>
<path d={"M865.07 272.01 L871.31 268.83"} opacity={"0.34"}>
</path>
<path d={"M872.91 288.46 L879.31 285.61"} opacity={"0.34"}>
</path>
<path d={"M879.89 305.29 L886.42 302.78"} opacity={"0.34"}>
</path>
<path d={"M875.51 325.86 L892.63 320.30"} opacity={"0.85"}>
</path>
<path d={"M891.14 339.93 L897.90 338.12"} opacity={"0.34"}>
</path>
<path d={"M895.40 357.65 L902.24 356.19"} opacity={"0.34"}>
</path>
<path d={"M898.72 375.56 L905.63 374.47"} opacity={"0.34"}>
</path>
<path d={"M901.09 393.62 L908.06 392.89"} opacity={"0.34"}>
</path>
<path d={"M902.52 411.79 L909.51 411.42"} opacity={"0.34"}>
</path>
<ellipse cx={"555"} cy={"430"} rx={"475"} ry={"215"} strokeDasharray={"85 22 3 22"} transform={"rotate(-29 555 430)"}>
</ellipse>
<ellipse cx={"555"} cy={"430"} opacity={".35"} rx={"475"} ry={"215"} transform={"rotate(29 555 430)"}>
</ellipse>
<path d={"M555 0V850M0 430H1100"} opacity={".3"} strokeDasharray={"2 10"}>
</path>
<path d={"M147 150h90v-65M953 710h-90v65"} strokeWidth={"2"}>
</path>
</g>
<g fill={"currentColor"}>
<circle cx={"147"} cy={"150"} r={"4"}>
</circle>
<circle cx={"953"} cy={"710"} r={"4"}>
</circle>
</g>
</svg>
<div aria-hidden={"true"} className={"hero-gridlines"}>
</div>
<div aria-hidden={"true"} className={"hero-ring"}>
</div>
<svg aria-hidden={"true"} className={"morph-ornament"} fill={"none"} viewBox={"0 0 320 320"}>
<path className={"morph-path"} d={"M160 20C237 20 300 83 300 160C300 237 237 300 160 300C83 300 20 237 20 160C20 83 83 20 160 20Z"} stroke={"currentColor"} strokeWidth={"1.2"}>
</path>
<path className={"morph-target"} d={"M160 20C183 98 222 137 300 160C222 183 183 222 160 300C137 222 98 183 20 160C98 137 137 98 160 20Z"} visibility={"hidden"}>
</path>
</svg>
<div className={"hero-meta"}>
<span>{"SAIKI / DIGITAL PRODUCTS"}</span>
<span>{"J/S • 001"}</span>
</div>
<div className={"hero-title"}>
<div className={"eyebrow"}>{"AI CAREER & INTERVIEW WORKSPACE"}</div>
<h1>
<span className={"hline"}>{copy.t001[locale]}</span>
<span className={"hline second"}>{copy.t002[locale]}</span>
</h1>
</div>
<div className={"hero-art"} data-parallax={".12"}>
<img alt={copy.t003[locale]} className={""} decoding={"async"} fetchPriority={"high"} height={"933"} src={"/images/jobseek/illustrations/hero.webp"} width={"1400"} loading={"eager"} />
<svg aria-hidden={"true"} className={"hero-screen"} viewBox={"0 0 1536 1024"}>
<g transform={"matrix(.92,-.075,-.22,1.04,570,371)"}>
<rect fill={"#F5F7FB"} height={"384"} rx={"14"} width={"580"} x={"0"} y={"0"}>
</rect>
<rect fill={"white"} height={"45"} rx={"14"} width={"580"} x={"0"} y={"0"}>
</rect>
<circle cx={"18"} cy={"22"} fill={"#9eb9d8"} r={"4"}>
</circle>
<circle cx={"31"} cy={"22"} fill={"#9eb9d8"} r={"4"}>
</circle>
<circle cx={"44"} cy={"22"} fill={"#9eb9d8"} r={"4"}>
</circle>
<text fill={"#030f60"} fontSize={"16"} fontWeight={"700"} x={"62"} y={"28"}>{"JobSeek Studio"}</text>
<rect fill={"white"} height={"309"} rx={"9"} width={"145"} x={"14"} y={"60"}>
</rect>
<rect fill={"#E5F0FF"} height={"37"} rx={"7"} width={"125"} x={"24"} y={"80"}>
</rect>
<text fill={"#0263F4"} fontSize={"14"} fontWeight={"600"} x={"37"} y={"103"}>{"Career profile"}</text>
<g fill={"#53647C"} fontSize={"13"}>
<text x={"37"} y={"144"}>{"CV analysis"}</text>
<text x={"37"} y={"179"}>{"Job analysis"}</text>
<text x={"37"} y={"214"}>{"Interview prep"}</text>
<text x={"37"} y={"249"}>{"Practice"}</text>
</g>
<text fill={"#53647C"} fontSize={"12"} letterSpacing={"2"} x={"182"} y={"88"}>{"CAREER WORKSPACE"}</text>
<text fill={"#030f60"} fontSize={"26"} fontWeight={"700"} x={"182"} y={"121"}>{"Your next opportunity"}</text>
<rect fill={"white"} height={"80"} rx={"10"} stroke={"#dce3ed"} width={"380"} x={"181"} y={"139"}>
</rect>
<text fill={"#53647C"} fontSize={"12"} x={"196"} y={"162"}>{"TARGET ROLE · EXAMPLE"}</text>
<text fill={"#030f60"} fontSize={"20"} fontWeight={"650"} x={"196"} y={"190"}>{"Marketing Associate"}</text>
<rect fill={"white"} height={"115"} rx={"10"} stroke={"#dce3ed"} width={"182"} x={"182"} y={"234"}>
</rect>
<rect fill={"white"} height={"115"} rx={"10"} stroke={"#dce3ed"} width={"183"} x={"378"} y={"234"}>
</rect>
<text fill={"#030f60"} fontSize={"15"} fontWeight={"650"} x={"195"} y={"260"}>{"CV insights"}</text>
<text fill={"#030f60"} fontSize={"15"} fontWeight={"650"} x={"392"} y={"260"}>{"Interview prep"}</text>
<rect fill={"#02AAF9"} height={"8"} rx={"4"} width={"123"} x={"196"} y={"278"}>
</rect>
<rect fill={"#e1eafa"} height={"8"} rx={"4"} width={"144"} x={"196"} y={"294"}>
</rect>
<rect fill={"#e1eafa"} height={"8"} rx={"4"} width={"111"} x={"196"} y={"310"}>
</rect>
<rect fill={"#E5F7FD"} height={"24"} rx={"5"} width={"142"} x={"392"} y={"278"}>
</rect>
<rect fill={"#c7d9f1"} height={"10"} rx={"5"} width={"112"} x={"392"} y={"309"}>
</rect>
</g>
</svg>
</div>
<div className={"hero-bottom"}>
<div className={"hero-note"}>
<span className={"tiny"}>{"01 / THE NEXT CHAPTER"}</span>
<p className={""}>{copy.t004[locale]}</p>
<a className={"button"} href={jobseekContactHref(locale, "hero")}>
<span className={""}>{copy.t005[locale]}</span> <span aria-hidden={"true"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"arrow-up-right"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M7 17 17 7M7 7h10v10"}>
</path>
</svg>
</span>
</a>
</div>
<div className={"hero-right"}>
<span className={"tiny"}>{"WINDOWS DESKTOP / ID + EN"}</span>
<p className={""}>{copy.t006[locale]}</p>
<a className={"scrollcue"} href={"#challenge"}>
<span className={""}>{copy.t007[locale]}</span> <span>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14m-7-7 7 7 7-7"}>
</path>
</svg>
</span>
</a>
</div>
</div>
<div aria-hidden={"true"} className={"hero-index"}>{"01"}</div>
<div aria-hidden={"true"} className={"hero-frame-marks"}>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
</section>
  );
}
