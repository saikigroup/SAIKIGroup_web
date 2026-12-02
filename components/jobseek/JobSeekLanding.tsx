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
import { CareerWorkflow } from './sections/CareerWorkflow';
import { PersonaShowcase } from './sections/PersonaShowcase';
import { Technology } from './sections/Technology';
import { Access } from './sections/Access';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import './styles/reference.css';
import './styles/ticker.css';
import './styles/refinements.css';
import './styles/logo.css';
import './styles/integration.css';
import './styles/subpages.css';
import './styles/route-motion.css';

export function JobSeekLanding({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const subscriptionEnabled = process.env.JOBSEEK_WEB_ENABLED === '1';
  return (
    <div className="jobseek js-route-enter" id="jobseek-landing" lang={locale}>
      <div className="nav" data-jobseek-header="true" aria-label="JobSeek Studio">
        <a href="#top" className="official-brand" aria-label="JobSeek Studio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/jobseek/brand/wordmark-dark.svg" alt="JobSeek Studio" width={200} height={50} />
        </a>
        <nav aria-label={id ? 'Navigasi produk' : 'Product navigation'}>
          <a href="#discovery">{id ? 'Fitur' : 'Features'}</a>
          <Link href={`/${locale}/jobseek-studio/demo`}>{id ? 'Simulasi' : 'Explore demo'}</Link>
          {subscriptionEnabled && <Link href={`/${locale}/jobseek-studio/pricing`}>{id ? 'Paket' : 'Pricing'}</Link>}
        </nav>
        <div className="navright">
          <LanguageSwitch locale={locale} className="nav-language" />
          <Link className="navcta" href={jobseekContactHref(locale, 'navigation')}>{id ? 'Hubungi kami' : 'Contact us'}</Link>
        </div>
      </div>
      <Hero locale={locale} />
      {subscriptionEnabled && <div className="jp-preview-entry"><Link href={`/${locale}/jobseek-studio/pricing`} className="button">{id ? 'Lihat paket langganan' : 'Explore subscription plans'}</Link></div>}
      <Ticker locale={locale} />
      <Challenge locale={locale} />
      <Manifesto locale={locale} />
      <FeatureAtlas locale={locale} />
      <FeatureShowcase locale={locale} />
      <section className="pad js-page-entry" id="walkthrough"><div><span className="chapter">{id?'SIMULASI INTERAKTIF':'INTERACTIVE DEMO'}</span><h2>{id?'Coba JobSeek Studio langsung.':'Try JobSeek Studio for yourself.'}</h2><p>{id?'Analisis CV dan lowongan, latihan interview, serta susun jawaban dalam Practice Lab.':'Explore CV and vacancy analysis, interview practice and answer refinement in the Practice Lab.'}</p><Link className="button" href={`/${locale}/jobseek-studio/demo`}>{id?'Buka Practice Lab':'Open Practice Lab'} ↗</Link></div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/jobseek/illustrations/mock-interview.webp" alt="" loading="lazy" width={850} height={600}/></section>
      <CareerWorkflow locale={locale} />
      <PersonaShowcase locale={locale} />
      <Technology locale={locale} />
      {subscriptionEnabled && <section className="pad js-page-entry" id="pricing"><div><span className="chapter">{id?'PAKET LISENSI':'LICENSE PLANS'}</span><h2>{id?'Pilih kapasitas yang sesuai.':'Choose the capacity you need.'}</h2><p>{id?'Bandingkan lima paket, lihat semua kuota AI dan hitung perkiraan kebutuhanmu.':'Compare five plans, inspect every AI quota and estimate your needs.'}</p><Link className="button" href={`/${locale}/jobseek-studio/pricing`}>{id?'Bandingkan paket':'Compare plans'} ↗</Link></div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/jobseek/illustrations/career-growth.webp" alt="" loading="lazy" width={850} height={600}/></section>}
      <Access locale={locale} />
      <FAQ locale={locale} />
      <FinalCTA locale={locale} />
      <MotionController locale={locale} />
    </div>
  );
}
