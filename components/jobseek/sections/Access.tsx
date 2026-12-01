import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';
import { jobseekContactHref } from '../links';

export function Access({locale}: { locale: Locale }) {
  return (
<section className={"access pad"} id={"access"}>
<div className={"chapter"}>
<span>{"08"}</span>
<span className={""}>{copy.t154[locale]}</span>
<i>
</i>
</div>
<div className={"access-banner"}>
<h2>
<span className={""}>{copy.t155[locale]}</span>
<br />
<span>{"for Windows."}</span>
</h2>
<div>
<p className={""}>{copy.t156[locale]}</p>
<a className={"button"} href={jobseekContactHref(locale, "access")}>
<span className={""}>{copy.t157[locale]}</span> <span aria-hidden={"true"}>
<svg aria-hidden={"true"} className={"ui-icon"} data-icon-name={"arrow-up-right"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M7 17 17 7M7 7h10v10"}>
</path>
</svg>
</span>
</a>
</div>
</div>
</section>
  );
}
