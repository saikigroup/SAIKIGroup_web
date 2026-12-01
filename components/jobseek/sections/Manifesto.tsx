/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

export function Manifesto({locale}: { locale: Locale }) {
  return (
<section className={"manifesto pad"} id={"features"}>
<svg aria-hidden={"true"} className={"artmark manifesto-contour"} focusable={"false"} viewBox={"0 0 800 800"} xmlns={"http://www.w3.org/2000/svg"}>
<g fill={"none"} stroke={"currentColor"} strokeWidth={"1.2"}>
<ellipse cx={"400"} cy={"400"} opacity={"0.22"} rx={"90"} ry={"60"} transform={"rotate(-30 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.265"} rx={"113"} ry={"80"} transform={"rotate(-21 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.31"} rx={"136"} ry={"100"} transform={"rotate(-12 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.355"} rx={"159"} ry={"120"} transform={"rotate(-3 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.4"} rx={"182"} ry={"140"} transform={"rotate(6 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.44499999999999995"} rx={"205"} ry={"160"} transform={"rotate(15 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.49"} rx={"228"} ry={"180"} transform={"rotate(24 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.535"} rx={"251"} ry={"200"} transform={"rotate(33 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.58"} rx={"274"} ry={"220"} transform={"rotate(42 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.625"} rx={"297"} ry={"240"} transform={"rotate(51 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.6699999999999999"} rx={"320"} ry={"260"} transform={"rotate(60 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.715"} rx={"343"} ry={"280"} transform={"rotate(69 400 400)"}>
</ellipse>
<ellipse cx={"400"} cy={"400"} opacity={"0.76"} rx={"366"} ry={"300"} transform={"rotate(78 400 400)"}>
</ellipse>
</g>
</svg>
<div className={"chapter"}>
<span>{"02"}</span>
<span className={""}>{copy.t017[locale]}</span>
<i>
</i>
</div>
<div className={"manifesto-type"}>
<h2>
<span className={""}>{copy.t018[locale]}</span>
<br />
<span className={""}>{copy.t019[locale]}</span>
<br />
<em>
<span className={""}>{copy.t020[locale]}</span>
<br />
<span className={""}>{copy.t021[locale]}</span>
</em>
</h2>
<div className={"ribbon"} data-parallax={".22"}>
<img alt={copy.t022[locale]} className={""} decoding={"async"} height={"850"} loading={"lazy"} src={"/images/jobseek/illustrations/signature-sculpture.webp"} width={"820"} fetchPriority={"low"} />
</div>
<div className={"manifesto-copy"}>
<p className={""}>{copy.t023[locale]}</p>
<a className={"textlink"} href={"#discovery"}>
<span className={""}>{copy.t024[locale]}</span> <svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14m-7-7 7 7 7-7"}>
</path>
</svg>
</a>
</div>
</div>
</section>
  );
}
