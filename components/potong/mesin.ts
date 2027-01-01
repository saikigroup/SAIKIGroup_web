/**
 * Mesin lima potong.
 *
 * Tiap bagian halaman (`[data-babak]`) menyediakan lima tempat (`[data-p="0".."4"]`) yang tata letaknya diatur CSS.
 * Lima potong yang sama melompat dari satu bagian ke bagian berikutnya dan mengisi kelima tempat itu.
 * Setiap titik di tepi potongan punya pegas sendiri, jadi potongannya melar, memantul, dan bisa didorong.
 * Selama bergerak potongannya mencair: sudutnya melunak dan tepinya beriak, lalu mengeras lagi saat sampai.
 *
 * Yang bergerak cuma potongannya. Teks tetap HTML biasa dan selalu terbaca, juga tanpa JavaScript.
 */
const N = 140; // jumlah titik per potong
const PEGAS = 150, REDAM = 12.5, IKAT = 420; // kekakuan, redaman, dan ikatan antartitik
const SUSUL = 0.05, SERET = 0.15; // jeda antarpotong dan jeda ujung belakang (detik)
const LUNAK = 11, RIAK = 0.035; // seberapa bulat saat mencair, dan tinggi riaknya dibanding ukuran potongan
const AMBANG = 1.25; // bagian berikutnya menang kalau tempatnya x 1,25 lebih banyak terlihat daripada bagian sekarang

type Warna = [number, number, number];
type Potong = { p: Float32Array; v: Float32Array; t: Float32Array; jeda: Float32Array; w: Warna; wt: Warna; isi: HTMLElement | null; geser: string; cair: number; cairSampai: number; d: Float32Array };
type Babak = { el: HTMLElement; tempat: HTMLElement[]; atas: number; bawah: number; bebas: boolean };

const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const warna = (s: string): Warna => { const h = s.trim().replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0) as Warna; };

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
  private g: CanvasRenderingContext2D; private babak: Babak[]; private potong: Potong[] = [];
  private aktif = -1; private raf = 0; private lalu = 0; private kini = 0; private W = 0; private H = 0; private tinggi = 0; private puncak = 0; private jangkar = -1e9; private Q = 1;
  private gulirLalu = 0; private jari: [number, number] | null = null; private jeda = 0; private hening = 0; private pembatal = new AbortController(); private amati: ResizeObserver;
  private bentuk = new Map<string, number[][]>();

  constructor(private akar: HTMLElement, private kanvas: HTMLCanvasElement, private diam: boolean) {
    const g = kanvas.getContext('2d'); if (!g) throw new Error('tanpa kanvas'); this.g = g;
    this.babak = [...akar.querySelectorAll<HTMLElement>('[data-babak]')].map((el) => ({ el, tempat: tempat(el), atas: 0, bawah: 0, bebas: el.hasAttribute('data-bebas') }));
    const s = { signal: this.pembatal.signal, passive: true } as const;
    addEventListener('scroll', () => this.gulir(), s);
    addEventListener('pointermove', (e) => this.dorong(e), s);
    addEventListener('pointerdown', (e) => { this.jari = null; this.hentak(e.pageX, e.pageY); }, s);
    document.addEventListener('visibilitychange', () => this.bangun(), s);
    akar.addEventListener('pointerover', (e) => this.melar(e.target as Element), s);
    akar.addEventListener('focusin', (e) => this.melar(e.target as Element), s);
    akar.addEventListener('click', (e) => this.klik(e), { signal: this.pembatal.signal });
    this.amati = new ResizeObserver(() => this.ukur()); this.amati.observe(akar);
    new MutationObserver(() => { this.cat(); this.bangun(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-waktu'] });
    this.ukur(); document.fonts?.ready.then(() => this.ukur());
  }

  tutup() { this.pembatal.abort(); this.amati.disconnect(); cancelAnimationFrame(this.raf); clearTimeout(this.jeda); clearInterval(this.hening); }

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
    if (this.aktif < 0) { this.aktif = this.cari(); this.mulai(); } else this.tuju(false);
    this.pilih(); this.kepala(); this.bangun();
  }

  /** Garis tepi satu tempat, dalam koordinat halaman. */
  private garis(e: HTMLElement): number[][] {
    const r = e.getBoundingClientRect(), x = r.left, y = r.top + scrollY - this.puncak, svg = e.querySelector<SVGSVGElement>(':scope > svg.garis');
    if (!svg) return [[x, y], [x + r.width, y], [x + r.width, y + r.height], [x, y + r.height]];
    const d = svg.querySelector('path')!.getAttribute('d')!, kb = svg.viewBox.baseVal; let titik = this.bentuk.get(d);
    if (!titik) {
      if (/[a-zA-Z]/.test(d.replace(/[MLZ]/g, ''))) { const p = svg.querySelector('path')!, L = p.getTotalLength(); titik = Array.from({ length: N }, (_, i) => { const q = p.getPointAtLength((L * i) / N); return [q.x, q.y]; }); }
      else { const a = d.match(/-?[\d.]+/g)!.map(Number); titik = []; for (let i = 0; i < a.length; i += 2) titik.push([a[i], a[i + 1]]); }
      this.bentuk.set(d, titik);
    }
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
      return { p, v: new Float32Array(N * 2), t, jeda: new Float32Array(N), w: [0, 0, 0], wt: [0, 0, 0], isi: null, geser: '', cair: this.diam ? 0 : 1, cairSampai: this.kini + 0.45 + ke * 0.07, d: p.slice() } as Potong;
    });
    this.cat(); for (const q of this.potong) q.w = [...q.wt];
    this.potong.forEach((q, k) => { for (let i = 0; i < N; i++) q.jeda[i] = this.kini + 0.1 + k * 0.07; });
    this.hadir(0);
  }

  /** Warna potongan mengikuti `--isi` di tempatnya. */
  private cat() { this.babak[this.aktif]?.tempat.forEach((e, k) => { const q = this.potong[k]; if (q) { q.wt = warna(getComputedStyle(e).getPropertyValue('--isi')); q.isi = e.querySelector<HTMLElement>(':scope > .dalam'); } }); }

  private hadir(ms: number) {
    clearTimeout(this.jeda);
    const b = this.babak[this.aktif]; for (const x of this.babak) if (x !== b) x.el.classList.remove('hadir');
    this.jeda = window.setTimeout(() => b.el.classList.add('hadir'), this.diam ? 0 : ms);
  }

  private tuju(lompat: boolean) {
    const b = this.babak[this.aktif];
    b.tempat.forEach((e, k) => {
      const q = this.potong[k], t = jajarkan(ratakan(this.garis(e)), q.t), a = kotak(q.p), z = kotak(t); q.t = t;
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
    const i = this.cari(); if (i === this.aktif) return;
    for (const q of this.potong) { if (q.isi) q.isi.style.transform = ''; q.geser = ''; }
    this.aktif = i; this.tuju(true); this.hadir(430);
  }

  private gulir() {
    const dy = scrollY - this.gulirLalu; this.gulirLalu = scrollY; this.pilih(); this.kepala();
    // Potongan besar tanpa teks ikut tertarik saat halaman digulir.
    if (!this.diam && this.babak[this.aktif].bebas) for (const q of this.potong) { const k = kotak(q.p); for (let i = 0; i < N; i++) q.v[i * 2 + 1] += jepit(dy, -60, 60) * 3.2 * ((q.p[i * 2 + 1] - k.y) / k.h + 0.5); }
    this.bangun();
  }

  /** Kepala halaman memakai warna bagian yang sedang lewat di bawahnya. */
  private kepala() {
    const y = scrollY + 64; let b = this.babak[0].el;
    for (const x of this.babak) if (x.el.getBoundingClientRect().top + scrollY <= y) b = x.el;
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
    if (sendiri) clearInterval(this.hening);
    if (p.classList.contains('lebar')) return;
    w.querySelectorAll('.lebar').forEach((x) => x.classList.remove('lebar')); p.classList.add('lebar'); this.segarkan(w);
  }
  /** Selama belum disentuh, huruf di layar pertama bergantian melebar. */
  hidup() {
    if (this.diam) return; let k = 0; const b = this.babak[0];
    this.hening = window.setInterval(() => { if (this.aktif === 0 && !document.hidden) this.melar(b.tempat[[1, 3, 0, 4, 2][k++ % 5]], false); }, 1900);
  }
  private segarkan(e: Element) { if (this.babak[this.aktif].el.contains(e)) { this.tuju(false); this.bangun(); } }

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

  /* Gambar */
  private bangun() { if (!this.raf && !document.hidden) { this.lalu = performance.now(); this.raf = requestAnimationFrame((t) => this.bingkai(t)); } }

  private bingkai(t: number) {
    const dt = jepit((t - this.lalu) / 1000, 0.001, 0.034); this.lalu = t; this.kini += dt; let ramai = false;
    const n = Math.max(1, Math.round(dt * 120)), h = dt / n;
    for (const q of this.potong) {
      const cair = !this.diam && this.kini < q.cairSampai ? 1 : 0; q.cair += (cair - q.cair) * (1 - Math.exp(-(cair ? 13 : 4.6) * dt)); if (q.cair > 0.004) ramai = true; else q.cair = 0;
      for (let s = 0; s < n && !this.diam; s++) for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
        const j = i * 2 + c; if (q.jeda[i] > this.kini) { ramai = true; continue; }
        const o = q.p[j] - q.t[j], a = ((i + N - 1) % N) * 2 + c, b = ((i + 1) % N) * 2 + c, oa = q.p[a] - q.t[a], ob = q.p[b] - q.t[b];
        q.v[j] += (-PEGAS * o - REDAM * q.v[j] + IKAT * jepit(oa + ob - 2 * o, -40, 40)) * h; q.p[j] += q.v[j] * h;
      }
      let gx = 0, gy = 0;
      for (let i = 0; i < N; i++) { const x = q.p[i * 2] - q.t[i * 2], y = q.p[i * 2 + 1] - q.t[i * 2 + 1]; gx += x; gy += y; if (Math.abs(x) + Math.abs(y) > 0.15 || Math.abs(q.v[i * 2]) + Math.abs(q.v[i * 2 + 1]) > 3) ramai = true; }
      for (let i = 0; i < 3; i++) { const d = q.wt[i] - q.w[i]; if (Math.abs(d) > 0.6 && !this.diam) { q.w[i] += d * (1 - Math.exp(-14 * dt)); ramai = true; } else q.w[i] = q.wt[i]; }
      const siap = q.isi && this.babak[this.aktif].el.classList.contains('hadir'), g = siap && Math.hypot(gx, gy) / N > 0.3 ? `translate(${(gx / N).toFixed(1)}px,${(gy / N).toFixed(1)}px)` : '';
      if (q.isi && g !== q.geser) { q.isi.style.transform = g; q.geser = g; }
    }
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
    for (const q of this.potong) { g.fillStyle = `rgb(${q.w.map(Math.round).join()})`; this.cairkan(q); g.beginPath(); g.moveTo(q.d[0], q.d[1]); for (let i = 1; i < N; i++) g.lineTo(q.d[i * 2], q.d[i * 2 + 1]); g.closePath(); g.fill(); }
  }
}
