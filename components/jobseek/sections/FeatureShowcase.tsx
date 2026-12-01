/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

export function FeatureShowcase({locale}: { locale: Locale }) {
  return (
<section aria-label={locale === "id" ? "Eksplorasi fitur produk" : "Product features"} className={"journey"} id={"discovery"} data-feature-navigation="manual">
<div className={"journey-sticky"}>
<div className={"journey-top"}>
<div className={"chapter"}>
<span>{"03"}</span>
<span className={""}>{copy.t031[locale]}</span>
<i>
</i>
</div>
<span className={"tiny"}>{"FEATURE FILM / 06"}</span>
<div aria-hidden={"true"} className={"reel-counter"}>
<svg viewBox={"0 0 48 48"}>
<circle cx={"24"} cy={"24"} fill={"none"} opacity={".18"} r={"20"} stroke={"currentColor"} strokeWidth={"2"}>
</circle>
<circle className={"reel-progress"} cx={"24"} cy={"24"} fill={"none"} r={"20"} stroke={"#00F9F0"} strokeDasharray={"125.66"} strokeDashoffset={"104.72"} strokeWidth={"3"} transform={"rotate(-90 24 24)"}>
</circle>
</svg>
<b id={"reel-n"}>{"01"}</b>
</div>
</div>
<div className={"stage"} id={"stage"}>
<div className="scene-track">
<article className={"scene scene-0 composition-poster"} data-scene={"0"} id={"feature-3"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"}>
<circle cx={"380"} cy={"260"} r={"200"} strokeDasharray={"3 12"}>
</circle>
<circle cx={"380"} cy={"260"} r={"160"}>
</circle>
<path d={"M562.00 260.00 L580.00 260.00"} opacity={"0.85"}>
</path>
<path d={"M572.41 275.14 L579.38 275.69"} opacity={"0.34"}>
</path>
<path d={"M570.62 290.19 L577.54 291.29"} opacity={"0.34"}>
</path>
<path d={"M567.67 305.05 L574.47 306.69"} opacity={"0.34"}>
</path>
<path d={"M563.55 319.64 L570.21 321.80"} opacity={"0.34"}>
</path>
<path d={"M558.31 333.86 L564.78 336.54"} opacity={"0.34"}>
</path>
<path d={"M542.16 342.63 L558.20 350.80"} opacity={"0.85"}>
</path>
<path d={"M544.56 360.84 L550.53 364.50"} opacity={"0.34"}>
</path>
<path d={"M536.14 373.44 L541.80 377.56"} opacity={"0.34"}>
</path>
<path d={"M526.76 385.34 L532.08 389.89"} opacity={"0.34"}>
</path>
<path d={"M516.47 396.47 L521.42 401.42"} opacity={"0.34"}>
</path>
<path d={"M505.34 406.76 L509.89 412.08"} opacity={"0.34"}>
</path>
<path d={"M486.98 407.24 L497.56 421.80"} opacity={"0.85"}>
</path>
<path d={"M480.84 424.56 L484.50 430.53"} opacity={"0.34"}>
</path>
<path d={"M467.62 431.96 L470.80 438.20"} opacity={"0.34"}>
</path>
<path d={"M453.86 438.31 L456.54 444.78"} opacity={"0.34"}>
</path>
<path d={"M439.64 443.55 L441.80 450.21"} opacity={"0.34"}>
</path>
<path d={"M425.05 447.67 L426.69 454.47"} opacity={"0.34"}>
</path>
<path d={"M408.47 439.76 L411.29 457.54"} opacity={"0.85"}>
</path>
<path d={"M395.14 452.41 L395.69 459.38"} opacity={"0.34"}>
</path>
<path d={"M380.00 453.00 L380.00 460.00"} opacity={"0.34"}>
</path>
<path d={"M364.86 452.41 L364.31 459.38"} opacity={"0.34"}>
</path>
<path d={"M349.81 450.62 L348.71 457.54"} opacity={"0.34"}>
</path>
<path d={"M334.95 447.67 L333.31 454.47"} opacity={"0.34"}>
</path>
<path d={"M323.76 433.09 L318.20 450.21"} opacity={"0.85"}>
</path>
<path d={"M306.14 438.31 L303.46 444.78"} opacity={"0.34"}>
</path>
<path d={"M292.38 431.96 L289.20 438.20"} opacity={"0.34"}>
</path>
<path d={"M279.16 424.56 L275.50 430.53"} opacity={"0.34"}>
</path>
<path d={"M266.56 416.14 L262.44 421.80"} opacity={"0.34"}>
</path>
<path d={"M254.66 406.76 L250.11 412.08"} opacity={"0.34"}>
</path>
<path d={"M251.31 388.69 L238.58 401.42"} opacity={"0.85"}>
</path>
<path d={"M233.24 385.34 L227.92 389.89"} opacity={"0.34"}>
</path>
<path d={"M223.86 373.44 L218.20 377.56"} opacity={"0.34"}>
</path>
<path d={"M215.44 360.84 L209.47 364.50"} opacity={"0.34"}>
</path>
<path d={"M208.04 347.62 L201.80 350.80"} opacity={"0.34"}>
</path>
<path d={"M201.69 333.86 L195.22 336.54"} opacity={"0.34"}>
</path>
<path d={"M206.91 316.24 L189.79 321.80"} opacity={"0.85"}>
</path>
<path d={"M192.33 305.05 L185.53 306.69"} opacity={"0.34"}>
</path>
<path d={"M189.38 290.19 L182.46 291.29"} opacity={"0.34"}>
</path>
<path d={"M187.59 275.14 L180.62 275.69"} opacity={"0.34"}>
</path>
<path d={"M187.00 260.00 L180.00 260.00"} opacity={"0.34"}>
</path>
<path d={"M187.59 244.86 L180.62 244.31"} opacity={"0.34"}>
</path>
<path d={"M200.24 231.53 L182.46 228.71"} opacity={"0.85"}>
</path>
<path d={"M192.33 214.95 L185.53 213.31"} opacity={"0.34"}>
</path>
<path d={"M196.45 200.36 L189.79 198.20"} opacity={"0.34"}>
</path>
<path d={"M201.69 186.14 L195.22 183.46"} opacity={"0.34"}>
</path>
<path d={"M208.04 172.38 L201.80 169.20"} opacity={"0.34"}>
</path>
<path d={"M215.44 159.16 L209.47 155.50"} opacity={"0.34"}>
</path>
<path d={"M232.76 153.02 L218.20 142.44"} opacity={"0.85"}>
</path>
<path d={"M233.24 134.66 L227.92 130.11"} opacity={"0.34"}>
</path>
<path d={"M243.53 123.53 L238.58 118.58"} opacity={"0.34"}>
</path>
<path d={"M254.66 113.24 L250.11 107.92"} opacity={"0.34"}>
</path>
<path d={"M266.56 103.86 L262.44 98.20"} opacity={"0.34"}>
</path>
<path d={"M279.16 95.44 L275.50 89.47"} opacity={"0.34"}>
</path>
<path d={"M297.37 97.84 L289.20 81.80"} opacity={"0.85"}>
</path>
<path d={"M306.14 81.69 L303.46 75.22"} opacity={"0.34"}>
</path>
<path d={"M320.36 76.45 L318.20 69.79"} opacity={"0.34"}>
</path>
<path d={"M334.95 72.33 L333.31 65.53"} opacity={"0.34"}>
</path>
<path d={"M349.81 69.38 L348.71 62.46"} opacity={"0.34"}>
</path>
<path d={"M364.86 67.59 L364.31 60.62"} opacity={"0.34"}>
</path>
<path d={"M380.00 78.00 L380.00 60.00"} opacity={"0.85"}>
</path>
<path d={"M395.14 67.59 L395.69 60.62"} opacity={"0.34"}>
</path>
<path d={"M410.19 69.38 L411.29 62.46"} opacity={"0.34"}>
</path>
<path d={"M425.05 72.33 L426.69 65.53"} opacity={"0.34"}>
</path>
<path d={"M439.64 76.45 L441.80 69.79"} opacity={"0.34"}>
</path>
<path d={"M453.86 81.69 L456.54 75.22"} opacity={"0.34"}>
</path>
<path d={"M462.63 97.84 L470.80 81.80"} opacity={"0.85"}>
</path>
<path d={"M480.84 95.44 L484.50 89.47"} opacity={"0.34"}>
</path>
<path d={"M493.44 103.86 L497.56 98.20"} opacity={"0.34"}>
</path>
<path d={"M505.34 113.24 L509.89 107.92"} opacity={"0.34"}>
</path>
<path d={"M516.47 123.53 L521.42 118.58"} opacity={"0.34"}>
</path>
<path d={"M526.76 134.66 L532.08 130.11"} opacity={"0.34"}>
</path>
<path d={"M527.24 153.02 L541.80 142.44"} opacity={"0.85"}>
</path>
<path d={"M544.56 159.16 L550.53 155.50"} opacity={"0.34"}>
</path>
<path d={"M551.96 172.38 L558.20 169.20"} opacity={"0.34"}>
</path>
<path d={"M558.31 186.14 L564.78 183.46"} opacity={"0.34"}>
</path>
<path d={"M563.55 200.36 L570.21 198.20"} opacity={"0.34"}>
</path>
<path d={"M567.67 214.95 L574.47 213.31"} opacity={"0.34"}>
</path>
<path d={"M559.76 231.53 L577.54 228.71"} opacity={"0.85"}>
</path>
<path d={"M572.41 244.86 L579.38 244.31"} opacity={"0.34"}>
</path>
<path d={"M380 0V520M120 260H640"} strokeDasharray={"3 7"}>
</path>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"01"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"PROFILE"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t032[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"791"} src={"/images/jobseek/illustrations/cv-intelligence.webp"} width={"850"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"file-search"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M14 2v6h6l-6-6"}>
</path>
<circle cx={"11"} cy={"14"} r={"3"}>
</circle>
<path d={"m13 16 3 3"}>
</path>
</svg>
<span>{"01 / 06"}</span>
<span>{"CV Intelligence"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t029[locale]}</h2>
<p>{copy.t033[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t034[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t035[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t036[locale]}</span>
</li>
</ul>
<small>
<span className={""}>{copy.t037[locale]}</span>
</small>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"file-search"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M14 2v6h6l-6-6"}>
</path>
<circle cx={"11"} cy={"14"} r={"3"}>
</circle>
<path d={"m13 16 3 3"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic reticle"}>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
</article>
<article className={"scene scene-1 composition-split"} data-scene={"1"} id={"feature-4"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.3"}>
<path d={"M40 70 H230 Q290 70 330 260 T650 70 H940"} opacity={"0.35"}>
</path>
<path d={"M40 135 H230 Q290 135 330 260 T650 135 H940"} opacity={"0.43999999999999995"}>
</path>
<path d={"M40 200 H230 Q290 200 330 260 T650 200 H940"} opacity={"0.53"}>
</path>
<path d={"M40 265 H230 Q290 265 330 260 T650 265 H940"} opacity={"0.62"}>
</path>
<path d={"M40 330 H230 Q290 330 330 260 T650 330 H940"} opacity={"0.71"}>
</path>
<path d={"M40 395 H230 Q290 395 330 260 T650 395 H940"} opacity={"0.7999999999999999"}>
</path>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"02"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"MATCH"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t038[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"785"} src={"/images/jobseek/illustrations/vacancy-intelligence.webp"} width={"850"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"briefcase-business"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"7"}>
</rect>
<path d={"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2"}>
</path>
</svg>
<span>{"02 / 06"}</span>
<span>{"Vacancy Intelligence"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t039[locale]}</h2>
<p>{copy.t040[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t041[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t042[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t043[locale]}</span>
</li>
</ul>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"briefcase-business"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"7"}>
</rect>
<path d={"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic match-line"}>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
</article>
<article className={"scene scene-2 composition-archive"} data-scene={"2"} id={"feature-5"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"}>
<rect height={"280"} opacity={"0.24"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"180"} y={"40"}>
</rect>
<rect height={"280"} opacity={"0.33999999999999997"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"214"} y={"70"}>
</rect>
<rect height={"280"} opacity={"0.44"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"248"} y={"100"}>
</rect>
<rect height={"280"} opacity={"0.54"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"282"} y={"130"}>
</rect>
<rect height={"280"} opacity={"0.64"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"316"} y={"160"}>
</rect>
<rect height={"280"} opacity={"0.74"} rx={"18"} transform={"rotate(-12 480 260)"} width={"420"} x={"350"} y={"190"}>
</rect>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"03"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"ARCHIVE"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t044[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"709"} src={"/images/jobseek/illustrations/career-knowledge.webp"} width={"850"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"library-big"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"16"} rx={"1"} width={"5"} x={"3"} y={"4"}>
</rect>
<rect height={"16"} rx={"1"} width={"5"} x={"8"} y={"4"}>
</rect>
<path d={"m14 5 5-1 3 15-5 1zM5 8h1m4 8h1"}>
</path>
</svg>
<span>{"03 / 06"}</span>
<span>{"Career Knowledge Center"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t045[locale]}</h2>
<p>{copy.t046[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t047[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t048[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t049[locale]}</span>
</li>
</ul>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"library-big"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"16"} rx={"1"} width={"5"} x={"3"} y={"4"}>
</rect>
<rect height={"16"} rx={"1"} width={"5"} x={"8"} y={"4"}>
</rect>
<path d={"m14 5 5-1 3 15-5 1zM5 8h1m4 8h1"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic archive-stack"}>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
</article>
<article className={"scene scene-3 composition-dialogue"} data-scene={"3"} id={"feature-6"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"}>
<path d={"M90 30 h210 q20 0 20 20 v80 q0 20 -20 20 h-130 l-26 24 v-24 h-54 q-20 0 -20 -20 v-80 q0 -20 20 -20z"} opacity={"0.22"}>
</path>
<path d={"M185 85 h210 q20 0 20 20 v80 q0 20 -20 20 h-130 l-26 24 v-24 h-54 q-20 0 -20 -20 v-80 q0 -20 20 -20z"} opacity={"0.33999999999999997"}>
</path>
<path d={"M280 140 h210 q20 0 20 20 v80 q0 20 -20 20 h-130 l-26 24 v-24 h-54 q-20 0 -20 -20 v-80 q0 -20 20 -20z"} opacity={"0.45999999999999996"}>
</path>
<path d={"M375 195 h210 q20 0 20 20 v80 q0 20 -20 20 h-130 l-26 24 v-24 h-54 q-20 0 -20 -20 v-80 q0 -20 20 -20z"} opacity={"0.58"}>
</path>
<path d={"M470 250 h210 q20 0 20 20 v80 q0 20 -20 20 h-130 l-26 24 v-24 h-54 q-20 0 -20 -20 v-80 q0 -20 20 -20z"} opacity={"0.7"}>
</path>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"04"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"QUESTIONS"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t050[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"850"} src={"/images/jobseek/illustrations/interview-preparation.webp"} width={"819"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"messages-square"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H10l-4 3v-4a7.5 7.5 0 0 1 2-14.5h5.5A7.5 7.5 0 0 1 21 11.5Z"}>
</path>
<path d={"M9 10h7m-7 4h4"}>
</path>
</svg>
<span>{"04 / 06"}</span>
<span>{"Interview Preparation"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t051[locale]}</h2>
<p>{copy.t052[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t053[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t054[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t055[locale]}</span>
</li>
</ul>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"messages-square"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H10l-4 3v-4a7.5 7.5 0 0 1 2-14.5h5.5A7.5 7.5 0 0 1 21 11.5Z"}>
</path>
<path d={"M9 10h7m-7 4h4"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic dialogue-stack"}>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
</article>
<article className={"scene scene-4 composition-voice"} data-scene={"4"} id={"feature-7"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"}>
<path d={"M0 260.0 V260.0"} opacity={".65"}>
</path>
<path d={"M13 251.1 V268.9"} opacity={".65"}>
</path>
<path d={"M26 232.6 V287.4"} opacity={".65"}>
</path>
<path d={"M39 208.9 V311.1"} opacity={".65"}>
</path>
<path d={"M52 186.4 V333.6"} opacity={".65"}>
</path>
<path d={"M65 171.2 V348.8"} opacity={".65"}>
</path>
<path d={"M78 168.4 V351.6"} opacity={".65"}>
</path>
<path d={"M91 180.1 V339.9"} opacity={".65"}>
</path>
<path d={"M104 205.2 V314.8"} opacity={".65"}>
</path>
<path d={"M117 237.6 V282.4"} opacity={".65"}>
</path>
<path d={"M130 199.6 V320.4"} opacity={".65"}>
</path>
<path d={"M143 166.7 V353.3"} opacity={".65"}>
</path>
<path d={"M156 145.2 V374.8"} opacity={".65"}>
</path>
<path d={"M169 138.7 V381.3"} opacity={".65"}>
</path>
<path d={"M182 147.7 V372.3"} opacity={".65"}>
</path>
<path d={"M195 169.4 V350.6"} opacity={".65"}>
</path>
<path d={"M208 198.2 V321.8"} opacity={".65"}>
</path>
<path d={"M221 227.7 V292.3"} opacity={".65"}>
</path>
<path d={"M234 249.8 V270.2"} opacity={".65"}>
</path>
<path d={"M247 242.3 V277.7"} opacity={".65"}>
</path>
<path d={"M260 246.7 V273.3"} opacity={".65"}>
</path>
<path d={"M273 259.0 V261.0"} opacity={".65"}>
</path>
<path d={"M286 239.4 V280.6"} opacity={".65"}>
</path>
<path d={"M299 220.6 V299.4"} opacity={".65"}>
</path>
<path d={"M312 208.7 V311.3"} opacity={".65"}>
</path>
<path d={"M325 208.1 V311.9"} opacity={".65"}>
</path>
<path d={"M338 220.7 V299.3"} opacity={".65"}>
</path>
<path d={"M351 240.5 V279.5"} opacity={".65"}>
</path>
<path d={"M364 205.7 V314.3"} opacity={".65"}>
</path>
<path d={"M377 171.2 V348.8"} opacity={".65"}>
</path>
<path d={"M390 143.9 V376.1"} opacity={".65"}>
</path>
<path d={"M403 129.4 V390.6"} opacity={".65"}>
</path>
<path d={"M416 130.8 V389.2"} opacity={".65"}>
</path>
<path d={"M429 147.7 V372.3"} opacity={".65"}>
</path>
<path d={"M442 176.7 V343.3"} opacity={".65"}>
</path>
<path d={"M455 211.7 V308.3"} opacity={".65"}>
</path>
<path d={"M468 240.1 V279.9"} opacity={".65"}>
</path>
<path d={"M481 217.7 V302.3"} opacity={".65"}>
</path>
<path d={"M494 207.3 V312.7"} opacity={".65"}>
</path>
<path d={"M507 210.0 V310.0"} opacity={".65"}>
</path>
<path d={"M520 223.4 V296.6"} opacity={".65"}>
</path>
<path d={"M533 242.8 V277.2"} opacity={".65"}>
</path>
<path d={"M546 258.1 V261.9"} opacity={".65"}>
</path>
<path d={"M559 245.2 V274.8"} opacity={".65"}>
</path>
<path d={"M572 242.8 V277.2"} opacity={".65"}>
</path>
<path d={"M585 248.0 V272.0"} opacity={".65"}>
</path>
<path d={"M598 223.0 V297.0"} opacity={".65"}>
</path>
<path d={"M611 193.2 V326.8"} opacity={".65"}>
</path>
<path d={"M624 165.1 V354.9"} opacity={".65"}>
</path>
<path d={"M637 145.2 V374.8"} opacity={".65"}>
</path>
<path d={"M650 138.7 V381.3"} opacity={".65"}>
</path>
<path d={"M663 147.8 V372.2"} opacity={".65"}>
</path>
<path d={"M676 171.6 V348.4"} opacity={".65"}>
</path>
<path d={"M689 205.8 V314.2"} opacity={".65"}>
</path>
<path d={"M702 233.3 V286.7"} opacity={".65"}>
</path>
<path d={"M715 200.1 V319.9"} opacity={".65"}>
</path>
<path d={"M728 177.1 V342.9"} opacity={".65"}>
</path>
<path d={"M741 167.9 V352.1"} opacity={".65"}>
</path>
<path d={"M754 173.0 V347.0"} opacity={".65"}>
</path>
<path d={"M767 189.8 V330.2"} opacity={".65"}>
</path>
<path d={"M780 213.0 V307.0"} opacity={".65"}>
</path>
<path d={"M793 236.2 V283.8"} opacity={".65"}>
</path>
<path d={"M806 253.3 V266.7"} opacity={".65"}>
</path>
<path d={"M819 259.3 V260.7"} opacity={".65"}>
</path>
<path d={"M832 248.5 V271.5"} opacity={".65"}>
</path>
<path d={"M845 228.8 V291.2"} opacity={".65"}>
</path>
<path d={"M858 204.9 V315.1"} opacity={".65"}>
</path>
<path d={"M871 183.1 V336.9"} opacity={".65"}>
</path>
<path d={"M884 169.8 V350.2"} opacity={".65"}>
</path>
<path d={"M897 169.3 V350.7"} opacity={".65"}>
</path>
<path d={"M910 183.4 V336.6"} opacity={".65"}>
</path>
<path d={"M923 210.4 V309.6"} opacity={".65"}>
</path>
<path d={"M936 231.2 V288.8"} opacity={".65"}>
</path>
<path d={"M949 193.5 V326.5"} opacity={".65"}>
</path>
<path d={"M962 162.2 V357.8"} opacity={".65"}>
</path>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"05"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"REHEARSE"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t056[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"823"} src={"/images/jobseek/illustrations/mock-interview.webp"} width={"850"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"audio-lines"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"}>
</path>
</svg>
<span>{"05 / 06"}</span>
<span>{"AI Mock Interview"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t057[locale]}</h2>
<p>{copy.t058[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t059[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t060[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t061[locale]}</span>
</li>
</ul>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"audio-lines"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic voice-wave"}>
<i style={{"--h": "12%", "--d": "0.0s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "22%", "--d": "0.045s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "38%", "--d": "0.09s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "70%", "--d": "0.135s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "48%", "--d": "0.18s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "94%", "--d": "0.22499999999999998s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "60%", "--d": "0.27s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "30%", "--d": "0.315s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "86%", "--d": "0.36s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "100%", "--d": "0.40499999999999997s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "55%", "--d": "0.44999999999999996s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "28%", "--d": "0.495s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "72%", "--d": "0.54s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "48%", "--d": "0.585s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "23%", "--d": "0.63s"} as import('react').CSSProperties}>
</i>
<i style={{"--h": "12%", "--d": "0.6749999999999999s"} as import('react').CSSProperties}>
</i>
</div>
</article>
<article className={"scene scene-5 composition-transform"} data-scene={"5"} id={"feature-8"}>
<svg aria-hidden={"true"} className={"artmark scene-diagram"} focusable={"false"} viewBox={"0 0 960 520"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"}>
<path d={"M20 420 C280 480 480 80 940 50"} opacity={"0.25"}>
</path>
<path d={"M20 433 C280 493 480 93 940 63"} opacity={"0.32"}>
</path>
<path d={"M20 446 C280 506 480 106 940 76"} opacity={"0.39"}>
</path>
<path d={"M20 459 C280 519 480 119 940 89"} opacity={"0.46"}>
</path>
<path d={"M20 472 C280 532 480 132 940 102"} opacity={"0.53"}>
</path>
<path d={"M20 485 C280 545 480 145 940 115"} opacity={"0.6000000000000001"}>
</path>
<path d={"M20 498 C280 558 480 158 940 128"} opacity={"0.67"}>
</path>
<path d={"M20 511 C280 571 480 171 940 141"} opacity={"0.74"}>
</path>
</g>
</svg>
<span aria-hidden={"true"} className={"scene-num"}>{"06"}</span>
<div aria-hidden={"true"} className={"scene-word"}>{"REFINE"}</div>
<div aria-hidden={"true"} className={"scene-orbits"}>
</div>
<div className={"scene-art"}>
<img alt={copy.t062[locale]} className={""} decoding={"async"} fetchPriority={"low"} height={"850"} src={"/images/jobseek/illustrations/answer-refinement.webp"} width={"831"} loading={"lazy"} />
</div>
<div className={"scene-label"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"file-pen-line"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M13 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M9 15l1-4L19 2l3 3-9 9-4 1Z"}>
</path>
</svg>
<span>{"06 / 06"}</span>
<span>{"Answer Refinement"}</span>
</div>
<div className={"scene-copy"}>
<h2>{copy.t063[locale]}</h2>
<p>{copy.t064[locale]}</p>
<ul className={"feature-list"}>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t065[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t066[locale]}</span>
</li>
<li>
<span aria-hidden={"true"} className={"tick"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"check"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m5 12 4 4L19 6"}>
</path>
</svg>
</span>
<span>{copy.t067[locale]}</span>
</li>
</ul>
</div>
<svg aria-hidden={"true"} className={"scene-stroke"} data-icon-name={"file-pen-line"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M13 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M9 15l1-4L19 2l3 3-9 9-4 1Z"}>
</path>
</svg>
<div aria-hidden={"true"} className={"scene-graphic transform-arrow"}>
<svg fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} viewBox={"0 0 360 100"}>
<path d={"M0 82C100 82 90 14 196 14H348M326 2l22 12-22 12"}>
</path>
</svg>
</div>
</article>
</div>
</div>
<div className={"film-controls"}>
<button aria-label={"Previous feature"} id={"prev"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"chevron-left"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"m12 19-7-7 7-7m-7 7h14"}>
</path>
</svg>
</button>
<div aria-label={"Select feature"} className={"filmstrip"} role={"group"}>
<button aria-controls={"feature-3"} className={"film"} data-go={"0"}>
<span>{"01"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"file-search"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M14 2v6h6l-6-6"}>
</path>
<circle cx={"11"} cy={"14"} r={"3"}>
</circle>
<path d={"m13 16 3 3"}>
</path>
</svg>
</span>
<strong>{"CV Intelligence"}</strong>
</button>
<button aria-controls={"feature-4"} className={"film"} data-go={"1"}>
<span>{"02"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"briefcase-business"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"14"} rx={"2"} width={"18"} x={"3"} y={"7"}>
</rect>
<path d={"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2"}>
</path>
</svg>
</span>
<strong>{"Vacancy Intelligence"}</strong>
</button>
<button aria-controls={"feature-5"} className={"film"} data-go={"2"}>
<span>{"03"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"library-big"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<rect height={"16"} rx={"1"} width={"5"} x={"3"} y={"4"}>
</rect>
<rect height={"16"} rx={"1"} width={"5"} x={"8"} y={"4"}>
</rect>
<path d={"m14 5 5-1 3 15-5 1zM5 8h1m4 8h1"}>
</path>
</svg>
</span>
<strong>{"Career Knowledge Center"}</strong>
</button>
<button aria-controls={"feature-6"} className={"film"} data-go={"3"}>
<span>{"04"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"messages-square"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H10l-4 3v-4a7.5 7.5 0 0 1 2-14.5h5.5A7.5 7.5 0 0 1 21 11.5Z"}>
</path>
<path d={"M9 10h7m-7 4h4"}>
</path>
</svg>
</span>
<strong>{"Interview Preparation"}</strong>
</button>
<button aria-controls={"feature-7"} className={"film"} data-go={"4"}>
<span>{"05"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"audio-lines"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"}>
</path>
</svg>
</span>
<strong>{"AI Mock Interview"}</strong>
</button>
<button aria-controls={"feature-8"} className={"film"} data-go={"5"}>
<span>{"06"}</span>
<span className={"film-symbol"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"file-pen-line"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M13 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M9 15l1-4L19 2l3 3-9 9-4 1Z"}>
</path>
</svg>
</span>
<strong>{"Answer Refinement"}</strong>
</button>
</div>
<button aria-label={"Next feature"} id={"next"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"chevron-right"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M5 12h14m-7-7 7 7-7 7"}>
</path>
</svg>
</button>
</div>
<div className={"film-progress"}>
<span id={"filmmeter"}>
</span>
</div>
</div>
</section>
  );
}
