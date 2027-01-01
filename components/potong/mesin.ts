import { kotakSimbol, SIMBOL, type NamaSimbol } from './simbol';

/**
 * Mesin lima potong. Satu untuk seluruh situs.
 *
 * Tiap bagian halaman (`[data-babak]`) menyediakan lima tempat (`[data-p="0".."4"]`) yang tata letaknya diatur CSS.
 * Lima potong yang sama pindah dari satu bagian ke bagian berikutnya, juga dari satu halaman ke halaman lain.
 * Kalau bagiannya punya `data-simbol`, potongannya singgah dulu menjadi gambar itu sebelum mengisi tempatnya.
 * Setiap titik di tepi potongan punya pegas sendiri, jadi potongannya mencair saat berangkat dan memantul saat sampai.
 *
 * Aturannya satu gerakan tiap pindah bagian, lalu diam. Teks masuk (`.masuk`) setelah potongannya hampir sampai.
 */
const N = 140; // jumlah titik per potong
const PEGAS = 120, REDAM = 13, IKAT = 420; // kekakuan, redaman, dan ikatan antartitik
const SUSUL = 0.05, SERET = 0.15; // jeda antarpotong dan jeda ujung belakang (detik)
const LUNAK = 11, RIAK = 0.022; // seberapa bulat saat mencair, dan tinggi riaknya dibanding ukuran potongan
const SINGGAH = 0.95; // lama potongannya menjadi gambar sebelum mengisi tempatnya (detik)
const AMBANG = 1.25; // bagian berikutnya menang kalau tempatnya x 1,25 lebih banyak terlihat daripada bagian sekarang

type Warna = [number, number, number];
type Potong = { p: Float32Array; v: Float32Array; t: Float32Array; jeda: Float32Array; w: Warna; wt: Warna; isi: HTMLElement | null; geser: string; redam: number; cair: number; cairSampai: number; d: Float32Array };
type Babak = { el: HTMLElement; tempat: HTMLElement[]; atas: number; bawah: number; bebas: boolean; simbol: NamaSimbol | null; pernah: boolean };
type Batas = { y: number; atas: Warna; bawah: Warna; o: Float32Array; v: Float32Array };

const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const warna = (s: string): Warna => { let h = s.trim().replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0) as Warna; };

/** Ratakan jumlah titik tanpa menghilangkan sudut. */
function ratakan(p: number[][]) {
  let luas = 0; p.forEach((q, i) => { const r = p[(i + 1) % p.length]; luas += q[0] * r[1] - r[0] * q[1]; }); if (luas < 0) p = [...p].reverse();
  const L = p.map((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(r[0] - q[0], r[1] - q[1]); }), bagi = p.map(() => 1);
  for (let s = p.length; s < N; s++) { let b = 0, v = -1; for (let i = 0; i < L.length; i++) if (L[i] / bagi[i] > v) { v = L[i] / bagi[i]; b = i; } bagi[b]++; }
  const o = new Float32Array(N * 2); let j = 0;
  p.forEach((q, i) => { const r = p[(i + 1) % p.length]; for (let t = 0; t < bagi[i] && j < N; t++, j++) { const u = t / bagi[i]; o[j * 2] = q[0] + (r[0] - q[0]) * u; o[j * 2 + 1] = q[1] + (r[1] - q[1]) * u; } });
  return o;
}
function kotak(o: Float32Array) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (let i = 0; i < N; i++) { const x = o[i * 2], y = o[i * 2 + 1]; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
  return { x: (a + c) / 2, y: (b + d) / 2, w: Math.max(1, c - a), h: Math.max(1, d - b) };
}
/** Pilih titik awal yang paling dekat dengan bentuk sebelumnya, supaya perubahannya tidak terpuntir. */
function jajarkan(o: Float32Array, acuan: Float32Array) {
  const a = kotak(o), b = kotak(acuan); let pilih = 0, kecil = 1e18;
  for (let s = 0; s < N; s += 2) { let v = 0; for (let i = 0; i < N && v < kecil; i += 4) { const j = (i + s) % N, dx = (o[j * 2] - a.x) / a.w - (acuan[i * 2] - b.x) / b.w, dy = (o[j * 2 + 1] - a.y) / a.h - (acuan[i * 2 + 1] - b.y) / b.h; v += dx * dx + dy * dy; } if (v < kecil) { kecil = v; pilih = s; } }
  const r = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const j = (i + pilih) % N; r[i * 2] = o[j * 2]; r[i * 2 + 1] = o[j * 2 + 1]; }
  return r;
}

/** Kalau tempatnya kurang dari lima (misalnya artikelnya baru tiga), potongan sisanya bersembunyi di tempat terakhir. */
const tempat = (el: HTMLElement) => { const ada = [0, 1, 2, 3, 4].map((k) => el.querySelector<HTMLElement>(`[data-p="${k}"]`)), akhir = ada.findLast(Boolean)!; return ada.map((e) => e ?? akhir); };

export class MesinPotong {
  private g: CanvasRenderingContext2D; private babak: Babak[] = []; private potong: Potong[] = [];
  private aktif = -1; private raf = 0; private lalu = 0; private kini = 0; private W = 0; private H = 0; private tinggi = 0; private puncak = 0; private jangkar = -1e9; private Q = 1;
  private gulirLalu = 0; private singgah = 0; private batas: Batas[] = []; private disentuh = false; private melaju = 0; private halus = 0; private jari: [number, number] | null = null; private jeda = 0; private hening = 0; private pembatal = new AbortController(); private amati: ResizeObserver;
  private bentuk = new Map<string, number[][]>();

  constructor(private akar: HTMLElement, private kanvas: HTMLCanvasElement, private diam: boolean) {
    const g = kanvas.getContext('2d'); if (!g) throw new Error('tanpa kanvas'); this.g = g;
    this.muat();
    const s = { signal: this.pembatal.signal, passive: true } as const;
    addEventListener('scroll', () => this.gulir(), s);
    addEventListener('pointermove', (e) => this.dorong(e), s);
    addEventListener('wheel', (e) => this.roda(e), { signal: this.pembatal.signal, passive: false });
    addEventListener('keydown', (e) => this.tombol(e), { signal: this.pembatal.signal });
    addEventListener('pointerdown', (e) => { this.jari = null; this.hentak(e.pageX, e.pageY); }, s);
    document.addEventListener('visibilitychange', () => this.bangun(), s);
    akar.addEventListener('pointerover', (e) => this.melar(e.target as Element), s);
    akar.addEventListener('focusin', (e) => this.melar(e.target as Element), s);
    akar.addEventListener('click', (e) => this.klik(e), { signal: this.pembatal.signal });
    this.amati = new ResizeObserver(() => this.ukur()); this.amati.observe(akar);
    new MutationObserver(() => { this.cat(); this.ukurBatas(); this.kepala(); this.bangun(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-waktu'] });
    this.ukur(); document.fonts?.ready.then(() => this.ukur());
  }

  private muat() {
    this.babak = [...this.akar.querySelectorAll<HTMLElement>('[data-babak]')].map((el) => ({ el, tempat: tempat(el), atas: 0, bawah: 0, bebas: el.hasAttribute('data-bebas'), simbol: (el.dataset.simbol as NamaSimbol) || null, pernah: false })).filter((b) => b.tempat[0]);
    this.aktif = -1; this.singgah = 0;
  }

  /** Halaman berganti. Potongan yang sama berangkat dari letaknya di layar menuju halaman baru. */
  pindah() {
    const geser = scrollY - this.gulirLalu; this.gulirLalu = scrollY; cancelAnimationFrame(this.melaju); this.melaju = 0;
    for (const q of this.potong) { for (let i = 0; i < N; i++) { q.p[i * 2 + 1] += geser; q.t[i * 2 + 1] += geser; } q.isi = null; q.geser = ''; }
    this.muat(); this.jangkar = -1e9; this.ukur();
  }

  tutup() { cancelAnimationFrame(this.melaju); this.pembatal.abort(); this.amati.disconnect(); cancelAnimationFrame(this.raf); clearTimeout(this.jeda); clearInterval(this.hening); }

  /* Ukuran */
  private ukur() {
    const W = this.akar.clientWidth, H = innerHeight, lebarBeda = W !== this.W;
    // Bilah alamat di HP mengubah tinggi layar terus-menerus. Kanvas cukup dibuat ulang kalau bedanya nyata.
    if (lebarBeda || Math.abs(H - this.H) > 140) {
      this.W = W; this.H = H; this.Q = Math.min(W > 900 ? 1.5 : 2, devicePixelRatio || 1); this.tinggi = Math.round(H * 2.3);
      this.kanvas.width = Math.round(W * this.Q); this.kanvas.height = Math.round(this.tinggi * this.Q); this.kanvas.style.height = `${this.tinggi}px`; this.jangkar = -1e9;
    }
    this.puncak = this.akar.getBoundingClientRect().top + scrollY;
    for (const b of this.babak) { const k = b.tempat.map((e) => e.getBoundingClientRect()), o = scrollY - this.puncak; b.atas = Math.min(...k.map((x) => x.top)) + o; b.bawah = Math.max(...k.map((x) => x.bottom)) + o; }
    this.ukurBatas();
    if (!this.babak.length) { this.potong = []; this.kepala(); this.gambar(); return; }
    if (this.aktif < 0) { this.aktif = this.cari(); if (this.potong.length) this.datang(); else this.mulai(); } else if (!this.singgah) this.tuju(false);
    this.pilih(); this.kepala(); this.bangun();
  }

  private titik(d: string) {
    let titik = this.bentuk.get(d);
    if (!titik) {
      if (/[a-zA-Z]/.test(d.replace(/[MLZ]/g, ''))) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); const L = p.getTotalLength(); titik = Array.from({ length: N }, (_, i) => { const q = p.getPointAtLength((L * i) / N); return [q.x, q.y]; }); }
      else { const a = d.match(/-?[\d.]+/g)!.map(Number); titik = []; for (let i = 0; i < a.length; i += 2) titik.push([a[i], a[i + 1]]); }
      this.bentuk.set(d, titik);
    }
    return titik;
  }

  /** Gambar singgah, diletakkan di tengah kelima tempat. */
  private gambarSinggah(b: Babak) {
    const k = b.tempat.map((e) => e.getBoundingClientRect()), o = scrollY - this.puncak, x0 = Math.max(0, Math.min(...k.map((r) => r.left))), x1 = Math.min(this.W, Math.max(...k.map((r) => r.right))), y0 = Math.min(...k.map((r) => r.top)) + o, y1 = Math.max(...k.map((r) => r.bottom)) + o;
    const [vx, vy, vw, vh] = kotakSimbol(b.simbol!).split(' ').map(Number), s = Math.min((x1 - x0) / vw, (y1 - y0) / vh), px = (x0 + x1 - vw * s) / 2, py = (y0 + y1 - vh * s) / 2;
    if (Math.min(vw, vh) * s < Math.min(this.W, this.H) * 0.42) return null; // terlalu kecil untuk dibaca, langsung isi tempatnya saja
    return SIMBOL[b.simbol!].map((d) => this.titik(d).map(([x, y]) => [px + (x - vx) * s, py + (y - vy) * s]));
  }

  /** Garis tepi satu tempat, dalam koordinat halaman. */
  private garis(e: HTMLElement): number[][] {
    const r = e.getBoundingClientRect(), x = r.left, y = r.top + scrollY - this.puncak, svg = e.querySelector<SVGSVGElement>(':scope > svg.garis');
    if (!svg) return [[x, y], [x + r.width, y], [x + r.width, y + r.height], [x, y + r.height]];
    const kb = svg.viewBox.baseVal, titik = this.titik(svg.querySelector('path')!.getAttribute('d')!);
    return titik.map(([a, b]) => [x + ((a - kb.x) / kb.width) * r.width, y + ((b - kb.y) / kb.height) * r.height]);
  }

  /* Perpindahan */
  /** Potongan tinggal di bagian yang tempatnya paling banyak terlihat, jadi tidak pergi saat masih dibaca. */
  private cari() {
    const y = scrollY - this.puncak; let i = Math.max(0, this.aktif), maks = 0;
    this.babak.forEach((b, k) => { const t = Math.min(b.bawah, y + this.H) - Math.max(b.atas, y + 64), n = (t / Math.min(b.bawah - b.atas, this.H - 64)) * (k > this.aktif ? AMBANG : 1); if (n > maks + 0.02) { maks = n; i = k; } });
    return i;
  }

  private mulai() {
    const b = this.babak[this.aktif];
    this.potong = b.tempat.map((e) => {
      const t = ratakan(this.garis(e)), k = kotak(t), p = t.slice(), ke = b.tempat.indexOf(e);
      if (!this.diam) for (let i = 0; i < N; i++) p[i * 2 + 1] = k.y + k.h / 2 + (p[i * 2 + 1] - k.y - k.h / 2) * 0.004; // tumbuh dari garis bawah
      return { p, v: new Float32Array(N * 2), t, jeda: new Float32Array(N), w: [0, 0, 0], wt: [0, 0, 0], isi: null, geser: '', redam: REDAM, cair: this.diam ? 0 : 1, cairSampai: this.kini + 0.45 + ke * 0.07, d: p.slice() } as Potong;
    });
    this.cat(); for (const q of this.potong) q.w = [...q.wt];
    this.potong.forEach((q, k) => { for (let i = 0; i < N; i++) q.jeda[i] = this.kini + 0.1 + k * 0.07; });
    b.pernah = true; b.el.classList.add('masuk'); this.hadir(0);
  }

  /** Warna potongan mengikuti `--isi` di tempatnya. */
  private cat() { this.babak[this.aktif]?.tempat.forEach((e, k) => { const q = this.potong[k]; if (q) { q.wt = warna(getComputedStyle(e).getPropertyValue('--isi')); q.isi = e.querySelector<HTMLElement>(':scope > .dalam'); } }); }

  private hadir(ms: number) {
    clearTimeout(this.jeda);
    const b = this.babak[this.aktif]; for (const x of this.babak) if (x !== b) x.el.classList.remove('hadir');
    this.jeda = window.setTimeout(() => b.el.classList.add('hadir'), this.diam ? 0 : ms);
  }

  /** Potongan berangkat ke bagian yang baru aktif. */
  private datang() {
    const b = this.babak[this.aktif]; for (const x of this.babak) if (x !== b) x.el.classList.remove('hadir', 'singgah');
    const gambar = b.simbol && !b.pernah && !this.diam ? this.gambarSinggah(b) : null;
    if (gambar) { this.singgah = this.kini + SINGGAH; b.el.classList.add('singgah'); this.tuju(true, gambar); clearTimeout(this.jeda); }
    else { this.singgah = 0; this.tuju(true); this.hadir(480); }
    b.pernah = true; clearTimeout(this.halus); this.halus = window.setTimeout(() => b.el.classList.add('masuk'), this.diam ? 0 : 320);
  }

  private tuju(lompat: boolean, gambar?: number[][][]) {
    const b = this.babak[this.aktif]; if (!b) return;
    b.tempat.forEach((e, k) => {
      const q = this.potong[k], t = jajarkan(ratakan(gambar?.[k] ?? this.garis(e)), q.t), a = kotak(q.p), z = kotak(t); q.t = t;
      // Potongan yang mengecil banyak tidak boleh memantul, karena bentuknya akan terbalik.
      q.redam = Math.max(a.w / z.w, a.h / z.h) > 1.5 ? 22 : REDAM;
      if (this.diam) { q.p.set(t); q.v.fill(0); return; }
      if (!lompat) { q.jeda.fill(0); q.cairSampai = Math.max(q.cairSampai, this.kini + 0.12); return; }
      q.cairSampai = this.kini + 0.34 + k * SUSUL;
      // Lompatan jauh (lewat menu) berangkat dari dekat layar saja.
      const jauh = z.y - a.y, maks = this.H * 1.1; if (Math.abs(jauh) > maks) { const d = jauh - Math.sign(jauh) * maks; for (let i = 0; i < N; i++) q.p[i * 2 + 1] += d; a.y += d; }
      const dx = z.x - a.x, dy = z.y - a.y, n = Math.hypot(dx, dy) || 1, rentang = (Math.abs(dx) * a.w + Math.abs(dy) * a.h) / n / 2 || 1;
      for (let i = 0; i < N; i++) { const s = jepit(((q.p[i * 2] - a.x) * dx + (q.p[i * 2 + 1] - a.y) * dy) / n / rentang, -1, 1); q.jeda[i] = this.kini + k * SUSUL + (SERET * (1 - s)) / 2; }
    });
    this.cat();
  }

  private pilih() {
    if (!this.babak.length) return; const i = this.cari(); if (i === this.aktif) return;
    for (const q of this.potong) { if (q.isi) q.isi.style.transform = ''; q.geser = ''; }
    this.aktif = i; this.datang();
  }

  private gulir() {
    const dy = scrollY - this.gulirLalu; this.gulirLalu = scrollY; this.pilih(); this.kepala();
    // Potongan besar tanpa teks ikut tertarik saat halaman digulir.
    this.ombak(dy);
    if (!this.diam && !this.melaju && this.babak[this.aktif]?.bebas) for (const q of this.potong) { const k = kotak(q.p); for (let i = 0; i < N; i++) q.v[i * 2 + 1] += jepit(dy, -60, 60) * 1.6 * ((q.p[i * 2 + 1] - k.y) / k.h + 0.5); }
    this.bangun();
  }

  /** Kepala halaman memakai warna bagian yang sedang lewat di bawahnya. */
  private kepala() {
    let b: Element | null = null;
    for (const e of this.akar.querySelectorAll('[data-babak], [data-lembar]')) { const k = e.getBoundingClientRect(); if (k.top <= 64 && k.bottom > 40 && k.left <= this.W / 2) b = e; }
    if (!b) return;
    const s = getComputedStyle(b), r = document.documentElement.style;
    r.setProperty('--kepala-t', s.getPropertyValue('--t')); r.setProperty('--kepala-n', s.getPropertyValue('--n'));
  }

  /* Sentuhan */
  private dorong(e: PointerEvent) {
    const x = e.pageX, y = e.pageY - this.puncak, l = this.jari; this.jari = [x, y]; if (!l || this.diam) return;
    const dx = jepit(x - l[0], -50, 50), dy = jepit(y - l[1], -50, 50), R = this.W > 900 ? 150 : 90; let kena = false;
    for (const q of this.potong) for (let i = 0; i < N; i++) { const a = q.p[i * 2] - x, b = q.p[i * 2 + 1] - y, d = (a * a + b * b) / (R * R); if (d < 3) { const f = Math.exp(-d * 1.6) * 15; q.v[i * 2] += dx * f; q.v[i * 2 + 1] += dy * f; kena = true; } }
    if (kena) this.bangun();
  }
  private hentak(x: number, y: number) {
    if (this.diam) return; y -= this.puncak; const R = this.W > 900 ? 260 : 160;
    for (const q of this.potong) for (let i = 0; i < N; i++) { const a = q.p[i * 2] - x, b = q.p[i * 2 + 1] - y, n = Math.hypot(a, b) || 1, f = Math.exp(-(n * n) / (R * R)) * 620; q.v[i * 2] += (a / n) * f; q.v[i * 2 + 1] += (b / n) * f; if (n < R * 0.7) q.cairSampai = Math.max(q.cairSampai, this.kini + 0.07); }
    this.bangun();
  }
  /** Tempat yang disorot melebar dan mendesak tetangganya. */
  private melar(e: Element | null, sendiri = true) {
    const p = e?.closest<HTMLElement>('[data-p]'), w = p?.closest<HTMLElement>('[data-melar]'); if (!p || !w) return;
    if (sendiri) this.disentuh = true;
    if (p.classList.contains('lebar')) return;
    w.querySelectorAll('.lebar').forEach((x) => x.classList.remove('lebar')); p.classList.add('lebar'); this.segarkan(w);
  }
  /** Sapaan di layar pertama: tiga huruf melebar bergantian, lalu diam. */
  hidup() {
    if (this.diam) return; const b = this.babak[0], urut = [1, 3, -1]; let k = 0;
    this.hening = window.setInterval(() => {
      if (this.disentuh || k >= urut.length || this.babak[0] !== b) { clearInterval(this.hening); return; }
      if (this.aktif !== 0 || document.hidden) return;
      const u = urut[k++], w = b.el.querySelector<HTMLElement>('[data-melar]'); if (!w) return;
      if (u < 0) { w.querySelectorAll('.lebar').forEach((x) => x.classList.remove('lebar')); this.segarkan(w); } else this.melar(b.tempat[u], false);
    }, 1500);
  }
  private segarkan(e: Element) { if (this.babak[this.aktif]?.el.contains(e)) { this.tuju(false); this.bangun(); } }

  private klik(ev: MouseEvent) {
    const e = ev.target as Element, tombol = e.closest<HTMLElement>('[data-ubah]'), jawab = e.closest<HTMLElement>('[data-jawab]');
    if (tombol) {
      const b = tombol.closest<HTMLElement>('[data-babak]')!, nyala = b.dataset.status !== 'ubah'; b.dataset.status = nyala ? 'ubah' : '';
      tombol.setAttribute('aria-pressed', String(nyala));
      b.querySelectorAll<HTMLElement>('[data-lain]').forEach((x) => { const t = x.textContent!; x.textContent = x.dataset.lain!; x.dataset.lain = t; });
      b.querySelectorAll<SVGPathElement>('path[data-d]').forEach((x) => { const t = x.getAttribute('d')!; x.setAttribute('d', x.dataset.d!); x.dataset.d = t; });
      this.segarkan(b);
    }
    if (jawab) {
      const b = jawab.closest<HTMLElement>('[data-babak]')!, benar = b.querySelector<HTMLElement>('[data-jawab="benar"]')!; b.dataset.status = 'dijawab';
      b.querySelectorAll('[data-jawab]').forEach((x) => { x.classList.toggle('lebar', x === benar); x.classList.toggle('salah', x === jawab && x !== benar); });
      const h = b.querySelector<HTMLElement>('[data-hasil]')!; h.textContent = `${jawab === benar ? h.dataset.tepat : h.dataset.belum} ${h.dataset.bahas}`;
      this.segarkan(b);
    }
  }

  /* Satu gulir, satu bagian. Hanya di halaman yang semua bagiannya setinggi layar (`data-satu`). */
  private perhentian() {
    const a = this.babak.map((b) => b.el.getBoundingClientRect().top + scrollY), ujung = document.documentElement.scrollHeight - innerHeight;
    return ujung - a[a.length - 1] > 8 ? [...a, ujung] : a;
  }
  private bisaSatu(e: Event) {
    return !this.diam && !e.defaultPrevented && innerHeight >= 560 && !!this.babak[0]?.el.hasAttribute('data-satu') && !document.querySelector('dialog[open]') && matchMedia('(pointer: fine)').matches;
  }
  private rodaLalu = 0; private rodaBesar = 0;
  private roda(e: WheelEvent) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !this.bisaSatu(e)) return;
    e.preventDefault();
    // Sisa dorongan trackpad mengecil terus. Gerakan baru dikenali dari jeda atau dorongan yang membesar lagi.
    const kini = performance.now(), d = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), baru = kini - this.rodaLalu > 140 || d > this.rodaBesar * 1.6 + 6; this.rodaLalu = kini; this.rodaBesar = d;
    if (!this.melaju && baru && d > 3) this.langkah(Math.sign(e.deltaY));
  }
  private tombol(e: KeyboardEvent) {
    const arah = ({ ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 } as Record<string, number>)[e.key];
    if (!arah || e.altKey || e.ctrlKey || e.metaKey || !this.bisaSatu(e) || (e.target as Element).closest?.('input, textarea, select' + (e.key === ' ' ? ', button, a, summary' : ''))) return;
    e.preventDefault(); if (!this.melaju) this.langkah(arah);
  }
  private langkah(arah: number) {
    const a = this.perhentian(), y = scrollY, ke = arah > 0 ? a.find((v) => v > y + 8) : a.findLast((v) => v < y - 8); if (ke === undefined) return;
    const t0 = performance.now(), lama = 820, jalan = (t: number) => {
      const u = jepit((t - t0) / lama), h = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
      scrollTo({ top: y + (ke - y) * h, behavior: 'instant' }); this.melaju = u < 1 ? requestAnimationFrame(jalan) : 0;
    };
    this.melaju = requestAnimationFrame(jalan);
  }

  /* Batas antarbagian ikut melengkung sebentar saat digulir, seperti permukaan air. */
  private ukurBatas() {
    const k = [...this.akar.querySelectorAll<HTMLElement>('[data-babak], [data-lembar]')].filter((e) => e.offsetWidth > this.W * 0.9), w = (e: Element) => warna(getComputedStyle(e).getPropertyValue('--t'));
    this.batas = k.slice(1).map((e, i) => ({ y: e.getBoundingClientRect().top + scrollY - this.puncak, atas: w(k[i]), bawah: w(e), o: new Float32Array(13), v: new Float32Array(13) }));
  }
  private ombak(dy: number) {
    if (this.diam) return; const y = scrollY - this.puncak;
    for (const b of this.batas) if (b.y > y - 80 && b.y < y + this.H + 80) for (let i = 1; i < 12; i++) b.v[i] += jepit(dy, -50, 50) * 7 * Math.sin((i / 12) * Math.PI);
  }

  /* Gambar */
  private bangun() { if (!this.raf && !document.hidden) { this.lalu = performance.now(); this.raf = requestAnimationFrame((t) => this.bingkai(t)); } }

  private bingkai(t: number) {
    const dt = jepit((t - this.lalu) / 1000, 0.001, 0.034); this.lalu = t; this.kini += dt; let ramai = false;
    const n = Math.max(1, Math.round(dt * 120)), h = dt / n;
    if (this.singgah && this.kini > this.singgah) { const b = this.babak[this.aktif]; this.singgah = 0; b.el.classList.remove('singgah'); this.tuju(true); this.hadir(420); }
    for (const b of this.batas) for (let s = 0; s < n; s++) for (let i = 1; i < 12; i++) {
      if (!b.o[i] && !b.v[i]) continue;
      b.v[i] += (-90 * b.o[i] - 13 * b.v[i] + 260 * (b.o[i - 1] + b.o[i + 1] - 2 * b.o[i])) * h; b.o[i] += b.v[i] * h; if (Math.abs(b.o[i]) + Math.abs(b.v[i]) > 0.4) ramai = true; else b.o[i] = b.v[i] = 0;
    }
    for (const q of this.potong) {
      // Selama bentuknya masih jauh dari tujuan, tepinya tetap dilunakkan supaya tidak pernah terlihat bergerigi.
      let mx = 0, my = 0, beda = 0; for (let i = 0; i < N; i++) { mx += q.p[i * 2] - q.t[i * 2]; my += q.p[i * 2 + 1] - q.t[i * 2 + 1]; } mx /= N; my /= N;
      for (let i = 0; i < N; i++) beda += Math.hypot(q.p[i * 2] - q.t[i * 2] - mx, q.p[i * 2 + 1] - q.t[i * 2 + 1] - my);
      const uk = kotak(q.t), sisa = jepit((beda / N / Math.max(24, Math.min(uk.w, uk.h))) * 4 - 0.12);
      const cair = this.diam ? 0 : this.kini < q.cairSampai ? 1 : sisa; q.cair += (cair - q.cair) * (1 - Math.exp(-(cair > q.cair ? 13 : 6) * dt)); if (q.cair > 0.004) ramai = true; else q.cair = 0;
      for (let s = 0; s < n && !this.diam; s++) for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
        const j = i * 2 + c; if (q.jeda[i] > this.kini) { ramai = true; continue; }
        const o = q.p[j] - q.t[j], a = ((i + N - 1) % N) * 2 + c, b = ((i + 1) % N) * 2 + c, oa = q.p[a] - q.t[a], ob = q.p[b] - q.t[b];
        q.v[j] += (-PEGAS * o - q.redam * q.v[j] + IKAT * jepit(oa + ob - 2 * o, -40, 40)) * h; q.p[j] += q.v[j] * h;
      }
      let gx = 0, gy = 0;
      for (let i = 0; i < N; i++) { const x = q.p[i * 2] - q.t[i * 2], y = q.p[i * 2 + 1] - q.t[i * 2 + 1]; gx += x; gy += y; if (Math.abs(x) + Math.abs(y) > 0.15 || Math.abs(q.v[i * 2]) + Math.abs(q.v[i * 2 + 1]) > 3) ramai = true; }
      for (let i = 0; i < 3; i++) { const d = q.wt[i] - q.w[i]; if (Math.abs(d) > 0.6 && !this.diam) { q.w[i] += d * (1 - Math.exp(-14 * dt)); ramai = true; } else q.w[i] = q.wt[i]; }
      const siap = q.isi && this.babak[this.aktif]?.el.classList.contains('hadir'), g = siap && Math.hypot(gx, gy) / N > 0.3 ? `translate(${(gx / N).toFixed(1)}px,${(gy / N).toFixed(1)}px)` : '';
      if (q.isi && g !== q.geser) { q.isi.style.transform = g; q.geser = g; }
    }
    if (this.singgah) ramai = true;
    if (!ramai) for (const q of this.potong) { q.p.set(q.t); q.v.fill(0); q.cair = 0; }
    this.gambar(); this.raf = 0; if (ramai) { const l = this.lalu; this.bangun(); this.lalu = l; }
  }

  /** Bentuk yang digambar: titik asli, dilunakkan dan diberi riak sesuai seberapa cair potongannya. */
  private cairkan(q: Potong) {
    const d = q.d, p = q.p; d.set(p); if (!q.cair) return;
    const bantu = new Float32Array(N * 2), L = q.cair * q.cair * (3 - 2 * q.cair);
    for (let u = 0; u < 2; u++) {
      for (let c = 0; c < 2; c++) { let j = 0; for (let i = -LUNAK; i <= LUNAK; i++) j += d[((i + N) % N) * 2 + c]; for (let i = 0; i < N; i++) { bantu[i * 2 + c] = j / (LUNAK * 2 + 1); j += d[((i + LUNAK + 1) % N) * 2 + c] - d[((i - LUNAK + N) % N) * 2 + c]; } }
      d.set(bantu);
    }
    const k = kotak(p), A = Math.min(k.w, k.h, 420) * RIAK * L;
    for (let i = 0; i < N; i++) {
      const a = ((i + N - 2) % N) * 2, b = ((i + 2) % N) * 2, tx = bantu[b] - bantu[a], ty = bantu[b + 1] - bantu[a + 1], n = Math.hypot(tx, ty) || 1, s = (i / N) * Math.PI * 2;
      const r = A * (Math.sin(s * 3 + this.kini * 11) + 0.6 * Math.sin(s * 5 - this.kini * 8));
      d[i * 2] = p[i * 2] + (bantu[i * 2] - p[i * 2]) * L + (ty / n) * r; d[i * 2 + 1] = p[i * 2 + 1] + (bantu[i * 2 + 1] - p[i * 2 + 1]) * L - (tx / n) * r;
    }
  }

  private gambar() {
    // Kanvas menempel di halaman, bukan di layar, jadi potongan tidak pernah tertinggal dari teksnya saat digulir.
    const y = scrollY - this.puncak, tengah = this.jangkar + this.tinggi / 2 - this.H / 2;
    if (Math.abs(y - tengah) > this.H * 0.4) { this.jangkar = Math.round(jepit(y + this.H / 2 - this.tinggi / 2, 0, Math.max(0, this.akar.offsetHeight - this.tinggi))); this.kanvas.style.transform = `translateY(${this.jangkar}px)`; }
    const g = this.g, Q = this.Q; g.setTransform(Q, 0, 0, Q, 0, -this.jangkar * Q); g.clearRect(0, this.jangkar, this.W, this.tinggi);
    for (const b of this.batas) {
      if (b.y < this.jangkar - 90 || b.y > this.jangkar + this.tinggi + 90 || !b.o.some(Boolean)) continue;
      const X = (i: number) => (i / 12) * this.W, naik = b.o[6] > 0;
      g.fillStyle = `rgb(${(naik ? b.bawah : b.atas).join()})`; g.beginPath(); g.moveTo(0, b.y);
      for (let i = 1; i < 12; i++) g.quadraticCurveTo(X(i), b.y - jepit(b.o[i], -90, 90), (X(i) + X(i + 1)) / 2, b.y - jepit((b.o[i] + b.o[i + 1]) / 2, -90, 90));
      g.lineTo(this.W, b.y); g.closePath(); g.fill();
    }
    for (const q of this.potong) { const k = kotak(q.p); if (k.w < 8 || k.h < 8) continue; g.fillStyle = `rgb(${q.w.map(Math.round).join()})`; this.cairkan(q); g.beginPath(); g.moveTo(q.d[0], q.d[1]); for (let i = 1; i < N; i++) g.lineTo(q.d[i * 2], q.d[i * 2 + 1]); g.closePath(); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 1; g.stroke(); } // garis tipis menutup sambungan lubang huruf A
  }
}
