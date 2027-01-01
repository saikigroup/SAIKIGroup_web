/**
 * Susunan lima kain SAIKI. Tiap pose menaruh 40 titik kendali untuk tiap kain.
 * Titik: x, y, z, lebar, puntiran (radian). Kotak acuan: -1..1, y ke atas.
 */
export const TITIK = 40;
export const KAIN = 5;
export type Titik = [x: number, y: number, z: number, lebar: number, puntir: number];
type Alur = (t: number, k: number) => Titik;
type V2 = [number, number];
type V3 = [number, number, number];
/** Angka per titik setelah disusun: x, y, z, lebar, lalu arah sisi kain (3). */
export const ANGKA = 7;

const { PI, sin, cos, abs, min, max, pow, sqrt } = Math;
const TAU = PI * 2;
const halus = (a: number, b: number, x: number) => {
  const t = min(1, max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const campur = (a: number, b: number, t: number) => a + (b - a) * t;

/** Sampling poligon garis menurut panjang, supaya titik kendali tersebar rata. */
function jalur(p: V2[]) {
  const d = [0];
  for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const total = d[d.length - 1];
  return (t: number): V2 => {
    const s = t * total;
    let i = 1;
    while (i < p.length - 1 && d[i] < s) i++;
    const f = (s - d[i - 1]) / (d[i] - d[i - 1] || 1);
    return [campur(p[i - 1][0], p[i][0], f), campur(p[i - 1][1], p[i][1], f)];
  };
}

/** Huruf S, A, I, K, I ditulis satu tarikan. Lipatan: jalur berbalik arah, sisi kain tetap. */
const S: V2[] = Array.from({ length: 30 }, (_, i) => {
  const t = i / 29;
  const a = t < 0.5 ? campur(0.14 * PI, 1.5 * PI, t * 2) : campur(0.5 * PI, -0.86 * PI, t * 2 - 1);
  return [0.5 * cos(a), (t < 0.5 ? 0.5 : -0.5) + 0.5 * sin(a)];
});
const TEGAK: V2[] = [[0, 1.16], [0, -1.16]];
const HURUF: { x: number; jalan: (t: number) => V2; z: (t: number) => number; sisi?: (t: number) => V3 }[] = [
  { x: -2.04, jalan: jalur(S), z: (t) => 0.1 * cos(t * PI) },
  {
    x: -0.78,
    jalan: jalur([[-0.6, -1.14], [-0.17, 0.72], [-0.1, 0.9], [0, 0.97], [0.1, 0.9], [0.17, 0.72], [0.5, -0.72], [0.6, -0.86], [0.74, -0.84], [0.8, -0.68], [0.7, -0.5], [0.5, -0.42], [-0.62, -0.42]]),
    z: (t) => campur(-0.1, 0.24, halus(0.35, 0.8, t)),
  },
  { x: 0.44, jalan: jalur(TEGAK), z: () => 0 },
  {
    x: 1.42,
    jalan: jalur([[-0.4, 1.16], [-0.4, -1.06], [-0.4, 0], [-0.3, 0.12], [0.42, 1.02], [-0.1, 0.36], [-0.08, 0.16], [0.5, -1.14]]),
    z: (t) => campur(0.16, -0.16, halus(0.28, 0.36, t)) + 0.36 * halus(0.66, 0.74, t),
    sisi: (t) => {
      const a = -0.68 * halus(0.46, 0.54, t) + 1.16 * halus(0.77, 0.84, t);
      return [cos(a), sin(a), 0];
    },
  },
  { x: 2.44, jalan: jalur(TEGAK), z: () => 0 },
];
const KERITING: V3 = [0, 1, 0];
const LERENG: V2[] = [[0.6, 0], [0.86, 0.36], [0.95, 0.7], [0.84, 1.02], [0.56, 1.3], [0.3, 1.52], [0.14, 1.78], [0.05, 2.1]];
const GUNUNG = jalur([...LERENG.map(([x, y]): V2 => [-x, y]), ...[...LERENG].reverse()]);

const POSE = {
  /** Nama SAIKI. Kotak acuannya lebih lebar: -2.6..2.6. */
  kata: (t, k) => {
    const h = HURUF[k];
    const [x, y] = h.jalan(t);
    const lurus = k === 2 || k === 4;
    return [h.x + x, y, h.z(t) + (lurus ? 0.1 * sin(t * TAU) : 0), 0.185, lurus ? 0.45 * sin(t * TAU + k) : 0.22 * sin(t * 5 + k)];
  },
  /** Lima kain mengalir melintasi layar. */
  alir: (t, k) => {
    const x = campur(-2.5, 2.5, t);
    const f = k * 0.55;
    return [x, 0.5 * sin(x * 1.2 + f) + (k - 2) * 0.24, (k - 2) * 0.3 + 0.12 * cos(x * 1.5 + f), 0.24, 0.85 * sin(x * 1.25 + f * 1.2) + 0.15];
  },
  /** CargoGrid: tenunan, tiga lungsin dan dua pakan saling tindih. */
  tenun: (t, k) => {
    const s = campur(-1.22, 1.22, t);
    const lungsin = k % 2 === 0;
    const c = lungsin ? (k / 2 - 1) * 0.68 : k === 1 ? 0.36 : -0.36;
    const arah = lungsin ? (k === 2 ? 1 : -1) : k === 1 ? 1 : -1;
    const z = lungsin
      ? 0.15 * arah * sin((s / 0.72) * PI)
      : -0.15 * arah * cos((s / 0.68) * PI);
    const g = 0.05 * sin(s * 3 + k);
    return lungsin ? [c + g, s, z, 0.285, 0.12 * sin(s * 2 + k)] : [s, c + g, z, 0.285, 0.12 * sin(s * 2 + k)];
  },
  /** JobSeek Studio: dua suara saling melilit, tanya dan jawab. */
  bicara: (t, k) => {
    const y = campur(1.2, -1.2, t);
    const tanya = k % 2 === 0;
    const a = y * 2.3 + (tanya ? (k / 2 - 1) * 0.62 : PI + (k - 2) * 0.42);
    const r = 0.62 + 0.08 * cos(y * 2.2);
    return [r * sin(a), y, r * 0.9 * cos(a), tanya ? 0.15 : 0.21, 0];
  },
  /** apick: bukaan kamera yang menutup, tiap bilah menindih tetangganya. */
  bukaan: (t, k) => {
    const a0 = (k / KAIN) * TAU + 0.3;
    const a = a0 + campur(-0.55, 2.5, t);
    const r = campur(1.12, 0.3, pow(t, 0.85));
    return [r * cos(a), r * sin(a), campur(-0.18, 0.34, t), campur(0.34, 0.2, t), 0.28 + 0.24 * sin(t * PI)];
  },
  /** LulusCPNS: gunungan, lima lengkung yang naik ke satu puncak. */
  gunungan: (t, k) => {
    const b = 1 - k * 0.19;
    const [x, y] = GUNUNG(t);
    return [x * b, -1.08 + y * b, -0.3 + k * 0.15, 0.108, 0.3 * sin(t * 8 + k * 0.5)];
  },
  /** Technology: kepang, banyak bagian jadi satu tali. */
  kepang: (t, k) => {
    const x = campur(-1.75, 1.75, t);
    const a = x * 2.35 + (k / KAIN) * TAU;
    return [x + 0.1 * sin(2 * a), 0.56 * sin(a), 0.38 * sin(2 * a), 0.225, 0.42 * cos(a)];
  },
  /** Imagery: kembang, tiap kain jadi satu kelopak. */
  kembang: (t, k) => {
    const a0 = (k / KAIN) * TAU + PI / 2;
    const s = t * 2 - 1;
    const r = 0.1 + 1.02 * pow(cos((s * PI) / 2), 0.85);
    const a = a0 + s * 0.74 + 0.16 * sin(s * PI);
    return [r * cos(a), r * sin(a) - 0.05, 0.3 * s + 0.16 * sin(t * PI), 0.19 + 0.11 * sin(t * PI), 0.75 * sin(s * PI)];
  },
  /** Consultancy: kusut di kiri, terurai rapi ke kanan. */
  urai: (t, k) => {
    const x = campur(-1.5, 1.75, t);
    const kusut = 1 - halus(0.3, 0.72, t);
    const a = t * 15 + k * 1.9;
    return [
      campur(x, -0.72 + 0.6 * cos(a), kusut),
      campur((2 - k) * 0.34, 0.68 * sin(a * 0.83 + k), kusut),
      campur(0, 0.42 * sin(a * 1.31 + k), kusut),
      campur(0.15, 0.12, kusut),
      campur(0.12 * sin(x * 3 + k), 0.9 * sin(a * 0.7), kusut),
    ];
  },
  /** Insights: lima baris tulisan yang bergelombang. */
  baris: (t, k) => {
    const akhir = [1.35, 1.5, 1.1, 1.42, 0.35][k];
    const x = campur(-1.45, akhir, t);
    return [x, (2 - k) * 0.42 + 0.07 * sin(x * 3.1 + k * 1.1), 0.15 * sin(x * 2.3 + k * 0.9) + (k % 2) * 0.16, 0.155, 0.62 * sin(x * 2.6 + k * 1.3)];
  },
  /** Proyek: sesuatu dibungkus rapat. Bentuknya kelihatan, isinya tidak. */
  bungkus: (t, k) => {
    const a = t * TAU * 1.08 + k * 1.3;
    const miring = [0.5, -0.42, 0.22, -0.55, 0.36][k];
    const lat = (2 - k) * 0.37 + miring * 0.42 * sin(a);
    const r = sqrt(max(0.12, 1 - lat * lat * 0.82)) * (0.98 + 0.035 * k);
    return [r * sin(a), lat * 1.02, r * 0.85 * cos(a), 0.2, 0];
  },
  /** Tentang: lima potong logo SAIKI, dua busur dan satu bilah miring. */
  lambang: (t, k) => {
    if (k < 2) {
      const a = k === 0 ? campur(0.62 * PI, 1.42 * PI, t) : campur(0.38 * PI, -0.42 * PI, t);
      return [0.84 * cos(a) + (k ? 0.1 : -0.1), 0.84 * sin(a) - 0.05, -0.12, 0.19, 0.16 * sin(t * PI)];
    }
    const b = k - 3;
    const s = campur(-1.18 + abs(b) * 0.14, 1.18 - abs(b) * 0.14, t);
    return [s * 0.52 + b * 0.25, s - b * 0.14, 0.2 + 0.08 * b, 0.118, 0.75 * sin(s * 1.7 + b)];
  },
  /** Kontak: lima kain diikat jadi satu simpul. */
  simpul: (t, k) => {
    const a = t * TAU * 1.02 + 0.4;
    const b = (k - 2) * 0.095;
    const r = 0.62 + b;
    return [
      r * (sin(a) + 1.62 * sin(2 * a)) * 0.48,
      r * (cos(a) - 1.62 * cos(2 * a)) * 0.48 + 0.02,
      -0.42 * sin(3 * a),
      0.045,
      0,
    ];
  },
  /** Halaman teks: kain tergantung tenang di tepi atas. */
  tirai: (t, k) => {
    const x = campur(-1.9, 1.9, t);
    return [x, 0.72 - k * 0.27 + 0.16 * sin(x * 1.5 + k * 0.4), 0.1 * sin(x * 2.1 + k) + k * 0.12, 0.14, 0.45 * sin(x * 2 + k * 0.8)];
  },
} satisfies Record<string, Alur>;

export type NamaPose = keyof typeof POSE;
/** Setengah lebar dan setengah tinggi kotak acuan, untuk menaruh pose di layar. */
export const UKURAN: Record<NamaPose, [number, number]> = {
  kata: [2.78, 1.3], alir: [1.9, 1.1], tenun: [1.3, 1.3], bicara: [0.95, 1.3], bukaan: [1.3, 1.3], gunungan: [1.2, 1.2], kepang: [1.7, 0.95],
  kembang: [1.35, 1.35], urai: [1.65, 1.0], baris: [1.55, 1.1], bungkus: [1.25, 1.25], lambang: [1.15, 1.3], simpul: [1.1, 1.15], tirai: [1.6, 1.0],
};

/** Hasil: KAIN * TITIK * ANGKA, sudah ditaruh di (px, py) dengan skala s. */
export function susun(nama: NamaPose, px: number, py: number, s: number): Float32Array {
  const out = new Float32Array(KAIN * TITIK * ANGKA);
  const f: Alur = POSE[nama];
  for (let k = 0, o = 0; k < KAIN; k++)
    for (let i = 0; i < TITIK; i++, o += ANGKA) {
      const t = i / (TITIK - 1);
      const [x, y, z, w, a] = f(t, k);
      let sisi: V3;
      if (nama === 'bicara' || nama === 'bungkus') sisi = KERITING;
      else if (nama === 'kata' && HURUF[k].sisi) sisi = HURUF[k].sisi!(t);
      else {
        // Sisi kain tegak lurus arah jalan, lalu diputar sebesar puntiran.
        const p = f(min(1, t + 0.004), k), q = f(max(0, t - 0.004), k);
        let d: V3 = [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
        const l = Math.hypot(...d) || 1;
        d = [d[0] / l, d[1] / l, d[2] / l];
        const b = Math.hypot(d[0], d[1]) || 1, bx = d[1] / b, by = -d[0] / b, c = cos(a), n = sin(a);
        sisi = [bx * c - by * d[2] * n, by * c + bx * d[2] * n, (by * d[0] - bx * d[1]) * n];
      }
      out.set([px + x * s, py + y * s, z * s, w * s, ...sisi], o);
    }
  return out;
}
