import { POSE, type NamaPose } from './pose';

/**
 * Ruangan jarum: satu ruangan lima sisi yang seluruh permukaannya berupa jarum.
 * Kamera diam. Jarum yang sama memanjang dan memendek untuk membentuk ilustrasi tiap bagian.
 *
 * Supaya tetap ringan dan tidak berkedip:
 * - Dinding, lantai, dan atap hanya lima bidang. Pola jarumnya dihitung per piksel, dihaluskan, dan memudar
 *   saat terlalu rapat untuk layar, jadi tidak ada garis moiré. Yang berupa geometri cuma jarum yang terangkat.
 * - Cahaya ruangan berupa rumus tetap. Yang dihitung langsung hanya satu peta bayangan dari patungnya.
 * - Gambar hanya dibuat saat ada yang bergerak. Ketika diam, GPU berhenti bekerja.
 * - Layar tegak memakai susunan ruangan sendiri (lihat `ukur`).
 */
export type Waktu = 'pagi' | 'siang' | 'sore' | 'malam';
/** Letak ilustrasi. `bawah` hanya tumbuh dari lantai, `atas` hanya turun dari plafon; keduanya membentang. */
export type Tempat = 'kanan' | 'kiri' | 'bawah' | 'atas' | 'sudut';

/* ---- Yang paling sering disetel ---- */
const TINGGI = 6.2; // tinggi ruangan
const JARAK_RAPAT = 0.115; // jarak antarjarum di laptop
const JARAK_HEMAT = 0.145; // jarak antarjarum di HP
const KAMERA = 18; // jarak kamera ke dinding belakang
const PUSAT: Record<Tempat, number> = { kanan: 0.69, kiri: 0.285, bawah: 0.5, atas: 0.5, sudut: 0.215 }; // letak patung, dihitung dari lebar layar
const LAMA = 1.9; // detik untuk berganti bentuk
const LAMA_BUKA = 2.3; // detik untuk pembukaan pertama
/** Palet SAIKI: hijau tua dari logo, hijau toska sebagai aksen, ruangan putih hangat. */
const WARNA = { terang: '#f4f2ea', tua: '#2f4f50', dasar: '#eceae3', celah: '#b4bdb8', aksen: '#0d9488' };
/** Layanan memakai warna logonya masing-masing. */
const AKSEN: Partial<Record<NamaPose, string>> = { tangga: '#c30b66', mekar: '#137b8c', roda: '#8a1549' };
/** Arah, warna, dan kuat cahaya mengikuti jam Jakarta. Semuanya tetap terang. */
const CAHAYA: Record<Waktu, { arah: number[]; surya: number[]; langit: number[] }> = {
  pagi: { arah: [-0.72, 0.5, 0.62], surya: [0.74, 0.76, 0.76], langit: [0.72, 0.76, 0.79] },
  siang: { arah: [-0.5, 0.78, 0.66], surya: [0.78, 0.76, 0.71], langit: [0.74, 0.755, 0.75] },
  sore: { arah: [-0.8, 0.38, 0.56], surya: [0.92, 0.74, 0.58], langit: [0.73, 0.69, 0.67] },
  malam: { arah: [-0.34, 0.86, 0.5], surya: [0.66, 0.63, 0.56], langit: [0.63, 0.67, 0.7] },
};

const RUAS = 40; // titik contoh di sepanjang batang
const linier = (h: string) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const keluar = (t: number) => 1 - Math.pow(1 - t, 3);

const SINAR = `
uniform vec3 uArah, uSurya, uLangit; uniform vec2 uRuang; uniform mat4 uCahaya; uniform highp sampler2DShadow uBayang; uniform float uTexel; uniform int uHalus;
float bayang(vec3 p, vec3 n){ vec3 q=(uCahaya*vec4(p+n*.03,1.)).xyz*.5+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.) return 1.;
  float s=0.,g=float(uHalus),m=(g*2.+1.); for(int i=-uHalus;i<=uHalus;i++) for(int j=-uHalus;j<=uHalus;j++) s+=texture(uBayang, vec3(q.xy+vec2(float(i),float(j))*uTexel*1.9, q.z-.0024)); return s/(m*m); }
vec3 sinari(vec3 albedo, vec3 n, vec3 p, float ao){
  float W=uRuang.x, H=uRuang.y; float d[5]=float[5](p.x+W*.5, W*.5-p.x, H*.5-p.y, p.y+H*.5, p.z); float a=1e3,b=1e3;
  for(int i=0;i<5;i++){ if(d[i]<a){b=a;a=d[i];} else if(d[i]<b) b=d[i]; }
  float sudut=mix(.8,1.,smoothstep(-.1,1.6,b));
  float kiri=(p.x+W*.5)/W, atas=(H*.5-p.y)/H;
  float redup=mix(1.06,.84,smoothstep(-.05,1.05,kiri*.82+atas*.22));
  float berkas=mix(.93,1.,smoothstep(-.3,.55,(H*.5-p.y)-.3*(p.x+W*.5)+p.z*.12));
  float s=max(dot(n,uArah),0.)*bayang(p,n);
  vec3 l=uLangit*(.86+.1*n.y+.1*n.z)+uSurya*s;
  return albedo*l*redup*berkas*sudut*ao; }
vec4 akhir(vec3 c){ c=c/(1.+max(c-.82,0.)*.9); return vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.); }`;

const JARUM_V = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 iDasar; layout(location=3) in vec2 iMuka; layout(location=4) in vec2 iA; layout(location=5) in vec3 iB;
uniform mat4 uPV; uniform float uT, uBuka, uJarak, uHanyaBayang; uniform vec3 uJari;
out vec3 vP, vN; out vec3 vW; out float vZ;
const vec3 U[2]=vec3[2](vec3(1,0,0),vec3(1,0,0)); const vec3 V[2]=vec3[2](vec3(0,1,0),vec3(0,0,-1)); const vec3 N[2]=vec3[2](vec3(0,0,1),vec3(0,1,0));
void main(){ int m=int(iMuka.x); float e=clamp(uT*1.55-iB.z*.55,0.,1.); e=1.-pow(1.-e,3.);
  float o=clamp(uBuka*1.5-iB.z*.5,0.,1.); o=o*o*(3.-2.*o);
  float h=mix(iA.x,iB.x,e); if(m==0){ vec2 q=iDasar.xy-uJari.xy; h+=uJari.z*exp(-dot(q,q)/.5)*smoothstep(.1,.4,h); }
  float l=mix(.34,.965,smoothstep(.02,.35,h))*uJarak; h*=o;
  float c=.13*l; float z=aP.z<.5?0.:(aP.z<1.5?h-c:h);
  vec3 p=iDasar+U[m]*aP.x*l+V[m]*aP.y*l+N[m]*z;
  if(h<.006||(uHanyaBayang>.5&&h<.12)) p=vec3(0.,0.,-50.);
  vP=p; vN=U[m]*aN.x+V[m]*aN.y+N[m]*aN.z; vZ=z; vW=vec3(mix(iA.y,iB.y,e)*o, iMuka.y, o); gl_Position=uPV*vec4(p,1.); }`;
const JARUM_F = `#version 300 es
precision highp float; in vec3 vP,vN; in vec3 vW; in float vZ; out vec4 o; uniform vec3 uKrim,uAksen,uTua;
${SINAR}
void main(){ vec3 a=mix(mix(uKrim,uAksen,clamp(vW.x,0.,1.)),uTua,clamp(vW.x-1.,0.,1.))*(.98+.03*vW.y);
  float ao=mix(mix(.7,.88,vW.z),1.,smoothstep(0.,.16,vZ)); o=akhir(sinari(a,normalize(vN),vP,ao)); }`;

const BATANG_V = `#version 300 es
layout(location=0) in vec3 aP; layout(location=2) in vec4 iSifat; uniform mat4 uPV; uniform highp sampler2D uJalur; uniform float uG;
out vec3 vP,vN; out float vS; flat out vec3 vA;
vec4 titik(float s){ float x=clamp(s,0.,1.)*${RUAS - 1}.; int i=int(min(floor(x),${RUAS - 2}.)); int j=gl_InstanceID; return mix(texelFetch(uJalur,ivec2(i,j),0),texelFetch(uJalur,ivec2(i+1,j),0),x-float(i)); }
void main(){ float g=clamp(uG*1.5-iSifat.x*.5,0.,1.); g=1.-pow(1.-g,3.); float s=min(aP.z,1.)*g; vec4 q=titik(s); vec3 t=normalize(titik(s+.02).xyz-titik(s-.02).xyz+vec3(1e-5,0.,0.));
  vec3 b=normalize(cross(t,abs(t.z)<.9?vec3(0.,0.,1.):vec3(1.,0.,0.))), n=cross(b,t); vA=iSifat.yzw; vS=s;
  float r=q.w*(s>iSifat.y-.004&&s<iSifat.z+.004&&iSifat.z<.9?2.1:1.)*(aP.z>1.5||g<=0.?0.:1.);
  vN=aP.z>1.5?t:n*aP.x+b*aP.y; vP=q.xyz+(n*aP.x+b*aP.y)*r; gl_Position=uPV*vec4(vP,1.); }`;
const BATANG_F = `#version 300 es
precision highp float; in vec3 vP,vN; in float vS; flat in vec3 vA; out vec4 o; uniform vec3 uKrim,uAksen,uTua;
${SINAR}
void main(){ if(abs(vP.y)>uRuang.y*.5) discard; vec3 a=vS>=vA.x&&vS<=vA.y||vA.z==1.?uAksen:(vA.z>1.?uTua:uKrim); o=akhir(sinari(a,normalize(vN),vP,1.)); }`;

const BIDANG_V = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat4 uPV; out vec3 vP,vN; void main(){ vP=aP; vN=aN; gl_Position=uPV*vec4(aP,1.); }`;
const BIDANG_F = `#version 300 es
precision highp float; in vec3 vP,vN; out vec4 o; uniform vec3 uKrim,uCelah,uDasar,uSel; uniform float uBuka;
${SINAR}
float petak(vec2 c, float r, vec2 w){ vec2 q=abs(fract(c)-.5), m=1.-smoothstep(r-w*.75,r+w*.75,q); return m.x*m.y; }
void main(){ vec3 g=(vP+vec3(uRuang*.5,0.))/uSel; vec2 c=abs(vN.z)>.5?g.xy:(abs(vN.y)>.5?g.xz:g.zy), w=fwidth(c);
  float b=clamp(uBuka*1.5-length(vP.xy)*.04,0.,1.); b=b*b*(3.-2.*b); float r=mix(.462,.16,b), rapat=1.-smoothstep(.16,.5,max(w.x,w.y));
  float kepala=mix(4.*r*r,petak(c,r,w),rapat), teduh=petak(c-vec2(.1,-.1),r,w)*(1.-petak(c,r,w))*rapat*b;
  vec3 dasar=mix(uCelah,uDasar,b); o=akhir(sinari(mix(dasar,uKrim,kepala*mix(1.,.8,b))*(1.-.2*teduh),vN,vP,1.)); }`;
const HAMPA = `#version 300 es
precision mediump float; void main(){}`;

type Program = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
type Rumpun = { vao: WebGLVertexArrayObject; warna: number[]; tek: WebGLTexture; n: number; g: number; tuju: number; buang: WebGLBuffer[] };

export class MesinJarum {
  private gl: WebGL2RenderingContext;
  private prog: Record<'jarum' | 'batang' | 'bidang' | 'jarumB' | 'batangB', Program>;
  private pose: NamaPose = 'jampasir'; private tempat: Tempat = 'kanan';
  private W = 12; private lx = 0; private ly = 0; private n = 0; private nTampil = 0; private sel = [1, 1, 1]; private nBidang = 0;
  private dasar = new Float32Array(0); private muka = new Float32Array(0); private A = new Float32Array(0); private B = new Float32Array(0);
  private buf: Record<string, WebGLBuffer> = {}; private vaoJarum!: WebGLVertexArrayObject; private vaoBidang!: WebGLVertexArrayObject;
  private rumpun = new Map<string, Rumpun>(); private bentukBatang!: WebGLBuffer; private nBatang = 0;
  private fbo!: WebGLFramebuffer; private peta!: WebGLTexture; private sisi: number;
  private pv = new Float32Array(16); private cahayaM = new Float32Array(16);
  private cam = { l: 0, r: 0, t: 0, b: 0, x: 0, y: 0 };
  private T = 1; private buka = 0; private jari = [0, 0, 0]; private jariTuju = [0, 0, 0];
  private aksen = linier(WARNA.aksen); private aksenLalu = linier(WARNA.aksen);
  private sinar = CAHAYA.siang; private sinarTuju = CAHAYA.siang; private raf = 0; private lalu = 0; private tampak = true; private tegak = false; private hemat: boolean; private jarak: number;

  constructor(private canvas: HTMLCanvasElement, private diam: boolean) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 tidak tersedia');
    this.gl = gl; this.hemat = Math.min(innerWidth, innerHeight) < 700; this.jarak = this.hemat ? JARAK_HEMAT : JARAK_RAPAT; this.sisi = this.hemat ? 1024 : 2048;
    this.prog = { jarum: this.rakit(JARUM_V, JARUM_F), batang: this.rakit(BATANG_V, BATANG_F), bidang: this.rakit(BIDANG_V, BIDANG_F), jarumB: this.rakit(JARUM_V, HAMPA), batangB: this.rakit(BATANG_V, HAMPA) };
    this.siapkanBayang(); this.siapkanBatang();
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    this.ukur(true);
  }

  private rakit(v: string, f: string): Program {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [jenis, isi] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
      const s = gl.createShader(jenis)!; gl.shaderSource(s, isi); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      gl.attachShader(p, s); gl.deleteShader(s);
    }
    gl.linkProgram(p);
    const u: Program['u'] = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) ?? 0;
    for (let i = 0; i < n; i++) { const nama = gl.getActiveUniform(p, i)!.name; u[nama] = gl.getUniformLocation(p, nama); }
    return { p, u };
  }

  private siapkanBayang() {
    const gl = this.gl;
    this.peta = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, this.peta);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.sisi, this.sisi);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.fbo = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.peta, 0); gl.drawBuffers([gl.NONE]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  private siapkanBatang() {
    const gl = this.gl, sisi = this.hemat ? 5 : 6, ruas = this.hemat ? 26 : RUAS - 1, d: number[] = [];
    const t = (i: number, k: number) => { const a = (i / sisi) * Math.PI * 2; d.push(Math.cos(a), Math.sin(a), k); };
    for (let k = 0; k <= ruas; k++) for (let i = 0; i < sisi; i++) {
      const a = k / ruas, b = k === ruas ? 2 : (k + 1) / ruas; t(i, a); t(i, b); t(i + 1, a); t(i + 1, a); t(i, b); t(i + 1, b);
    }
    this.nBatang = d.length / 3; this.bentukBatang = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bentukBatang); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
  }

  /** Tata letak ruangan dihitung dari bentuk layar, jadi dinding belakang selalu berada di tempat yang sama. */
  ukur(paksa = false) {
    const lx = this.canvas.clientWidth || innerWidth, ly = this.canvas.clientHeight || innerHeight;
    if (!paksa && lx === this.lx && Math.abs(ly - this.ly) < 2) return;
    const gl = this.gl, dpr = Math.min(devicePixelRatio || 1, 2);
    this.lx = lx; this.ly = ly; this.canvas.width = Math.round(lx * dpr); this.canvas.height = Math.round(ly * dpr);
    const tegak = (this.tegak = lx / ly < 0.85), L = tegak ? 0.085 : 0.097, R = tegak ? 0.915 : 0.879, T = tegak ? 0.12 : 0.185, B = tegak ? 0.5 : 0.85, vx = tegak ? 0.5 : 0.49, vy = tegak ? 0.335 : 0.6;
    const H = TINGGI, W = (this.W = (H * (R - L) * (lx / ly)) / (B - T)), x = -W / 2 + (W * (vx - L)) / (R - L), y = H / 2 - (H * (vy - T)) / (B - T);
    const c = (this.cam = { l: -W / 2 - (W * L) / (R - L), r: W / 2 + (W * (1 - R)) / (R - L), t: H / 2 + (H * T) / (B - T), b: -H / 2 - (H * (1 - B)) / (B - T), x, y });
    const dekat = 2, jauh = 40, k = dekat / KAMERA, l = (c.l - x) * k, r = (c.r - x) * k, a = (c.t - y) * k, b = (c.b - y) * k;
    const P = [2 * dekat / (r - l), 0, 0, 0, 0, 2 * dekat / (a - b), 0, 0, (r + l) / (r - l), (a + b) / (a - b), -(jauh + dekat) / (jauh - dekat), -1, 0, 0, (-2 * jauh * dekat) / (jauh - dekat), 0];
    this.pv.set(P);
    for (let i = 0; i < 4; i++) this.pv[12 + i] = -P[i] * x - P[4 + i] * y - P[8 + i] * KAMERA + P[12 + i];

    const sampai = (s: number) => Math.min(KAMERA * 0.8, KAMERA * (1 - 1 / Math.max(s, 1.02)) + this.jarak * 2);
    const zL = Math.max(sampai((1 - vy) / (B - vy)), sampai(vy / (vy - T)));
    const nx = Math.round(W / this.jarak), ny = Math.round(H / this.jarak), px = W / nx, py = H / ny, d: number[] = [], m: number[] = [];
    let benih = 7; const acak = () => ((benih = (benih * 16807) % 2147483647) / 2147483647);
    const tambah = (a1: number, b1: number, c1: number, w: number) => { d.push(a1, b1, c1); m.push(w, acak()); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) tambah(-W / 2 + (i + 0.5) * px, -H / 2 + (j + 0.5) * py, 0, 0);
    for (let k2 = 0; (k2 + 0.5) * this.jarak < 4.2; k2++) for (let i = 0; i < nx; i++) tambah(-W / 2 + (i + 0.5) * px, -H / 2, (k2 + 0.5) * this.jarak, 1);
    this.n = m.length / 2; this.dasar = new Float32Array(d); this.muka = new Float32Array(m); this.A = new Float32Array(this.n * 2); this.B = new Float32Array(this.n * 3);
    for (const r2 of this.rumpun.values()) this.lepas(r2);
    this.rumpun.clear(); this.sel = [px, py, this.jarak]; this.pasangJarum(W, H, zL);
    this.isi(this.B); for (let i = 0; i < this.n; i++) { this.A[i * 2] = this.B[i * 3]; this.A[i * 2 + 1] = this.B[i * 3 + 1]; }
    this.kirim(); this.T = 1; const r3 = this.batang(); if (r3) { r3.tuju = 1; r3.g = this.buka >= 1 || this.diam ? 1 : 0; }
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    if (this.diam) this.buka = 1;
    if (this.diam || this.buka >= 1) this.gambar(); this.bangun();
  }

  private pasangJarum(W: number, H: number, z: number) {
    const gl = this.gl, v: number[] = [], f = 0.5, t = 0.37;
    const sisi = (a: number[][], n: number[]) => { for (const i of [0, 1, 2, 0, 2, 3]) v.push(...a[i], ...n); };
    const S = Math.SQRT1_2;
    sisi([[-t, -t, 2], [t, -t, 2], [t, t, 2], [-t, t, 2]], [0, 0, 1]);
    for (const [cx, cy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const q = (r: number, s: number, h: number) => [cx * r - cy * s * r, cy * r + cx * s * r, h];
      sisi([q(f, -1, 0), q(f, 1, 0), q(f, 1, 1), q(f, -1, 1)], [cx, cy, 0]);
      sisi([q(f, -1, 1), q(f, 1, 1), q(t, 1, 2), q(t, -1, 2)], [cx * S, cy * S, S]);
    }
    for (const b of Object.values(this.buf)) gl.deleteBuffer(b);
    if (this.vaoJarum) { gl.deleteVertexArray(this.vaoJarum); gl.deleteVertexArray(this.vaoBidang); }
    const buat = (nama: string, data: Float32Array, dinamis = false) => { const b = (this.buf[nama] = gl.createBuffer()!); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, dinamis ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); };
    const at = (l: number, n: number, langkah: number, geser: number, per = 1) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, langkah, geser); gl.vertexAttribDivisor(l, per); };
    this.vaoJarum = gl.createVertexArray()!; gl.bindVertexArray(this.vaoJarum);
    buat('bentuk', new Float32Array(v)); at(0, 3, 24, 0, 0); at(1, 3, 24, 12, 0);
    buat('isi', new Float32Array(this.n * 10), true); at(2, 3, 40, 0); at(3, 2, 40, 12); at(4, 2, 40, 20); at(5, 3, 40, 28);
    v.length = 0; const w = W / 2, h = H / 2;
    sisi([[-w, -h, 0], [w, -h, 0], [w, h, 0], [-w, h, 0]], [0, 0, 1]); sisi([[-w, -h, z], [w, -h, z], [w, -h, 0], [-w, -h, 0]], [0, 1, 0]); sisi([[-w, h, 0], [w, h, 0], [w, h, z], [-w, h, z]], [0, -1, 0]);
    sisi([[-w, -h, z], [-w, -h, 0], [-w, h, 0], [-w, h, z]], [1, 0, 0]); sisi([[w, -h, 0], [w, -h, z], [w, h, z], [w, h, 0]], [-1, 0, 0]);
    this.nBidang = v.length / 6; this.vaoBidang = gl.createVertexArray()!; gl.bindVertexArray(this.vaoBidang); buat('bidang', new Float32Array(v)); at(0, 3, 24, 0, 0); at(1, 3, 24, 12, 0);
    gl.bindVertexArray(null);
  }

  /** Pusat patung di dinding belakang, kedalamannya, dan skalanya. */
  private pusat() {
    const { cam: c, W, tempat } = this, bentang = !this.tegak && (tempat === 'bawah' || tempat === 'atas'), sudut = !this.tegak && tempat === 'sudut';
    const ruang = this.tegak ? W * 0.47 : sudut ? W * 0.2 : W * 0.235, k = Math.min(1, ruang / 2.72) * (sudut ? 0.74 : 1);
    const x = c.l + (c.r - c.l) * (this.tegak ? 0.5 : PUSAT[tempat]), pz = 2.72 * k, skala = (KAMERA - pz) / KAMERA;
    return { x, y: sudut ? -1.62 : 0, k, pz, xz: c.x + (x - c.x) * skala, lebar: bentang ? Math.max(1, (W * 0.41) / (2.6 * k)) : 1, rendah: bentang ? 0.66 : 1 };
  }

  private isi(b: Float32Array) {
    const p = POSE[this.pose], { x: cx, y: cy, k, xz, lebar, rendah } = this.pusat(), { dasar: d, muka: m } = this;
    const nx = Math.round(this.W / this.jarak), ny = Math.round(TINGGI / this.jarak), isian = new Uint8Array(nx * ny);
    for (let i = 0; i < this.n; i++) {
      const w = m[i * 2], x = d[i * 3], y = d[i * 3 + 1], z = d[i * 3 + 2];
      let h = 0, a = 0;
      const hasil = w === 0 && p.dinding ? p.dinding((x - cx) / k, (y - cy) / k) : w === 1 && p.lantai ? p.lantai((x - xz) / k, z / k, lebar) : undefined;
      if (hasil) { h = w === 1 ? hasil[0] * (this.pose === 'pilar' ? 1 : k * rendah) : hasil[0] * Math.max(k, 0.75); a = hasil[1]; if (w === 0) isian[i] = 1; }
      b[i * 3] = h; b[i * 3 + 1] = a;
      b[i * 3 + 2] = jepit(Math.hypot(x - cx, y - cy, z * 0.8) / 9) * 0.85 + m[i * 2 + 1] * 0.15;
    }
    if (!p.dinding || p.rata) return;
    // Bulatkan tepi: jarum di pinggir bentuk sedikit lebih pendek daripada yang di tengah.
    let lapis = isian;
    for (let l = 0; l < 4; l++) {
      const dalam = new Uint8Array(lapis.length);
      for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = j * nx + i; if (lapis[o]) { if (lapis[o - 1] && lapis[o + 1] && lapis[o - nx] && lapis[o + nx]) dalam[o] = 1; else b[o * 3] *= [0.55, 0.76, 0.89, 0.97][l]; } }
      lapis = dalam;
    }
  }

  /** Hanya jarum yang terangkat, sebelum atau sesudah perubahan, yang dikirim ke GPU. */
  private kirim() {
    const gl = this.gl, { A, B, dasar: d, muka: m } = this, v = new Float32Array(this.n * 10); let o = 0;
    for (let i = 0; i < this.n; i++) if (A[i * 2] > 0.01 || B[i * 3] > 0.01) {
      v[o] = d[i * 3]; v[o + 1] = d[i * 3 + 1]; v[o + 2] = d[i * 3 + 2]; v[o + 3] = m[i * 2]; v[o + 4] = m[i * 2 + 1];
      // Jarum yang sedang masuk atau keluar memakai warna bentuknya sendiri.
      v[o + 5] = A[i * 2]; v[o + 6] = A[i * 2] > 0.01 ? A[i * 2 + 1] : B[i * 3 + 1]; v[o + 7] = B[i * 3]; v[o + 8] = B[i * 3] > 0.01 ? B[i * 3 + 1] : A[i * 2 + 1]; v[o + 9] = B[i * 3 + 2]; o += 10;
    }
    this.nTampil = o / 10; gl.bindBuffer(gl.ARRAY_BUFFER, this.buf.isi); gl.bufferSubData(gl.ARRAY_BUFFER, 0, v, 0, o);
  }

  private batang(): Rumpun | undefined {
    const buat = POSE[this.pose].batang, kunci = `${this.pose}:${this.tempat}`;
    if (!buat) return undefined;
    const ada = this.rumpun.get(kunci);
    if (ada) return ada;
    const gl = this.gl, { k, pz, xz, lebar } = this.pusat(), b = buat({ tinggi: TINGGI / k, pz: pz / k, jarak: this.jarak / k, hemat: this.hemat, lebar }), data = new Float32Array(RUAS * b.length * 4), sifat = new Float32Array(b.length * 4);
    b.forEach((x, i) => {
      for (let s = 0; s < RUAS; s++) { const q = x.jalur(s / (RUAS - 1)), o = (i * RUAS + s) * 4; data[o] = xz + q[0] * k; data[o + 1] = q[1] * k; data[o + 2] = q[2] * k; data[o + 3] = q[3] * Math.max(k, 0.8); }
      sifat.set([x.tunda, x.aksen?.[0] ?? 9, x.aksen?.[1] ?? 9, x.warna ?? 0], i * 4);
    });
    const tek = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, tek); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, RUAS, b.length, 0, gl.RGBA, gl.FLOAT, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bentukBatang); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const sb = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, sifat, gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(2, 1);
    gl.bindVertexArray(null);
    const r: Rumpun = { vao, tek, warna: linier(AKSEN[this.pose] ?? WARNA.aksen), n: b.length, g: 0, tuju: 0, buang: [sb] };
    this.rumpun.set(kunci, r);
    return r;
  }

  private lepas(r: Rumpun) { const gl = this.gl; gl.deleteVertexArray(r.vao); gl.deleteTexture(r.tek); r.buang.forEach((b) => gl.deleteBuffer(b)); }

  /** Ganti ilustrasi. Kalau dipanggil di tengah gerakan, jarum melanjutkan dari posisi terakhirnya. */
  ubah(pose: NamaPose, tempat: Tempat = 'kanan') {
    if (pose === this.pose && tempat === this.tempat) return;
    const { A, B } = this;
    this.aksenLalu = this.aksenKini(); this.aksen = linier(AKSEN[pose] ?? WARNA.aksen);
    for (let i = 0; i < this.n; i++) {
      const e = keluar(jepit(this.T * 1.55 - B[i * 3 + 2] * 0.55));
      A[i * 2] += (B[i * 3] - A[i * 2]) * e; A[i * 2 + 1] += (B[i * 3 + 1] - A[i * 2 + 1]) * e;
    }
    this.pose = pose; this.tempat = tempat; this.isi(B); this.kirim(); this.T = this.diam ? 1 : 0;
    const r = this.batang();
    for (const x of this.rumpun.values()) { x.tuju = x === r ? 1 : 0; if (this.diam) x.g = x.tuju; }
    if (this.diam) this.gambar(); else this.bangun();
  }

  cahaya(waktu: Waktu, langsung = false) { this.sinarTuju = CAHAYA[waktu] ?? CAHAYA.siang; if (langsung || this.diam) { this.sinar = this.sinarTuju; this.gambar(); } this.bangun(); }

  /** Jarum di dinding belakang terangkat sedikit di bawah kursor. */
  sentuh(x: number, y: number) {
    if (this.diam) return;
    const c = this.cam; this.jariTuju = [c.l + (x / this.lx) * (c.r - c.l), c.t - (y / this.ly) * (c.t - c.b), 0.42];
    if (this.jari[2] < 0.01) { this.jari[0] = this.jariTuju[0]; this.jari[1] = this.jariTuju[1]; }
    this.bangun();
  }
  lihat(ya: boolean) { this.tampak = ya; if (ya) this.bangun(); }
  tutup() { cancelAnimationFrame(this.raf); this.raf = 0; this.tampak = false; for (const r of this.rumpun.values()) this.lepas(r); const gl = this.gl; for (const b of Object.values(this.buf)) gl.deleteBuffer(b); gl.deleteBuffer(this.bentukBatang); gl.deleteTexture(this.peta); gl.deleteFramebuffer(this.fbo); gl.deleteVertexArray(this.vaoJarum); gl.deleteVertexArray(this.vaoBidang); Object.values(this.prog).forEach((p) => gl.deleteProgram(p.p)); }

  private bangun() { if (!this.raf && this.tampak) { this.lalu = 0; this.raf = requestAnimationFrame(this.langkah); } }
  private langkah = (kini: number) => {
    this.raf = 0;
    const dt = this.lalu ? Math.min(0.05, (kini - this.lalu) / 1000) : 0.016; this.lalu = kini;
    let sibuk = false;
    if (this.buka < 1) { this.buka = Math.min(1, this.buka + dt / LAMA_BUKA); sibuk = true; }
    if (this.T < 1) { this.T = Math.min(1, this.T + dt / LAMA); sibuk = true; }
    for (const r of this.rumpun.values()) if (r.g !== r.tuju && (r.tuju === 0 || this.buka > 0.18)) { r.g = r.tuju ? Math.min(1, r.g + dt / 2.1) : Math.max(0, r.g - dt / 0.75); sibuk = true; }
    else if (r.g !== r.tuju) sibuk = true;
    const j = this.jari, t = this.jariTuju, f = 1 - Math.exp(-dt * 9); t[2] *= Math.exp(-dt * 1.3);
    if (t[2] > 0.004 || j[2] > 0.004) { for (let i = 0; i < 3; i++) j[i] += (t[i] - j[i]) * f; sibuk = true; } else j[2] = t[2] = 0;
    if (this.sinar !== this.sinarTuju) {
      const a = this.sinar, b = this.sinarTuju, g = 1 - Math.exp(-dt * 3); let beda = 0;
      const campur = (p: number[], q: number[]) => p.map((v, i) => { beda = Math.max(beda, Math.abs(q[i] - v)); return v + (q[i] - v) * g; });
      const s = { arah: campur(a.arah, b.arah), surya: campur(a.surya, b.surya), langit: campur(a.langit, b.langit) };
      this.sinar = beda < 0.004 ? b : s; sibuk = true;
    }
    this.gambar();
    if (sibuk && this.tampak) this.raf = requestAnimationFrame(this.langkah); else this.lalu = 0;
  };

  private aksenKini() { const e = keluar(this.T); return this.aksenLalu.map((v, i) => v + (this.aksen[i] - v) * e); }

  private matriksCahaya() {
    const a = this.sinar.arah, p = Math.hypot(a[0], a[1], a[2]), d = a.map((v) => v / p), r = Math.hypot(d[2], d[0]), X = [d[2] / r, 0, -d[0] / r], Y = [d[1] * X[2], d[2] * X[0] - d[0] * X[2], -d[1] * X[0]];
    const sx = 1 / (this.W * 0.5 + 2.6), sy = 1 / 6.2, sz = 1 / 16, c = [0, 0, 2.6], dot = (u: number[]) => u[0] * c[0] + u[1] * c[1] + u[2] * c[2];
    this.cahayaM.set([X[0] * sx, Y[0] * sy, -d[0] * sz, 0, X[1] * sx, Y[1] * sy, -d[1] * sz, 0, X[2] * sx, Y[2] * sy, -d[2] * sz, 0, -dot(X) * sx, -dot(Y) * sy, dot(d) * sz, 1]);
    return d;
  }

  private gambar() {
    const gl = this.gl;
    if (gl.isContextLost()) return;
    const arah = this.matriksCahaya();
    const jarum = (p: Program, m: Float32Array, bayang: number) => {
      gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uPV, false, m); gl.uniform1f(p.u.uT, this.T); gl.uniform1f(p.u.uBuka, this.buka); gl.uniform1f(p.u.uJarak, this.jarak); gl.uniform1f(p.u.uHanyaBayang, bayang); gl.uniform3fv(p.u.uJari, this.jari);
      if (!bayang) { this.pasangSinar(p, arah); gl.uniform3fv(p.u.uKrim, linier(WARNA.terang)); gl.uniform3fv(p.u.uTua, linier(WARNA.tua)); gl.uniform3fv(p.u.uAksen, this.aksenKini()); }
      gl.bindVertexArray(this.vaoJarum); if (this.nTampil) gl.drawArraysInstanced(gl.TRIANGLES, 0, 54, this.nTampil);
    };
    const batang = (p: Program, m: Float32Array, bayang: number) => {
      gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uPV, false, m); gl.uniform1i(p.u.uJalur, 1);
      if (!bayang) { this.pasangSinar(p, arah); gl.uniform3fv(p.u.uKrim, linier(WARNA.terang)); gl.uniform3fv(p.u.uTua, linier(WARNA.tua)); }
      for (const r of this.rumpun.values()) if (r.g > 0) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, r.tek); gl.uniform1f(p.u.uG, r.g); if (!bayang) gl.uniform3fv(p.u.uAksen, r.warna); gl.bindVertexArray(r.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, this.nBatang, r.n); }
    };
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, this.sisi, this.sisi); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3); jarum(this.prog.jarumB, this.cahayaM, 1); gl.disable(gl.CULL_FACE); batang(this.prog.batangB, this.cahayaM, 1); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(0.9, 0.91, 0.88, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.peta);
    batang(this.prog.batang, this.pv, 0); gl.enable(gl.CULL_FACE); jarum(this.prog.jarum, this.pv, 0);
    const b = this.prog.bidang; gl.useProgram(b.p); gl.uniformMatrix4fv(b.u.uPV, false, this.pv); this.pasangSinar(b, arah); gl.uniform3fv(b.u.uKrim, linier(WARNA.terang)); gl.uniform3fv(b.u.uCelah, linier(WARNA.celah)); gl.uniform3fv(b.u.uDasar, linier(WARNA.dasar)); gl.uniform3fv(b.u.uSel, this.sel); gl.uniform1f(b.u.uBuka, this.buka);
    gl.bindVertexArray(this.vaoBidang); gl.drawArrays(gl.TRIANGLES, 0, this.nBidang); gl.bindVertexArray(null);
  }

  private pasangSinar(p: Program, arah: number[]) {
    const gl = this.gl, s = this.sinar;
    gl.uniform3fv(p.u.uArah, arah); gl.uniform3fv(p.u.uSurya, s.surya); gl.uniform3fv(p.u.uLangit, s.langit); gl.uniform2f(p.u.uRuang, this.W, TINGGI);
    gl.uniformMatrix4fv(p.u.uCahaya, false, this.cahayaM); gl.uniform1i(p.u.uBayang, 0); gl.uniform1f(p.u.uTexel, 1 / this.sisi); gl.uniform1i(p.u.uHalus, this.hemat ? 1 : 2);
  }
}
