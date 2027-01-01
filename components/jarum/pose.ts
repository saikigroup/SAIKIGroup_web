/**
 * Ilustrasi ruangan jarum. Tiap pose mengatur panjang jarum di dinding belakang, lantai, dan atap,
 * dan boleh menambah batang yang keluar dari atap atau lantai.
 * Koordinat x dan y dihitung dari pusat patung. Satu unit kira-kira enam jarum.
 */
export type NamaPose =
  | 'jampasir' | 'kontainer' | 'percakapan' | 'kunci' | 'lembar' | 'tiga' | 'roda' | 'mekar' | 'tangga'
  | 'tertutup' | 'buku' | 'gantung' | 'lambang' | 'amplop' | 'pilar' | 'hilang';

/** [panjang jarum, warna]. Warna: 0 terang, 1 aksen, 2 hijau tua SAIKI. */
export type Jarum = [number, number];
/** Titik di sepanjang batang: x, y, z, jari-jari. */
export type Titik = [number, number, number, number];
export type Batang = { jalur: (s: number) => Titik; tunda: number; aksen?: [number, number]; warna?: 0 | 1 | 2 };
export type Ukuran = { tinggi: number; pz: number; jarak: number; hemat: boolean; lebar: number };
export type Pose = {
  /** Tepi bentuk dibuat membulat, kecuali `rata`. */
  rata?: boolean;
  dinding?: (x: number, y: number) => Jarum | undefined;
  /** lebar: 1 untuk patung biasa, lebih besar kalau ilustrasinya membentang selebar layar. */
  lantai?: (x: number, z: number, lebar: number) => Jarum | undefined;
  batang?: (u: Ukuran) => Batang[];
};

const kotak = (x: number, y: number, hw: number, hh: number, r = 0.2) => {
  const a = Math.abs(x) - hw + r, b = Math.abs(y) - hh + r;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r < 0;
};
const antara = (v: number, a: number, b: number) => v >= a && v <= b;
const gigi = (x: number, y: number, r: number, n: number, putar = 0) => {
  const d = Math.hypot(x, y), a = Math.atan2(y, x) + putar;
  return d < r + (Math.cos(a * n) > 0.05 ? 0.36 : 0);
};

/** Siluet jam pasir: jari-jari dari atap (0) sampai pinggang (1). */
const SILUET = [[0, 1], [0.12, 0.985], [0.26, 0.9], [0.4, 0.72], [0.56, 0.48], [0.72, 0.275], [0.86, 0.13], [1, 0.035]];
const siluet = (s: number) => {
  let i = 1;
  while (i < SILUET.length - 1 && SILUET[i][0] < s) i++;
  const p = (k: number) => SILUET[Math.max(0, Math.min(SILUET.length - 1, k))];
  const [a, b] = [p(i - 1), p(i)], t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0])));
  const ma = ((b[1] - p(i - 2)[1]) / (b[0] - p(i - 2)[0] || 1)) * (b[0] - a[0]), mb = ((p(i + 1)[1] - a[1]) / (p(i + 1)[0] - a[0] || 1)) * (b[0] - a[0]);
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * ma + (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * mb;
};

const LOGO = [
  'M92.83,309.88l9-13.44a98.2,98.2,0,0,1,14.71-178l-1.48-23L114,78.08a137.49,137.49,0,0,0-34.12,251Z',
  'M143.44 8.85L167.22 34.65L165.7 74.2L164.18 113.62L162.76 150.6L131.52 210.71L125.42 115.66L122.88 75.95L120.34 36.35Z',
  'M233.08 62.95L239.32 93.43L233.79 101.84L212.13 134.8L154.02 223.19L131.54 210.71L162.76 150.6L180.05 117.31L198.35 82.07L202.94 73.24Z',
  'M241.73,108.46l-4.07,6.2L219.8,141.83a98.16,98.16,0,0,1-44.55,163.83L163,328.7l-10.44,19.56a137.48,137.48,0,0,0,89.21-239.8Z',
  'M186.78 190.43L214.95 206.47L160.57 308.42L139.5 347.9L123.03 378.78L84.89 391.33L77.45 352.82L89.8 334.48L112.05 301.43Z',
];
let logo: { c: CanvasRenderingContext2D; p: Path2D[] } | undefined;
const angka: Record<string, ImageData> = {};
const huruf = (teks: string, x: number, y: number) => {
  const d = (angka[teks] ??= (() => {
    const c = document.createElement('canvas'); c.width = 240; c.height = 120;
    const g = c.getContext('2d')!; g.font = '800 130px Gantari, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(teks, 120, 66, 236);
    return g.getImageData(0, 0, 240, 120);
  })());
  const px = Math.round(120 + x * 47), py = Math.round(60 - y * 47);
  return px >= 0 && px < 240 && py >= 0 && py < 120 && d.data[(py * 240 + px) * 4 + 3] > 120;
};

export const POSE: Record<NamaPose, Pose> = {
  /** Beranda: saiki artinya sekarang. */
  jampasir: {
    batang: ({ tinggi, pz, hemat }) => {
      const hasil: Batang[] = [], R = 2.5, r0 = hemat ? 0.033 : 0.027;
      const lapis = hemat ? [[1, 64], [0.84, 48], [0.66, 34]] : [[1, 92], [0.89, 80], [0.76, 66], [0.6, 50], [0.42, 30]];
      for (const arah of [1, -1]) {
        lapis.forEach(([k, n], l) => {
          for (let i = 0; i < n; i++) {
            const a = ((i + (l % 2) * 0.5) / n) * Math.PI * 2, c = Math.cos(a), z = Math.sin(a);
            hasil.push({
              jalur: (s) => { const r = R * siluet(s) * (k + (1 - k) * s * s * 0.3); return [c * r, arah * (tinggi / 2) * (1 - s), pz + z * r, r0 * (1 - 0.45 * s)]; },
              tunda: (1 - k) * 0.5 + ((i * 7) % 5) * 0.03, aksen: l ? undefined : [0.2, 0.235], warna: l % 2 ? 0 : 2,
            });
          }
        });
      }
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; hasil.push({ jalur: (s) => [Math.cos(a) * 0.1, (tinggi / 2) * (1 - s) + 0.07 * (1 - 2 * s) * s, pz + Math.sin(a) * 0.1, r0 * 0.6], tunda: 0.45, aksen: [0.955, 1], warna: 2 }); }
      return hasil;
    },
  },
  /** CargoGrid: tumpukan peti, satu sedang diturunkan. */
  kontainer: {
    lantai: (x, z) =>
      antara(x, -2.6, -0.1) && antara(z, 0.5, 1.7) ? [2.3, 2]
        : antara(x, 0.25, 2.6) && antara(z, 0.5, 1.7) ? [1.1, 0]
          : antara(x, -1.7, 0.95) && antara(z, 2.2, 3.35) ? [1.1, 0] : undefined,
    batang: ({ tinggi, jarak }) => {
      const hasil: Batang[] = [], puncak = tinggi / 2;
      for (let i = 0; i < 15; i++) for (let j = 0; j < 6; j++) {
        const x = 0.25 + i * jarak, z = 0.72 + j * jarak, tali = (i === 2 || i === 12) && (j === 0 || j === 5);
        hasil.push({ jalur: (s) => [x, puncak - s * (tinggi * 0.56), z, s > 0.6 ? 0.074 : tali ? 0.02 : 0.0001], tunda: 0.25 + i * 0.012, aksen: [0.61, 1] });
      }
      return hasil;
    },
  },
  /** JobSeek Studio: pertanyaan dan jawaban. */
  percakapan: {
    dinding: (x, y) => {
      const a = kotak(x + 0.45, y - 1.15, 1.95, 1.0, 0.35) || (antara(x, -1.9, -1.2) && y < 0.3 && y > -0.35 && x < -1.25 - (0.3 - y) * 0.9 + 0.35);
      const b = kotak(x - 0.5, y + 1.35, 1.85, 0.9, 0.35) || (antara(x, 1.1, 2.0) && y < -2.1 && y > -2.75 && x > 1.2 + (-2.1 - y) * 0.9);
      if (b) return antara(y, -1.16, -0.98) && antara(x, -0.95, 1.9) ? [1.55, 1] : antara(y, -1.66, -1.48) && antara(x, -0.95, 1.0) ? [1.55, 1] : [1.15, 2];
      if (a) return (antara(y, 1.5, 1.68) && antara(x, -1.95, 1.05)) || (antara(y, 1.0, 1.18) && antara(x, -1.95, 0.5)) || (antara(y, 0.52, 0.68) && antara(x, -1.95, -0.3)) ? [0.25, 0] : [0.75, 0];
      return undefined;
    },
  },
  /** apick: soal terkunci. */
  kunci: {
    dinding: (x, y) => {
      if (kotak(x, y + 0.85, 1.65, 1.35, 0.3)) {
        const lubang = Math.hypot(x, y + 0.6) < 0.38 || (Math.abs(x) < 0.17 && antara(y, -1.45, -0.6));
        return lubang ? [1.75, 1] : [1.35, 2];
      }
      const d = Math.hypot(x, y - 1.05);
      if (y >= 1.05 ? antara(d, 0.78, 1.22) : antara(Math.abs(x), 0.78, 1.22) && y > 0.3) return [0.8, 0];
      return undefined;
    },
  },
  /** LulusCPNS: lembar jawaban. */
  lembar: {
    rata: true,
    dinding: (x, y) => {
      if (!kotak(x, y, 2.05, 2.6, 0.16)) return undefined;
      const bar = Math.floor((2.3 - y) / 0.92), dy = 2.3 - y - (bar + 0.5) * 0.92, kol = Math.floor((x + 1.25) / 0.78), dx = x + 1.25 - (kol + 0.5) * 0.78;
      if (bar < 0 || bar > 4) return [0.3, 0];
      if (antara(x, -1.72, -1.5) && Math.abs(dy) < 0.1) return [0.5, 2];
      if (kol < 0 || kol > 3) return [0.3, 0];
      const d = Math.hypot(dx, dy), pilih = [1, 3, 0, 2, 1][bar] === kol;
      return d < 0.3 ? (pilih ? [0.75 + 0.45 * Math.sqrt(1 - (d / 0.3) ** 2), 1] : [d > 0.17 ? 0.52 : 0.14, 0]) : [0.3, 0];
    },
  },
  /** Tiga layanan: tiga bentuk dari bahan yang sama. */
  tiga: {
    lantai: (x, z, l) => {
      const c = 1.85 * l;
      if (Math.hypot(x + c, z - 1.9) < 0.95) return [3.2, 2];
      if (Math.abs(x) < 0.8 && Math.abs(z - 1.9) < 0.8) return [1.9, 1];
      const d = Math.max(Math.abs(x - c), Math.abs(z - 1.9));
      return d < 1.05 ? [0.6 + Math.floor((1.05 - d) / 0.3) * 0.72, 0] : undefined;
    },
  },
  /** Technology: bagian yang saling menggerakkan. */
  roda: {
    dinding: (x, y) => {
      const a = [x + 0.72, y - 0.72], b = [x - 1.5, y + 1.42], da = Math.hypot(a[0], a[1]), db = Math.hypot(b[0], b[1]);
      if (gigi(a[0], a[1], 1.5, 10)) return da < 0.42 ? [0.05, 0] : da < 0.78 ? [1.5, 0] : [0.95, 2];
      if (gigi(b[0], b[1], 0.84, 7, 0.3)) return db < 0.26 ? [0.05, 0] : [1.5, 1];
      return undefined;
    },
  },
  /** Imagery: brand yang mekar. */
  mekar: {
    batang: ({ tinggi, pz, hemat }) => {
      const hasil: Batang[] = [], n = hemat ? 170 : 340, dasar = -tinggi / 2, pusat = tinggi * 0.1, r0 = hemat ? 0.03 : 0.024;
      for (let i = 0; i < n; i++) {
        const c = 1 - ((i + 0.5) / n) * 1.62, d = Math.sqrt(1 - c * c), a = i * 2.39996, R = 2.35 * (i % 3 === 0 ? 0.7 : i % 3 === 1 ? 0.88 : 1);
        const arah = [Math.cos(a) * d, c, Math.sin(a) * d], rb = 0.06 + 0.08 * ((i % 5) / 5);
        hasil.push({
          jalur: (s) => {
            const t = Math.max(0, (s - 0.45) / 0.55), e = t * t * (3 - 2 * t) * 0.35 + t * 0.65, batangY = dasar + (pusat - dasar) * Math.min(1, s / 0.5), lengkung = Math.sin(t * Math.PI) * 0.28;
            return [Math.cos(a) * rb * (1 - t) + arah[0] * R * e, batangY + arah[1] * R * e + lengkung * (1 - c) * 0.6, pz + Math.sin(a) * rb * (1 - t) + arah[2] * R * e * 0.85, r0 * (s > 0.955 ? 2.3 : 1)];
          },
          tunda: ((i * 7) % n) / n * 0.6, aksen: i % 3 ? [0.95, 1] : undefined, warna: i % 3 ? 0 : 2,
        });
      }
      return hasil;
    },
  },
  /** Consultancy: naik satu langkah demi satu langkah. */
  tangga: {
    lantai: (x, z, l) => {
      const w = 2.6 * l, langkah = Math.round(6 * l);
      if (!antara(x, -w, w) || !antara(z, 0.6, 2.9)) return undefined;
      const n = Math.min(langkah - 1, Math.floor(((x + w) / (2 * w)) * langkah));
      return [0.35 + (n / (langkah - 1)) * 3.5, n === langkah - 1 ? 1 : n % 2 ? 0 : 2];
    },
  },
  /** Proyek: dokumen dengan nama yang ditutup. */
  tertutup: {
    rata: true,
    dinding: (x, y) => {
      if (!kotak(x, y, 2.05, 2.6, 0.16)) return undefined;
      const bar = Math.floor((2.25 - y) / 0.64), dy = 2.25 - y - (bar + 0.5) * 0.64;
      if (bar < 0 || bar > 6) return [0.3, 0];
      const [akhir, mulai, ujung, warna] = [[0.5, 9, 9, 0], [1.6, -0.5, 1.0, 1], [1.2, 9, 9, 0], [1.65, 9, 9, 0], [1.6, -1.65, 0.3, 2], [0.7, 9, 9, 0], [1.5, -0.3, 1.5, 2]][bar];
      if (x > mulai && x < ujung && Math.abs(dy) < 0.27) return [1.3, warna];
      return x > -1.65 && x < akhir && Math.abs(dy) < 0.11 ? [0.6, 0] : [0.3, 0];
    },
  },
  /** Insights: buku yang terbuka. */
  buku: {
    lantai: (x, z, l) => {
      const w = 2.6 * Math.min(l, 1.5), t = Math.abs(x) / w;
      if (t > 1 || !antara(z, 0.5, 3.1)) return undefined;
      if (Math.abs(x) < 0.09) return [0.9, 2];
      const h = 1.0 + 1.25 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.78)), 0.75) * (1 - 0.3 * t);
      return [h, antara(x, 0.95, 1.2) ? 1 : t > 0.95 ? 2 : 0];
    },
  },
  /** Insights di beranda: lembar catatan yang digantung. */
  gantung: {
    batang: ({ tinggi, jarak, lebar }) => {
      const hasil: Batang[] = [], n = lebar > 1.3 ? 5 : 3, lbr = 10;
      for (let k = 0; k < n; k++) {
        const cx = (k - (n - 1) / 2) * (5.4 * lebar / n), turun = tinggi * (lebar > 1.3 ? [0.25, 0.31, 0.22, 0.3, 0.26] : [0.5, 0.66, 0.44])[k], isi = tinggi * (lebar > 1.3 ? 0.18 : 0.34), z = 1 + (k % 2) * 0.9;
        for (let i = 0; i < lbr; i++) hasil.push({
          jalur: (s) => [cx + (i - (lbr - 1) / 2) * jarak, tinggi / 2 - s * turun, z, s * turun > turun - isi ? 0.072 : i === 1 || i === lbr - 2 ? 0.018 : 0.0001],
          tunda: k * 0.14 + i * 0.01, warna: ([0, 2, 0, 1, 0] as const)[k],
        });
      }
      return hasil;
    },
  },
  /** Tentang: lambang SAIKI. */
  lambang: {
    dinding: (x, y) => {
      logo ??= { c: document.createElement('canvas').getContext('2d')!, p: LOGO.map((d) => new Path2D(d)) };
      const k = logo.p.findIndex((p) => logo!.c.isPointInPath(p, 150 + x * 72, 200 - y * 72));
      return k < 0 ? undefined : [[0.75, 1.25, 1.6, 0.75, 1.25][k], k === 1 ? 1 : 2];
    },
  },
  /** Kontak: surat yang siap dikirim. */
  amplop: {
    dinding: (x, y) => {
      if (!kotak(x, y, 2.5, 1.65, 0.12)) return undefined;
      if (Math.hypot(x, y + 0.1) < 0.46) return [1.6, 1];
      return y > 1.65 - (2.5 - Math.abs(x)) * 0.72 ? [1.15, 2] : Math.abs(y - (1.65 - (2.5 - Math.abs(x)) * 0.72)) < 0.17 ? [0.35, 0] : [0.85, 0];
    },
  },
  /** Halaman hukum: tiang yang menopang. */
  pilar: {
    lantai: (x, z) => {
      for (const c of [-1.95, -0.65, 0.65, 1.95]) { const d = Math.max(Math.abs(x - c), Math.abs(z - 1.5)); if (d < 0.34) return [5.2, c === 0.65 ? 1 : 2]; if (d < 0.5) return [0.4, 0]; }
      return undefined;
    },
  },
  hilang: { dinding: (x, y) => (huruf('404', x, y) ? [1.2, Math.abs(x) < 0.82 ? 1 : 2] : undefined) },
};
