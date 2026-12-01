import Link from 'next/link';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import type { Locale } from '@/lib/i18n';
import { jobseekContactHref } from './links';
import { MotionController } from './motion/MotionController';
import { Hero } from './sections/Hero';
import { Ticker } from './sections/Ticker';
import { Challenge } from './sections/Challenge';
import { Manifesto } from './sections/Manifesto';
import { FeatureAtlas } from './sections/FeatureAtlas';
import { FeatureShowcase } from './sections/FeatureShowcase';
import { ProductWalkthrough } from './sections/ProductWalkthrough';
import { CareerWorkflow } from './sections/CareerWorkflow';
import { PersonaShowcase } from './sections/PersonaShowcase';
import { Technology } from './sections/Technology';
import { Access } from './sections/Access';
import { PricingPreview } from './subscriptions/PricingPreview';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import './styles/reference.css';
import './styles/ticker.css';
import './styles/refinements.css';
import './styles/logo.css';
import './styles/integration.css';

export function JobSeekLanding({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const subscriptionEnabled = process.env.JOBSEEK_WEB_ENABLED === '1';
  return (
    <div className="jobseek" id="jobseek-landing" lang={locale}>
      <div className="nav" data-jobseek-header="true" aria-label="JobSeek Studio">
        <a href="#top" className="official-brand" aria-label="JobSeek Studio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/jobseek/brand/wordmark-dark.svg" alt="JobSeek Studio" width={200} height={50} />
        </a>
        <nav aria-label={id ? 'Navigasi produk' : 'Product navigation'}>
          <a href="#discovery">{id ? 'Fitur' : 'Features'}</a>
          <a href="#walkthrough">{id ? 'Simulasi' : 'Explore demo'}</a>
          <a href="#access">{id ? 'Akses' : 'Access'}</a>{subscriptionEnabled && <a href="#pricing">{id ? 'Paket' : 'Pricing'}</a>}
        </nav>
        <div className="navright">
          <LanguageSwitch locale={locale} className="nav-language" />
          <Link className="navcta" href={jobseekContactHref(locale, 'navigation')}>{id ? 'Hubungi kami' : 'Contact us'}</Link>
        </div>
      </div>
      <Hero locale={locale} />
      {subscriptionEnabled && <div className="jp-preview-entry"><a href="#pricing" className="button">{id ? 'Lihat paket langganan' : 'Explore subscription plans'}</a></div>}
      <Ticker locale={locale} />
      <Challenge locale={locale} />
      <Manifesto locale={locale} />
      <FeatureAtlas locale={locale} />
      <FeatureShowcase locale={locale} />
      <ProductWalkthrough locale={locale} />
      <CareerWorkflow locale={locale} />
      <PersonaShowcase locale={locale} />
      <Technology locale={locale} />
      {subscriptionEnabled && <PricingPreview locale={locale} />}
      <Access locale={locale} />
      <FAQ locale={locale} />
      <FinalCTA locale={locale} />
      <MotionController locale={locale} />
    </div>
  );
}
