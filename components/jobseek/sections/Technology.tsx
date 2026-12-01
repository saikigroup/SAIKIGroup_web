/* eslint-disable @next/next/no-img-element */
import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

export function Technology({locale}: { locale: Locale }) {
  return (
<section className={"technology pad"} id={"technology"}>
<div className={"chapter"}>
<span>{"07"}</span>
<span className={""}>{copy.t142[locale]}</span>
<i>
</i>
</div>
<div className={"tech-poster"}>
<div>
<h2>
<span className={""}>{copy.t143[locale]}</span>
<br />
<span className={"blue"}>{copy.t144[locale]}</span>
</h2>
<div className={"tech-grid"}>
<article className={"tech-card"}>
<h3>{copy.t145[locale]}</h3>
<p>{copy.t146[locale]}</p>
</article>
<article className={"tech-card"}>
<h3>{copy.t147[locale]}</h3>
<p>{copy.t148[locale]}</p>
</article>
<article className={"tech-card"}>
<h3>{copy.t149[locale]}</h3>
<p>{copy.t150[locale]}</p>
</article>
<article className={"tech-card"}>
<h3>{copy.t151[locale]}</h3>
<p>{copy.t152[locale]}</p>
</article>
</div>
</div>
<div className={"tech-art"} data-parallax={".10"}>
<img alt={copy.t153[locale]} className={""} decoding={"async"} height={"763"} loading={"lazy"} src={"/images/jobseek/illustrations/career-intelligence.webp"} width={"850"} fetchPriority={"low"} />
</div>
</div>
</section>
  );
}
