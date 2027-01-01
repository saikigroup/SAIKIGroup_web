import { diafragma, HURUF, LAMBANG, LAMBANG_KOTAK } from './bentuk';

/**
 * Gambar yang disusun dari lima potong, dalam kotak 1000 x 1000. Potongan kelima memakai warna aksen dan digambar paling atas.
 * Dipakai di layar pertama tiap halaman, dan sebagai bentuk singgah sebelum potongannya menjadi isi bagian.
 */
type Titik = [number, number];
const jalur = (p: number[][]) => 'M' + p.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L') + 'Z';
const kotak = (x: number, y: number, w: number, h: number) => jalur([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const bulat = (x: number, y: number, a: number, b = a, putar = 0) => { const c = Math.cos(putar), s = Math.sin(putar); return jalur(Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * Math.PI * 2, u = a * Math.cos(t), v = b * Math.sin(t); return [x + u * c - v * s, y + u * s + v * c]; })); };
const batang = ([a, b]: Titik, [c, d]: Titik, t: number) => { const n = Math.hypot(c - a, d - b), x = (-(d - b) / n) * (t / 2), y = ((c - a) / n) * (t / 2); return jalur([[a + x, b + y], [c + x, d + y], [c - x, d - y], [a - x, b - y]]); };
const miring = (p: number[][]) => jalur(p.map(([x, y]) => [500 + (x - y) * 0.707, 500 - (x + y) * 0.707]));
const busur = (r: number, x: number, y: number) => Array.from({ length: 25 }, (_, i) => { const t = Math.PI + (i / 24) * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });

export const SIMBOL = {
  truk: [kotak(0, 200, 600, 450), jalur([[630, 350], [850, 350], [1000, 510], [1000, 650], [630, 650]]), bulat(210, 740, 108), bulat(800, 740, 108), jalur([[700, 405], [826, 405], [920, 510], [700, 510]])],
  suara: [380, 720, 1000, 600, 300].map((h, i) => kotak(i * 210, 500 - h / 2, 160, h)),
  diafragma: diafragma(0.62),
  tertutup: diafragma(0.02),
  pensil: [miring([[-330, -130], [260, -130], [260, -6], [-330, -6]]), miring([[-330, 6], [260, 6], [260, 130], [-330, 130]]), miring([[285, -130], [620, 0], [285, 130]]), miring([[-420, -130], [-355, -130], [-355, 130], [-420, 130]]), miring([[-600, -130], [-445, -130], [-445, 130], [-600, 130]])],
  kode: [batang([330, 190], [60, 515], 130), batang([60, 485], [330, 810], 130), batang([670, 190], [940, 515], 130), batang([940, 485], [670, 810], 130), batang([595, 90], [405, 910], 130)],
  mekar: [0, 1, 2, 3, 4].map((i) => { const a = (i * 72 - 90) * (Math.PI / 180); return bulat(500 + 262 * Math.cos(a), 500 + 262 * Math.sin(a), 236, 138, a); }),
  tangga: [0, 1, 2, 3, 4].map((i) => kotak(i * 202, 800 - i * 200, 190, 200 + i * 200)),
  gembok: [jalur([...busur(290, 500, 300), [790, 445], [660, 445], ...busur(160, 500, 300).reverse(), [340, 445], [210, 445]]), kotak(110, 470, 250, 530), kotak(370, 470, 260, 530), kotak(640, 470, 250, 530), jalur([...busur(66, 500, 680), [540, 745], [552, 870], [448, 870], [460, 745]])],
  buku: [jalur([[0, 170], [485, 300], [485, 830], [0, 700]]), jalur([[1000, 170], [515, 300], [515, 830], [1000, 700]]), jalur([[0, 735], [485, 865], [485, 930], [0, 800]]), jalur([[1000, 735], [515, 865], [515, 930], [1000, 800]]), jalur([[690, 253], [810, 221], [810, 640], [750, 580], [690, 672]])],
  amplop: [jalur([[0, 205], [425, 510], [0, 820]]), jalur([[1000, 205], [575, 510], [1000, 820]]), jalur([[30, 850], [455, 540], [492, 566], [492, 850]]), jalur([[970, 850], [545, 540], [508, 566], [508, 850]]), jalur([[20, 165], [980, 165], [500, 512]])],
  teks: [1000, 820, 940, 700, 460].map((w, i) => kotak(0, 20 + i * 205, w, 140)),
  lambang: LAMBANG,
  huruf: HURUF,
} satisfies Record<string, string[]>;
export type NamaSimbol = keyof typeof SIMBOL;
export const kotakSimbol = (n: string) => (n === 'lambang' ? LAMBANG_KOTAK : '0 0 1000 1000');
