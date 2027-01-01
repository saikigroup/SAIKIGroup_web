import { ANGKA, KAIN, TITIK, UKURAN, susun, type NamaPose } from './pose';

/** Empat cahaya menurut jam Jakarta. `tanah` harus sama dengan --tanah di situs.css. */
export type Waktu = 'pagi' | 'siang' | 'sore' | 'malam';
type Cahaya = { tanah: string; surya: [number, number, number]; arah: [number, number, number]; langit: [number, number, number]; teduh: number };
export const CAHAYA: Record<Waktu, Cahaya> = {
  pagi: { tanah: '#cfe3e6', surya: [1.12, 1.02, 0.9], arah: [-0.8, 0.5, 0.75], langit: [0.5, 0.58, 0.64], teduh: 0.5 },
  siang: { tanah: '#e4e9e2', surya: [1.1, 1.08, 1.02], arah: [-0.32, 0.75, 0.9], langit: [0.56, 0.6, 0.62], teduh: 0.46 },
  sore: { tanah: '#f2bf9b', surya: [1.22, 0.96, 0.74], arah: [0.85, 0.42, 0.72], langit: [0.56, 0.46, 0.5], teduh: 0.5 },
  malam: { tanah: '#0b2529', surya: [0.98, 1.04, 1.1], arah: [-0.5, 0.7, 0.72], langit: [0.3, 0.4, 0.44], teduh: 0.6 },
};

/** Benang lungsin tiap kain: [warna, tebal]. Urutannya dicerminkan seperti lurik. */
type Benang = [string, number][];
const LURIK: Benang[] = [
  [['#0a3b3b', 3], ['#0f9c8f', 7], ['#e9f3e6', 1], ['#0f9c8f', 3], ['#0a3b3b', 1], ['#0f9c8f', 9], ['#ffc247', 1.4], ['#0f9c8f', 4]],
  [['#7d1524', 3], ['#f4502f', 9], ['#ffb9a8', 1], ['#f4502f', 2], ['#ffb9a8', 1], ['#f4502f', 7], ['#7d1524', 2], ['#f4502f', 3]],
  [['#102a2e', 3], ['#f4f1e4', 4], ['#102a2e', 1], ['#f4f1e4', 2], ['#102a2e', 2.4], ['#f4f1e4', 5], ['#0f9c8f', 1.2], ['#f4f1e4', 3]],
  [['#f4502f', 2], ['#ffc247', 8], ['#fff3cf', 1.6], ['#ffc247', 3], ['#a8480f', 1], ['#ffc247', 7], ['#f4502f', 1.4], ['#ffc247', 2]],
  [['#a9dcea', 2], ['#12343b', 6], ['#a9dcea', 1], ['#12343b', 2], ['#f4502f', 1], ['#12343b', 7], ['#a9dcea', 3], ['#12343b', 2]],
];

const UMUM = `#version 300 es
precision highp float;
uniform vec3 uSurya,uLangit,uTanah,uArah;uniform mat3 uBasis;uniform float uAspek,uTeduh;
`;
const LENGKUNG = `${UMUM}
uniform vec4 uP[${TITIK}];uniform vec3 uA[${TITIK}];uniform float uT,uOmbak,uId;
in vec2 aUV;
vec3 lengkung(vec2 q){
  float s=clamp(q.x,0.,.99999)*float(${TITIK - 3});int i=int(s);float f=s-float(i),g=1.-f;
  vec4 w=vec4(g*g*g,3.*f*f*f-6.*f*f+4.,-3.*f*f*f+3.*f*f+3.*f+1.,f*f*f)/6.;
  vec4 d=vec4(-g*g,3.*f*f-4.*f,-3.*f*f+2.*f+1.,f*f)*.5;
  vec4 p=uP[i]*w.x+uP[i+1]*w.y+uP[i+2]*w.z+uP[i+3]*w.w;
  vec3 t=normalize(uP[i].xyz*d.x+uP[i+1].xyz*d.y+uP[i+2].xyz*d.z+uP[i+3].xyz*d.w+vec3(1e-5,0,0));
  vec3 sisi=uA[i]*w.x+uA[i+1]*w.y+uA[i+2]*w.z+uA[i+3]*w.w;
  sisi=normalize(sisi-t*dot(sisi,t)+vec3(0,0,1e-5));vec3 muka=cross(sisi,t);
  float a=.16*uOmbak*sin(q.x*7.-uT*.55+uId*1.7),c=cos(a),n=sin(a);
  vec3 ss=sisi;sisi=ss*c+muka*n;muka=muka*c-ss*n;
  float r=sin(q.x*15.-uT*.8+q.y*1.1+uId*2.1)*.2+sin(q.x*31.+uT*.5+q.y*2.3+uId)*.07;
  return p.xyz+sisi*q.y*p.w+muka*p.w*(uOmbak*r-.16*q.y*q.y);
}
vec4 layar(vec3 p){float k=1./(1.-p.z*.16);return vec4(p.x*k/uAspek,p.y*k,-p.z*.3,1);}
vec3 peta(vec3 p){vec3 q=uBasis*p;return vec3(q.xy/(1.5*max(uAspek,1.)+.5),-q.z*.25)*.5+.5;}
`;
const V_KAIN = `${LENGKUNG}
out vec3 vN,vT,vS;out vec2 vUV;out float vH;
void main(){
  float e=.004;vec3 p=lengkung(aUV);
  float mu=aUV.x>.99?-1.:1.,mv=aUV.y>.9?-1.:1.;
  vec3 du=(lengkung(aUV+vec2(e*mu,0))-p)*mu,dv=(lengkung(aUV+vec2(0,.05*mv))-p)*mv;
  vT=normalize(du);vN=normalize(cross(dv,du));vUV=aUV;vH=p.z;
  vS=peta(p+vN*sign(dot(vN,uArah))*.018);gl_Position=layar(p);
}`;
const V_BAYANG = `${LENGKUNG}
out vec2 vUV;
void main(){vUV=aUV;gl_Position=vec4(peta(lengkung(aUV))*2.-1.,1);}`;
const RUMBAI = `
void rumbai(vec2 q){float u=min(q.x,1.-q.x);if(u<.014&&fract(q.y*17.)>.52+u*20.)discard;}`;
const F_BAYANG = `#version 300 es
precision mediump float;in vec2 vUV;${RUMBAI}
void main(){rumbai(vUV);}`;
const WARNA = `
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 tampil(vec3 c){return pow(clamp(c,0.,1.),vec3(1./2.2));}`;
const F_KAIN = `${UMUM}precision highp sampler2DShadow;
uniform sampler2D uLurik;uniform sampler2DShadow uBayang;
in vec3 vN,vT,vS;in vec2 vUV;in float vH;out vec4 o;${WARNA}${RUMBAI}
void main(){
  rumbai(vUV);
  vec3 n=normalize(vN);if(n.z<0.)n=-n;vec3 t=normalize(vT),l=uArah;
  float sh=0.;for(int i=0;i<9;i++)sh+=texture(uBayang,vS+vec3(float(i%3-1),float(i/3-1),0)*.0026);sh/=9.;
  vec3 b=lin(texture(uLurik,vec2(vUV.y*.5+.5,.5)).rgb);
  float f=vUV.x*760.,h=1.-smoothstep(.2,.9,fwidth(f));
  float g=vUV.y*90.,hg=1.-smoothstep(.2,.9,fwidth(g));
  b*=1.+.1*h*hg*sin(f*3.1416)*sin(g*3.1416);
  float nl=dot(n,l),lurus=max((nl+.28)/1.28,0.);
  vec3 c=b*(uLangit*(.62+.38*n.y)+uSurya*lurus*mix(.16,1.,sh));
  c+=b*uSurya*.22*max(-nl,0.);
  vec3 hv=normalize(l+vec3(0,0,1));float th=dot(t,hv);
  c+=uSurya*pow(max(1.-th*th,0.),30.)*max(nl,0.)*sh*(.05+.2*b);
  c+=(uLangit*.35+b*.4)*pow(1.-n.z,3.)*.5;
  c*=mix(.8,1.,smoothstep(-.5,.25,vH));
  o=vec4(tampil(c),1);
}`;
const V_TANAH = `#version 300 es
in vec2 aUV;out vec2 vP;void main(){vP=aUV;gl_Position=vec4(aUV,.999,1);}`;
const F_TANAH = `${UMUM}precision highp sampler2DShadow;
uniform sampler2DShadow uBayang;in vec2 vP;out vec4 o;${WARNA}
void main(){
  vec3 p=vec3(vP.x*uAspek,vP.y,0)*1.12;p.z=-.75;
  vec3 q=uBasis*p;q=vec3(q.xy/(1.5*max(uAspek,1.)+.5),-q.z*.25)*.5+.5;
  float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283,sh=0.;
  for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.)*.03,w=a+float(i)*2.39996;sh+=texture(uBayang,q+vec3(cos(w)*r,sin(w)*r,0));}
  sh/=16.;
  vec3 c=lin(uTanah);
  c=mix(c*mix(vec3(1),uLangit,uTeduh),c,sh);
  o=vec4(tampil(c)+(a/6.283-.5)/255.,1);
}`;

const rgb = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
const normal = (v: number[]) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const silang = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const lunak = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4);

export type Tempat = 'kanan' | 'tengah' | 'atas' | 'penuh' | 'sudut';
const RUAS = 220, LAJUR = 10;

export class MesinKain {
  private gl: WebGL2RenderingContext;
  private prog: Record<'kain' | 'bayang' | 'tanah', { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }>;
  private vao: WebGLVertexArrayObject;
  private layarVao: WebGLVertexArrayObject;
  private lurik: WebGLTexture[];
  private peta: WebGLTexture;
  private fbo: WebGLFramebuffer;
  private ukuranPeta: number;
  private dari: Float32Array; private ke: Float32Array; private kini: Float32Array;
  private dorong = new Float32Array(KAIN * TITIK * 3);
  private laju = new Float32Array(KAIN * TITIK * 3);
  private mulai = -1e9; private lama = 1500;
  private pose: NamaPose = 'alir'; private tempat: Tempat = 'tengah';
  private cahayaDari = CAHAYA.siang; private cahayaKe = CAHAYA.siang; private cahayaMulai = -1e9;
  private aspek = 1; private tinggi = 1; private t = 0; private akhir = 0; private raf = 0;
  private kursor = { x: 9, y: 9, vx: 0, vy: 0 };
  private angin = 0;
  private jalan = false; private tampak = true;
  private skala = 1; private lambat = 0;

  constructor(private canvas: HTMLCanvasElement, private diam: boolean) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 tidak tersedia');
    this.gl = gl;
    this.prog = { kain: this.program(V_KAIN, F_KAIN), bayang: this.program(V_BAYANG, F_BAYANG), tanah: this.program(V_TANAH, F_TANAH) };
    const titik: number[] = [], urut: number[] = [];
    for (let i = 0; i <= RUAS; i++) for (let j = 0; j <= LAJUR; j++) titik.push(i / RUAS, (j / LAJUR) * 2 - 1);
    for (let i = 0; i < RUAS; i++) for (let j = 0; j < LAJUR; j++) {
      const a = i * (LAJUR + 1) + j, b = a + LAJUR + 1;
      urut.push(a, b, a + 1, a + 1, b, b + 1);
    }
    this.vao = this.susunan(new Float32Array(titik), new Uint16Array(urut));
    this.layarVao = this.susunan(new Float32Array([-1, -1, 3, -1, -1, 3]));
    this.lurik = LURIK.map((b) => this.tenun(b));
    this.ukuranPeta = Math.min(innerWidth, innerHeight) < 700 ? 1024 : 1536;
    this.peta = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.peta);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.ukuranPeta, this.ukuranPeta);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.peta, 0);
    gl.drawBuffers([gl.NONE]);
    gl.enable(gl.DEPTH_TEST);
    this.ukur();
    this.ke = this.sasaran(); this.dari = this.ke.slice(); this.kini = this.ke.slice();
  }

  private program(v: string, f: string) {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [jenis, isi] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
      const s = gl.createShader(jenis)!;
      gl.shaderSource(s, isi); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    }
    gl.bindAttribLocation(p, 0, 'aUV');
    gl.linkProgram(p);
    const u: Record<string, WebGLUniformLocation | null> = {};
    for (const n of ['uP', 'uA', 'uT', 'uOmbak', 'uId', 'uAspek', 'uSurya', 'uLangit', 'uTanah', 'uArah', 'uBasis', 'uTeduh', 'uLurik', 'uBayang']) u[n] = gl.getUniformLocation(p, n);
    return { p, u };
  }
  private susunan(titik: Float32Array, urut?: Uint16Array) {
    const gl = this.gl, v = gl.createVertexArray()!;
    gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, titik, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    if (urut) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, urut, gl.STATIC_DRAW); }
    gl.bindVertexArray(null);
    return v;
  }
  private tenun(benang: Benang) {
    const gl = this.gl, N = 1024, c = document.createElement('canvas');
    c.width = N; c.height = 1;
    const x = c.getContext('2d')!, semua = [...benang, ...benang.slice(0, -1).reverse()];
    const total = semua.reduce((s, b) => s + b[1], 0);
    let p = 0;
    for (const [warna, tebal] of semua) { x.fillStyle = warna; x.fillRect(p, 0, (tebal / total) * N + 1, 1); p += (tebal / total) * N; }
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    const an = gl.getExtension('EXT_texture_filter_anisotropic');
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return t;
  }

  /** Letak pose di layar: pas di ruang kosong, tidak menabrak judul. */
  private sasaran() {
    const [w, h] = UKURAN[this.pose], A = this.aspek, tegak = A < 0.85;
    if (this.tempat === 'penuh') return susun(this.pose, 0, 0, Math.max((A / w) * 0.98, 1 / h));
    const muat = (lebar: number, tinggi: number) => Math.min(lebar / w, tinggi / h);
    if (this.tempat === 'tengah') return susun(this.pose, 0, tegak ? 0.2 : 0.16, muat(A * 0.94, tegak ? 0.6 : 0.72));
    if (tegak) return susun(this.pose, 0, 0.4, muat(A * 0.92, 0.46));
    if (this.tempat === 'sudut') return susun(this.pose, -A * 0.6, -0.42, muat(A * 0.36, 0.5));
    if (this.tempat === 'atas') return susun(this.pose, 0, 0.32, muat(A * 0.92, 0.58));
    return susun(this.pose, A * 0.5, -0.02, muat(A * 0.46, 0.86));
  }

  /** Balik sisi kain yang berlawanan, supaya kain tidak menciut di tengah jalan. Lurik simetris, jadi tak terlihat. */
  private searah(ke: Float32Array) {
    for (let k = 0; k < KAIN; k++) {
      let sama = 0;
      for (let i = 0; i < TITIK; i++) { const o = (k * TITIK + i) * ANGKA; for (let j = 4; j < 7; j++) sama += this.kini[o + j] * ke[o + j]; }
      if (sama < 0) for (let i = 0; i < TITIK; i++) { const o = (k * TITIK + i) * ANGKA; for (let j = 4; j < 7; j++) ke[o + j] *= -1; }
    }
    return ke;
  }

  ubah(pose: NamaPose, tempat: Tempat = 'kanan', lama = 1500) {
    if (pose === this.pose && tempat === this.tempat) return;
    this.pose = pose; this.tempat = tempat;
    this.dari.set(this.kini); this.ke = this.searah(this.sasaran());
    this.lama = this.diam ? 1 : lama; this.mulai = performance.now();
    this.bangun();
  }
  cahaya(w: Waktu, langsung = false) {
    this.cahayaDari = this.campurCahaya(performance.now()); this.cahayaKe = CAHAYA[w];
    this.cahayaMulai = langsung || this.diam ? -1e9 : performance.now();
    this.bangun();
  }
  private campurCahaya(now: number): Cahaya {
    const t = Math.min(1, (now - this.cahayaMulai) / 900), a = this.cahayaDari, b = this.cahayaKe;
    if (t >= 1) return b;
    const m = (p: number[], q: number[]) => p.map((x, i) => x + (q[i] - x) * t) as [number, number, number];
    const c = m(rgb(a.tanah), rgb(b.tanah)).map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
    return { tanah: '#' + c, surya: m(a.surya, b.surya), arah: m(a.arah, b.arah), langit: m(a.langit, b.langit), teduh: a.teduh + (b.teduh - a.teduh) * t };
  }
  sentuh(px: number, py: number, dx: number, dy: number) {
    const k = 2 / this.tinggi;
    this.kursor.x = (px - innerWidth / 2) * k; this.kursor.y = (innerHeight / 2 - py) * k;
    this.kursor.vx += dx * k; this.kursor.vy -= dy * k;
    this.bangun();
  }
  gulir(dy: number) { this.angin = Math.max(-1, Math.min(1, this.angin + dy * 0.0012)); this.bangun(); }
  ukur() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.aspek = w / h; this.tinggi = h;
    const dpr = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.75) * this.skala;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
    if (this.ke) { this.ke = this.searah(this.sasaran()); if (performance.now() - this.mulai > this.lama) this.dari.set(this.ke); this.bangun(); }
  }
  lihat(ya: boolean) { this.tampak = ya; if (ya) this.bangun(); }
  private bangun() { if (!this.jalan && this.tampak) { this.jalan = true; this.akhir = performance.now(); this.raf = requestAnimationFrame(this.bingkai); } }

  private bingkai = (now: number) => {
    const ms = now - this.akhir, dt = Math.min(0.04, Math.max(0.001, ms / 1000));
    this.akhir = now;
    if (!this.diam) this.t += dt * (1 + Math.abs(this.angin) * 1.5);
    // Turunkan resolusi bila perangkat tidak sanggup, sekali saja per tahap.
    if (!this.diam && ms < 200) { this.lambat = this.lambat * 0.95 + ms * 0.05; if (this.lambat > 27 && this.skala > 0.7) { this.skala -= 0.2; this.lambat = 0; this.ukur(); } }
    const p = (now - this.mulai) / this.lama, { kini, dari, ke, dorong, laju, kursor } = this;
    const kx = kursor.vx, ky = kursor.vy; kursor.vx *= 0.8; kursor.vy *= 0.8;
    const redam = Math.exp(-3.4 * dt);
    for (let k = 0, o = 0, d = 0; k < KAIN; k++) for (let i = 0; i < TITIK; i++, o += ANGKA, d += 3) {
      // Ujung kain menyusul pangkalnya, jadi perpindahan terasa seperti ditarik.
      const s = i / (TITIK - 1), e = lunak(Math.min(1, Math.max(0, p * 1.5 - s * 0.3 - k * 0.05)));
      const kembung = Math.sin(e * Math.PI);
      for (let j = 0; j < ANGKA; j++) kini[o + j] = dari[o + j] + (ke[o + j] - dari[o + j]) * e;
      kini[o + 2] += kembung * 0.3 * Math.sin(s * 5 + k); kini[o + 6] += kembung * 0.7 * Math.sin(s * 6 + k * 1.3);
      if (this.diam) continue;
      const jx = kini[o] - kursor.x, jy = kini[o + 1] - kursor.y, g = Math.exp(-(jx * jx + jy * jy) * 7);
      laju[d] += g * kx * 5 - dorong[d] * 26 * dt; laju[d + 1] += g * ky * 5 - dorong[d + 1] * 26 * dt + this.angin * 0.5 * dt * Math.sin(s * 4 + k);
      laju[d + 2] += g * Math.hypot(kx, ky) * 4 - dorong[d + 2] * 26 * dt;
      for (let j = 0; j < 3; j++) { laju[d + j] *= redam; dorong[d + j] += laju[d + j] * dt; dorong[d + j] = Math.max(-0.5, Math.min(0.5, dorong[d + j])); kini[o + j] += dorong[d + j]; }
    }
    this.angin *= Math.exp(-2.5 * dt);
    this.gambar(now);
    // `kini` dipakai lagi sebagai awal perpindahan, jadi dorongan ikut terbawa.
    const selesai = p >= 1.6 && now - this.cahayaMulai > 900;
    if (this.tampak && !(this.diam && selesai)) this.raf = requestAnimationFrame(this.bingkai); else this.jalan = false;
  };

  private gambar(now: number) {
    const gl = this.gl, c = this.campurCahaya(now), l = normal(c.arah), x = normal(silang([0, 1, 0], l)), y = silang(l, x);
    const basis = [x[0], y[0], l[0], x[1], y[1], l[1], x[2], y[2], l[2]];
    const pakai = (n: 'kain' | 'bayang' | 'tanah') => {
      const { p, u } = this.prog[n];
      gl.useProgram(p);
      gl.uniform1f(u.uAspek, this.aspek); gl.uniform3fv(u.uSurya, c.surya); gl.uniform3fv(u.uLangit, c.langit); gl.uniform3fv(u.uTanah, rgb(c.tanah));
      gl.uniform3fv(u.uArah, l); gl.uniformMatrix3fv(u.uBasis, false, basis); gl.uniform1f(u.uTeduh, c.teduh);
      gl.uniform1i(u.uLurik, 0); gl.uniform1i(u.uBayang, 1); gl.uniform1f(u.uT, this.t); gl.uniform1f(u.uOmbak, 1 + Math.abs(this.angin) * 0.8);
      return u;
    };
    const kain = (u: Record<string, WebGLUniformLocation | null>) => {
      gl.bindVertexArray(this.vao);
      const P = new Float32Array(TITIK * 4), A = new Float32Array(TITIK * 3);
      for (let k = 0; k < KAIN; k++) {
        for (let i = 0; i < TITIK; i++) { const o = (k * TITIK + i) * ANGKA; P.set(this.kini.subarray(o, o + 4), i * 4); A.set(this.kini.subarray(o + 4, o + 7), i * 3); }
        gl.uniform4fv(u.uP, P); gl.uniform3fv(u.uA, A); gl.uniform1f(u.uId, k);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.lurik[k]);
        gl.drawElements(gl.TRIANGLES, RUAS * LAJUR * 6, gl.UNSIGNED_SHORT, 0);
      }
    };
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, this.ukuranPeta, this.ukuranPeta);
    gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    kain(pakai('bayang'));
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.peta);
    kain(pakai('kain'));
    pakai('tanah'); gl.bindVertexArray(this.layarVao); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  tutup() { cancelAnimationFrame(this.raf); this.tampak = false; this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
