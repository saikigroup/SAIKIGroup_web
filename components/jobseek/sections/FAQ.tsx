import type { Locale } from '@/lib/i18n';
import { copy } from '../copy';

export function FAQ({locale}: { locale: Locale }) {
  return (
<section className={"faq pad"} id={"faq"}>
<div className={"chapter"}>
<span>{"09"}</span>
<span className={""}>{copy.t158[locale]}</span>
<i>
</i>
</div>
<div className={"faq-layout"}>
<h2>{"FAQ"}<span className={"blue"}>{"."}</span>
</h2>
<div className={"faq-list"}>
<details>
<summary>
<span>{copy.t159[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t160[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t161[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t162[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t163[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t164[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t165[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t166[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t167[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t168[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t169[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t170[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t171[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t172[locale]}</p>
</details>
<details>
<summary>
<span>{copy.t173[locale]}</span>
<svg aria-hidden={"true"} className={"ui-icon faq-icon"} data-icon-name={"arrow-down"} fill={"none"} focusable={"false"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.75"} viewBox={"0 0 24 24"}>
<path d={"M12 5v14M5 12h14"}>
</path>
</svg>
</summary>
<p>{copy.t174[locale]}</p>
</details>
</div>
</div>
</section>
  );
}
