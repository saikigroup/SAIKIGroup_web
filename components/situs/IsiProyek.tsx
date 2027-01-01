import type { AnySection } from '@/content/projects/registry';
import type { ReactNode } from 'react';

type Butir = { title: string; description: string };
const Bagian = ({ judul, children }: { judul?: string; children: ReactNode }) => <section className="bagian">{judul ? <h2>{judul}</h2> : <span />}<div>{children}</div></section>;
const Daftar = ({ butir }: { butir: Butir[] }) => <dl className="fitur">{butir.map((b) => <div key={b.title}><dt>{b.title}</dt><dd>{b.description}</dd></div>)}</dl>;

/** Isi studi kasus. Jenis bagiannya ditentukan di content/projects. */
export function IsiProyek({ bagian, tantangan, solusi }: { bagian: AnySection[]; tantangan: string; solusi: string }) {
  return bagian.map((s, i) => {
    switch (s.type) {
      case 'text': case 'highlight': return <Bagian key={i} judul={s.heading}><p className="prosa">{s.body}</p></Bagian>;
      case 'metrics': return <Bagian key={i} judul={s.heading}><dl className="angka">{s.items.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl></Bagian>;
      case 'quote': return <blockquote key={i} className="kutip"><p>{s.text}</p>{s.attribution && <footer>{s.attribution}</footer>}</blockquote>;
      case 'two-column': return <section key={i} className="dua">{[s.left, s.right].map((c) => <div key={c.heading}><h2>{c.heading}</h2><p className="prosa">{c.body}</p></div>)}</section>;
      case 'process-steps': return <Bagian key={i} judul={s.heading}><ol className="langkah">{s.steps.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.description}</p></li>)}</ol></Bagian>;
      case 'challenge-solution': return <div key={i}><Bagian judul={s.challengeHeading ?? tantangan}><Daftar butir={s.challenges} /></Bagian><Bagian judul={s.solutionHeading ?? solusi}><Daftar butir={s.solutions} /></Bagian></div>;
      case 'gallery-text': return <Bagian key={i} judul={s.heading}><p className="prosa">{s.body}</p><Daftar butir={s.items.map((x) => ({ title: x.label, description: x.description }))} /></Bagian>;
      case 'full-width-statement': return <blockquote key={i} className="kutip"><p>{s.statement}</p>{s.subtext && <footer>{s.subtext}</footer>}</blockquote>;
    }
  });
}
