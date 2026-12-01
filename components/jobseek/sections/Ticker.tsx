import type { Locale } from '@/lib/i18n';

const features = [
  ['CV Intelligence', 'cv-intelligence', 'Analisis CV', 'CV analysis'],
  ['Vacancy Intelligence', 'vacancy-intelligence', 'Analisis lowongan', 'Vacancy analysis'],
  ['Career Knowledge', 'career-knowledge', 'Pengetahuan karier', 'Career knowledge'],
  ['Interview Preparation', 'interview-preparation', 'Persiapan interview', 'Interview preparation'],
  ['AI Mock Interview', 'mock-interview', 'Simulasi interview', 'Interview practice'],
  ['Answer Refinement', 'answer-refinement', 'Penyempurnaan jawaban', 'Answer improvement'],
] as const;

export function Ticker({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  return (
    <section className="feature-reel" data-feature-reel="true" aria-label={id ? 'Carousel fitur JobSeek Studio' : 'JobSeek Studio feature carousel'}>
      <button type="button" className="reel-back" aria-label={id ? 'Fitur sebelumnya' : 'Previous feature'} hidden>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 6-6 6 6 6"/></svg>
      </button>
      <div className="reel-viewport">
        <div className="reel-deck">
          {features.map(([name, image, indo, english], index) => (
            <article className="reel-card" data-reel-card={index} key={name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/jobseek/illustrations/${image}.webp`} alt="" width={64} height={64} loading="lazy" decoding="async" />
              <div className="reel-copy"><span className="reel-label">{name}</span><span className="reel-detail">{id ? indo : english}</span></div>
              <span className="reel-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </div>
      <div className="reel-controls" hidden>
        <button type="button" className="reel-forward" aria-label={id ? 'Fitur berikutnya' : 'Next feature'}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6 6 6-6 6"/></svg></button>
        <button type="button" className="reel-pause" aria-label={id ? 'Jeda carousel' : 'Pause carousel'}><svg className="pause-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5h3v14H8zm5 0h3v14h-3z"/></svg><svg className="play-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="m9 5 11 7-11 7z"/></svg></button>
      </div>
    </section>
  );
}
