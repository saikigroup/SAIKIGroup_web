import { Judul, Lembar } from './Dasar';

type Isi = { title: string; lastUpdated: string; intro: string; sections: { heading: string; content: string; list?: string[] }[] };
export function Legal({ t }: { t: Isi }) {
  return (
    <>
      <section className="adegan pendek" data-pose="tirai" data-tempat="kanan"><div className="isi"><Judul sebagai="h1" kelas="sedang">{t.title}</Judul><p className="kecil">{t.lastUpdated}</p></div></section>
      <Lembar><article className="artikel"><p>{t.intro}</p>{t.sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{s.content}</p>{s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}</section>)}</article></Lembar>
    </>
  );
}
