import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {LanguageSwitch} from '@/components/layout/LanguageSwitch';
import {PricingPreview} from './subscriptions/PricingPreview';
import {ProductWalkthrough} from './sections/ProductWalkthrough';
import {PracticeController} from './motion/PracticeController';
import './styles/reference.css';
import './styles/refinements.css';
import './styles/logo.css';
import './styles/integration.css';
import './styles/subpages.css';
import './styles/route-motion.css';
export function JobSeekSubpage({locale,view,planCode}:{locale:Locale;view:'pricing'|'demo'|'checkout';planCode?:string}){const id=locale==='id',root=`/${locale}/jobseek-studio`,enabled=process.env.JOBSEEK_WEB_ENABLED==='1';return <div className="jobseek js-route-enter" id="jobseek-landing" lang={locale}><nav className="js-sub-nav" data-jobseek-header="true" aria-label="JobSeek Studio"><Link href={root} aria-label="JobSeek Studio">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/jobseek/brand/wordmark-dark.svg" alt="JobSeek Studio" width={200} height={50}/></Link><Link className="js-sub-link" href={root}>{id?'Produk':'Product'}</Link><Link className="js-sub-link" href={root+'/demo'} aria-current={view==='demo'?'page':undefined}>{id?'Simulasi':'Demo'}</Link>{enabled&&<Link className="js-sub-link" href={root+'/pricing'} aria-current={view==='pricing'?'page':undefined}>{id?'Paket':'Pricing'}</Link>}<LanguageSwitch locale={locale} className="nav-language"/></nav>{view==='demo'?<><ProductWalkthrough locale={locale}/><PracticeController locale={locale}/><div className="js-demo-footer">{enabled&&<Link className="button" href={root+'/pricing'}>{id?'Lihat paket':'Explore plans'}</Link>}<Link href={root}>{id?'Kembali ke produk':'Back to product'}</Link></div></>:enabled?<PricingPreview locale={locale} view={view} planCode={planCode}/>:<section className="pad"><h2>{id?'Paket belum tersedia':'Plans not available yet'}</h2><Link href={root}>{id?'Kembali ke produk':'Back to product'}</Link></section>}</div>;}
