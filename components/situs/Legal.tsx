import { Adegan, Judul, Lembar } from './Dasar';

type Isi = { title: string; lastUpdated: string; intro: string; sections: { heading: string; content: string; list?: string[] }[] };
export function Legal({ t }: { t: Isi }) {
  return (
    <>
      <Adegan pose="teks"><Judul sebagai="h1">{t.title}</Judul><p className="kecil">{t.lastUpdated}</p></Adegan>
      <Lembar><article className="artikel"><p>{t.intro}</p>{t.sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{s.content}</p>{s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}</section>)}</article></Lembar>
    </>
  );
}
