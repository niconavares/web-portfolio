// Motor de puntos de la portada (WebGL a pelo, sin librerías).
//
// Hay 11.320 puntos y cada uno son 100 ataques del servidor trampa. Son siempre los mismos:
// pasan de una figura a la siguiente según se baja por la página.
//
//   0 retrato · 1 servidor solo · 2 pantalla llena · 3 planeta · 4 barras · 5 «123456» · 6 escudo
//
// Cada figura es un bloque de memoria con la posición de los 11.320 puntos. El sombreador mezcla
// dos figuras vecinas; la CPU solo decide cuáles y en qué momento.

export const GROUPS = [4650, 4570, 1230, 750, 120]; // = barras de src/data/home.ts / 100
export const COUNT = GROUPS.reduce((a, b) => a + b, 0);
export const LAST = 6;

const FLOATS = 6; // x, y, z, diámetro, opacidad, tono (0 marfil · 1 coral)
const TAU = Math.PI * 2;
const RAD = Math.PI / 180;

type Rect = { x: number; y: number; w: number; h: number };
export type Slots = {
  portrait: Rect;
  server: Rect;
  hole: Rect;
  globe: Rect;
  bars: Rect[];
  key: Rect;
  shield: Rect;
};
type Globe = [number, number, number]; // centro x, centro y, radio

const VERT = `
precision highp float;
attribute vec3 aPosA; attribute vec3 aFxA;
attribute vec3 aPosB; attribute vec3 aFxB;
attribute vec4 aRnd;
attribute float aEdge;
uniform vec2 uRes; uniform float uDpr; uniform float uTime;
uniform float uT; uniform float uStag; uniform float uEdge; uniform float uSwirl;
uniform vec4 uGlobeA; uniform vec4 uGlobeB; uniform float uTilt;
uniform float uHits; uniform float uWave; uniform float uTrail; uniform float uFade;
uniform vec4 uPtr;
varying float vA; varying float vTone; varying float vPx;

vec3 globo(vec3 p, vec4 g) {
  if (g.z < 1.) return p;
  vec3 v = p - vec3(g.xy, 0.);
  float c = cos(g.w), s = sin(g.w);
  v = vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s);
  float ct = cos(uTilt), st = sin(uTilt);
  v = vec3(v.x, v.y * ct - v.z * st, v.y * st + v.z * ct);
  return v + vec3(g.xy, 0.);
}
float cara(vec3 p, vec4 g) { return g.z < 1. ? 1. : mix(.04, 1., smoothstep(-.12, .5, p.z / g.z)); }

void main() {
  float delay = mix(aRnd.x, aEdge * .82 + aRnd.x * .18, uEdge);
  float t = clamp(uT * (1. + uStag) - delay * uStag, 0., 1.);
  t = t * t * t * (t * (t * 6. - 15.) + 10.);

  vec3 a = globo(aPosA, uGlobeA), b = globo(aPosB, uGlobeB);
  float alA = aFxA.y * cara(a, uGlobeA), alB = aFxB.y * cara(b, uGlobeB);

  // Retrato en reposo: unos pocos puntos se desprenden y se van hacia la izquierda.
  if (uTrail > 0. && aRnd.w < .13) {
    float k = fract(uTime * .045 * (.6 + aRnd.z) + aRnd.y);
    a.x -= k * k * uTrail * (.35 + aRnd.z);
    a.y += sin(k * 5. + aRnd.y * 20.) * uTrail * .07 * k - k * uTrail * .10;
    alA = mix(alA, .85, k) * smoothstep(0., .08, k) * (1. - k);
  }

  vec3 p = mix(a, b, t);
  float mid = sin(3.14159 * t);
  float ang = aRnd.y * 6.2831 + p.y * .006 + uTime * .3;
  p.xy += vec2(cos(ang), sin(ang)) * mid * uSwirl * (.25 + aRnd.z);

  float size = mix(aFxA.x, aFxB.x, t);
  float alpha = mix(alA, alB, t);
  float tone = mix(aFxA.z, aFxB.z, t);

  // Impactos: de vez en cuando un punto se enciende.
  float hit = pow(.5 + .5 * sin(uTime * (.5 + aRnd.z * .9) + aRnd.y * 80.), 240.) * uHits;
  tone = mix(tone, 1., hit); size *= 1. + 1.5 * hit; alpha = mix(alpha, max(alpha, .95 * step(.02, alpha)), hit);

  size *= 1. + uWave * .42 * sin(length(p.xy - uRes * vec2(.5, 1.1)) * .016 - uTime * 1.5);

  // El ratón aparta los puntos y los calienta.
  vec2 d = p.xy - uPtr.xy;
  float q = exp(-dot(d, d) / (uPtr.z * uPtr.z)) * uPtr.w;
  p.xy += d / max(length(d), 1.) * q * 20.;
  size *= 1. + .9 * q; tone = max(tone, q * 1.1);

  float px = size * uDpr;
  vPx = max(px, 2.);
  vA = alpha * uFade * min(1., (px * px) / 4.);
  vTone = clamp(tone, 0., 1.);
  gl_PointSize = vPx + 1.;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`;

const FRAG = `
precision mediump float;
varying float vA; varying float vTone; varying float vPx;
void main() {
  float d = length(gl_PointCoord - .5) * (vPx + 1.);
  float m = clamp(vPx * .5 + .5 - d, 0., 1.);
  vec3 c = mix(vec3(.925, .902, .851), vec3(1., .365, .212), vTone);
  gl_FragColor = vec4(c, 1.) * m * vA;
}`;

// Arcos que viajan hasta Madrid, donde estaba el servidor trampa.
const ARC_VERT = `
precision highp float;
attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aP; // aP = avance, fase, velocidad
uniform vec2 uRes; uniform float uDpr; uniform float uTime; uniform vec4 uGlobe; uniform float uTilt; uniform float uShow;
varying float vA; varying float vPx;
void main() {
  float w = acos(clamp(dot(aFrom, aTo), -1., 1.));
  vec3 v = (sin((1. - aP.x) * w) * aFrom + sin(aP.x * w) * aTo) / max(sin(w), .001);
  v *= 1. + sin(3.14159 * aP.x) * (.06 + w * .16);
  float c = cos(uGlobe.w), s = sin(uGlobe.w);
  v = vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s);
  float ct = cos(uTilt), st = sin(uTilt);
  v = vec3(v.x, v.y * ct - v.z * st, v.y * st + v.z * ct);
  float head = fract(uTime * aP.z + aP.y) * 1.7;
  float back = head - aP.x;
  float trail = step(0., back) * smoothstep(.5, 0., back);
  vPx = max((1.5 + 2.4 * smoothstep(.06, 0., back) * step(0., back)) * uDpr, 2.);
  vA = trail * smoothstep(-.1, .25, v.z) * uShow;
  gl_PointSize = vPx + 1.;
  gl_Position = vec4((uGlobe.x + v.x * uGlobe.z) / uRes.x * 2. - 1., 1. - (uGlobe.y + v.y * uGlobe.z) / uRes.y * 2., 0., 1.);
}`;
const ARC_FRAG = `
precision mediump float;
varying float vA; varying float vPx;
void main() {
  float d = length(gl_PointCoord - .5) * (vPx + 1.);
  gl_FragColor = vec4(1., .365, .212, 1.) * clamp(vPx * .5 + .5 - d, 0., 1.) * vA;
}`;

// Los diez países con más ataques, en el orden del panel de T-Pot.
const SOURCES: [number, number][] = [
  [-98, 39], [5, 52.2], [2.4, 48.8], [121, 24], [37.6, 55.7], [113, 31], [6.1, 49.7], [10, 51], [-1.5, 52.5], [25, 42.7],
];
const MADRID: [number, number] = [-3.7, 40.4];
const LON0 = 12; // meridiano que mira de frente cuando el giro es 0

const unit = (lon: number, lat: number): [number, number, number] => {
  const a = (lon - LON0) * RAD, b = lat * RAD;
  return [Math.cos(b) * Math.sin(a), -Math.sin(b), Math.cos(b) * Math.cos(a)];
};

// Azar con semilla: la figura es idéntica en cada visita.
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled(n: number, rnd: () => number) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Cuadrícula recortada por una forma. Busca el paso y el encaje que dan justo `n` puntos, sin huecos. */
function fill(n: number, area: number, box: Rect, inside: (x: number, y: number) => boolean) {
  const at = (step: number, dx: number, dy: number) => {
    const pts: [number, number][] = [];
    for (let y = box.y + step * dy; y < box.y + box.h; y += step)
      for (let x = box.x + step * dx; x < box.x + box.w; x += step) if (inside(x, y)) pts.push([x, y]);
    return pts;
  };
  let step = Math.sqrt(area / n);
  let best = at(step, 0.5, 0.5), bestStep = step;
  const better = (pts: [number, number][]) => pts.length >= n && (best.length < n || pts.length < best.length);
  for (let k = 0; k < 40 && best.length !== n; k++) {
    const pts = at(step, 0.5, 0.5);
    if (better(pts)) { best = pts; bestStep = step; }
    if (pts.length >= n && pts.length - n < n * 0.004) break;
    step *= Math.sqrt(Math.max(pts.length, n * 0.5) / n) * (pts.length < n ? 0.999 : 1);
  }
  for (let k = 0; k < 24 && best.length !== n; k++) {
    const st = bestStep * (1 + ((k % 6) - 2) * 0.0007);
    const pts = at(st, ((k * 0.37) % 1) || 0.5, ((k * 0.61) % 1) || 0.5);
    if (better(pts)) { best = pts; bestStep = st; }
  }
  return { pts: best, step: bestStep };
}

export class Field {
  private gl: WebGLRenderingContext;
  private prog!: WebGLProgram;
  private arcProg!: WebGLProgram;
  private loc: Record<string, number> = {};
  private uni: Record<string, WebGLUniformLocation | null> = {};
  private arcLoc: Record<string, number> = {};
  private arcUni: Record<string, WebGLUniformLocation | null> = {};
  private bufs: WebGLBuffer[] = [];
  private chaos!: WebGLBuffer;
  private rndBuf!: WebGLBuffer;
  private edgeBuf!: WebGLBuffer;
  private arcBuf!: WebGLBuffer;
  private arcCount = 0;
  private w = 1;
  private h = 1;
  private dpr = 1;
  private globe: Globe = [0, 0, 0];
  private trail = 0;
  private face!: Uint8Array;
  private land!: Uint8Array;
  private sphere!: Float32Array; // vectores unidad de los puntos en tierra
  private perm: number[];
  private rnd = seeded(2026);
  lost = false;
  ptr = { x: -9999, y: -9999, on: 0 };

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('sin WebGL');
    this.gl = gl;
    this.perm = shuffled(COUNT, this.rnd);
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.lost = true;
    });
  }

  async load() {
    const [a, b] = await Promise.all(['/datos/retrato.bin', '/datos/tierra.bin'].map((u) => fetch(u).then((r) => {
      if (!r.ok) throw new Error(u);
      return r.arrayBuffer();
    })));
    this.face = new Uint8Array(a);
    this.land = new Uint8Array(b);
    if (this.face.length !== COUNT * 4) throw new Error('retrato.bin no cuadra');
    this.buildSphere();
    this.compile();
  }

  // ---------- Preparación ----------
  private compile() {
    const gl = this.gl;
    const make = (vs: string, fs: string) => {
      const p = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'sombreador');
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'programa');
      return p;
    };
    this.prog = make(VERT, FRAG);
    this.arcProg = make(ARC_VERT, ARC_FRAG);
    for (const n of ['aPosA', 'aFxA', 'aPosB', 'aFxB', 'aRnd', 'aEdge']) this.loc[n] = gl.getAttribLocation(this.prog, n);
    for (const n of ['uRes', 'uDpr', 'uTime', 'uT', 'uStag', 'uEdge', 'uSwirl', 'uGlobeA', 'uGlobeB', 'uTilt', 'uHits', 'uWave', 'uTrail', 'uFade', 'uPtr'])
      this.uni[n] = gl.getUniformLocation(this.prog, n);
    for (const n of ['aFrom', 'aTo', 'aP']) this.arcLoc[n] = gl.getAttribLocation(this.arcProg, n);
    for (const n of ['uRes', 'uDpr', 'uTime', 'uGlobe', 'uTilt', 'uShow']) this.arcUni[n] = gl.getUniformLocation(this.arcProg, n);

    const rnd = new Float32Array(COUNT * 4);
    for (let i = 0; i < rnd.length; i++) rnd[i] = this.rnd();
    this.rndBuf = this.buffer(rnd);
    this.chaos = gl.createBuffer()!;
    this.edgeBuf = gl.createBuffer()!;
    for (let i = 0; i <= LAST; i++) this.bufs.push(gl.createBuffer()!);
    this.buildArcs();
  }

  private buffer(data: Float32Array) {
    const b = this.gl.createBuffer()!;
    this.put(b, data);
    return b;
  }
  private put(b: WebGLBuffer, data: Float32Array) {
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, b);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, data, this.gl.STATIC_DRAW);
  }

  private isLand(lon: number, lat: number) {
    if (lat < -58) return false; // la Antártida queda debajo y se comería mil puntos
    const c = Math.min(359, Math.floor(lon + 180)), r = Math.min(179, Math.floor(90 - lat));
    const k = r * 360 + c;
    return ((this.land[k >> 3] >> (k & 7)) & 1) === 1;
  }

  /** Esfera de Fibonacci: reparte los puntos por igual y se queda con los que caen en tierra. */
  private buildSphere() {
    const golden = 180 * (3 - Math.sqrt(5));
    const sample = (m: number) => {
      const out: number[] = [];
      for (let i = 0; i < m; i++) {
        const lat = Math.asin(1 - (2 * (i + 0.5)) / m) / RAD;
        const lon = ((i * golden) % 360) - 180;
        if (this.isLand(lon, lat)) out.push(lon, lat);
      }
      return out;
    };
    let lo = COUNT, hi = COUNT * 6;
    while (hi - lo > 40) {
      const m = (lo + hi) >> 1;
      if (sample(m).length / 2 >= COUNT) hi = m;
      else lo = m;
    }
    const pts = sample(hi);
    const extra = pts.length / 2 - COUNT;
    const drop = new Set(shuffled(pts.length / 2, this.rnd).slice(0, Math.max(0, extra)));
    this.sphere = new Float32Array(COUNT * 3);
    let k = 0;
    for (let i = 0; i < pts.length / 2 && k < COUNT; i++) {
      if (drop.has(i)) continue;
      this.sphere.set(unit(pts[i * 2], pts[i * 2 + 1]), k * 3);
      k++;
    }
  }

  private buildArcs() {
    const SEG = 72, PER = 3;
    const out: number[] = [];
    const to = unit(...MADRID);
    SOURCES.forEach(([lon, lat], c) => {
      for (let k = 0; k < PER; k++) {
        const wide = c === 0 || c === 4 || c === 5 ? 11 : 1.6;
        const from = unit(lon + (this.rnd() - 0.5) * wide * 2, lat + (this.rnd() - 0.5) * wide);
        const phase = this.rnd(), speed = 0.16 + this.rnd() * 0.12;
        for (let s = 0; s < SEG; s++) out.push(...from, ...to, s / (SEG - 1), phase, speed);
      }
    });
    this.arcBuf = this.buffer(new Float32Array(out));
    this.arcCount = out.length / 9;
  }

  // ---------- Figuras ----------
  resize(w: number, h: number, slots: Slots) {
    this.w = w;
    this.h = h;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.trail = Math.min(w * 0.24, 340);

    const make = () => new Float32Array(COUNT * FLOATS);
    const set = (d: Float32Array, i: number, x: number, y: number, z: number, size: number, alpha: number, tone: number) => {
      const o = i * FLOATS;
      d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = size; d[o + 4] = alpha; d[o + 5] = tone;
    };
    const rnd = seeded(77);

    // 3 · Planeta. El orden de los puntos (de norte a sur) manda en las demás figuras.
    const G = slots.globe, R = Math.min(G.w, G.h) / 2;
    this.globe = [G.x + G.w / 2, G.y + G.h / 2, R];
    const globe = make();
    const gSize = Math.max(1.25, R * 0.0088);
    for (let i = 0; i < COUNT; i++)
      set(globe, i, this.globe[0] + this.sphere[i * 3] * R, this.globe[1] + this.sphere[i * 3 + 1] * R, this.sphere[i * 3 + 2] * R, gSize, 0.92, 0);

    // 2 · Pantalla llena, con el hueco justo para el texto.
    const H = slots.hole;
    const inHole = (x: number, y: number) => x > H.x && x < H.x + H.w && y > H.y && y < H.y + H.h;
    const grid = fill(COUNT, w * h - H.w * H.h, { x: 0, y: 0, w, h }, (x, y) => !inHole(x, y));
    const cells = grid.pts;
    // Sobran unas pocas celdas: se quitan salteadas por la fila de abajo.
    while (cells.length > COUNT) cells.splice(cells.length - 1 - ((rnd() * Math.min(200, cells.length)) | 0), 1);
    const full = make();
    const cellOf = new Array<[number, number]>(COUNT);
    const BAND = 160;
    for (let b = 0; b < COUNT; b += BAND) {
      const n = Math.min(BAND, COUNT - b);
      const ids = Array.from({ length: n }, (_, k) => b + k).sort((p, q) => this.sphere[p * 3] - this.sphere[q * 3]);
      const cs = cells.slice(b, b + n).sort((p, q) => p[0] - q[0]);
      ids.forEach((id, k) => (cellOf[id] = cs[k]));
    }
    for (let i = 0; i < COUNT; i++) set(full, i, cellOf[i][0], cellOf[i][1], 0, Math.max(1.3, grid.step * 0.3), 0.72, 0);

    // 0 · Retrato. Se empareja por ángulo con la pantalla llena: la cara estalla hacia fuera, sin cruces.
    const P = slots.portrait;
    const fx = (k: number) => P.x + (((this.face[k * 4] << 4) | (this.face[k * 4 + 1] >> 4)) / 4095) * P.w;
    const fy = (k: number) => P.y + ((((this.face[k * 4 + 1] & 15) << 8) | this.face[k * 4 + 2]) / 4095) * P.h;
    const pcx = P.x + P.w * 0.48, pcy = P.y + P.h * 0.42;
    const S = slots.server, scx = S.x + S.w / 2, scy = S.y + S.h / 2;
    const byFace = Array.from({ length: COUNT }, (_, k) => k).sort((p, q) => Math.atan2(fy(p) - pcy, fx(p) - pcx) - Math.atan2(fy(q) - pcy, fx(q) - pcx));
    const byCell = Array.from({ length: COUNT }, (_, k) => k).sort((p, q) => Math.atan2(cellOf[p][1] - scy, cellOf[p][0] - scx) - Math.atan2(cellOf[q][1] - scy, cellOf[q][0] - scx));
    const face = make();
    const edge = new Float32Array(COUNT);
    const k0 = P.w / 1400;
    for (let i = 0; i < COUNT; i++) {
      const id = byCell[i], k = byFace[i], l = this.face[k * 4 + 3] / 255;
      set(face, id, fx(k), fy(k), 0, k0 * (2 + 3.2 * l), 0.34 + 0.66 * l, 0);
      edge[id] = Math.min(1, Math.max(0, (fx(k) - P.x - P.w * 0.12) / (P.w * 0.8)));
    }
    this.put(this.edgeBuf, edge);

    // Antes del retrato: polvo por toda la pantalla (animación de entrada).
    const chaos = make();
    for (let i = 0; i < COUNT; i++) {
      const o = i * FLOATS, a = rnd() * TAU, r = Math.pow(rnd(), 0.6) * Math.max(w, h) * 0.75;
      set(chaos, i, face[o] + Math.cos(a) * r, face[o + 1] + Math.sin(a) * r, 0, face[o + 3], 0, 0);
    }
    this.put(this.chaos, chaos);

    // 1 · Un servidor solo. Todos los demás esperan fuera de la pantalla, cada uno por su lado.
    const alone = make();
    const far = Math.hypot(w, h);
    const rack: [number, number, number][] = [];
    const COLS = 22, u = S.w / (COLS - 1);
    for (let s = 0; s < 3; s++) for (let r = 0; r < 4; r++) for (let c = 0; c < COLS; c++) {
      const led = r === 1 && c === COLS - 3;
      const slot = r === 1 || r === 2 ? c > 1 && c < 12 : false;
      if (slot) continue;
      rack.push([S.x + c * u, S.y + (s * 5.4 + r) * u, led && s === 0 ? 1 : 0]);
    }
    for (let i = 0; i < COUNT; i++) {
      const id = this.perm[i];
      if (i < rack.length) set(alone, id, rack[i][0], rack[i][1], 0, u * (rack[i][2] ? 0.95 : 0.55), rack[i][2] ? 1 : 0.9, rack[i][2]);
      else {
        const [cx, cy] = cellOf[id];
        const a = Math.atan2(cy - scy, cx - scx), r = far * (0.75 + rnd() * 0.5);
        set(alone, id, scx + Math.cos(a) * r, scy + Math.sin(a) * r, 0, 2.2, 0.8, 1);
      }
    }

    // 4 · Barras: la lista de elementos la coloca el CSS; aquí solo se rellenan.
    const bars = make();
    const big = slots.bars[0];
    const step = Math.sqrt((big.w * big.h) / GROUPS[0]);
    let from = 0;
    const barX: number[][] = [];
    GROUPS.forEach((n, g) => {
      const B = slots.bars[g];
      const rows = Math.max(1, Math.ceil(B.h / step)), sp = B.h / rows; // hacia arriba: así la barra nunca se sale
      const xs: number[] = [];
      for (let k = 0; k < n; k++) {
        const c = Math.floor(k / rows), r = k % rows;
        const x = B.x + (c + 0.5) * sp, y = B.y + (r + 0.5) * sp;
        set(bars, this.perm[from + k], x, y, 0, sp * 0.66, g === 0 ? 1 : 0.82, g === 0 ? 1 : 0);
        xs.push(x);
      }
      barX.push(xs);
      from += n;
    });

    // 5 · «123456» con los puntos de la primera barra. El resto queda como polvo.
    const key = make();
    const K = slots.key;
    const mask = this.raster(K, '123456');
    const kf = fill(GROUPS[0], mask.area, K, mask.inside);
    const glyph = kf.pts;
    while (glyph.length > GROUPS[0]) glyph.splice((rnd() * glyph.length) | 0, 1);
    glyph.sort((p, q) => p[0] - q[0]);
    for (let i = 0; i < COUNT; i++) {
      const id = this.perm[i];
      if (i < GROUPS[0] && glyph[i]) set(key, id, glyph[i][0], glyph[i][1], 0, kf.step * 0.74, 1, 1);
      else set(key, id, rnd() * w, rnd() * h, 0, 1.4, 0.13, 0);
    }

    // 6 · Escudo con el visto bueno.
    const shield = make();
    const E = slots.shield;
    const sh = this.shieldTest(E);
    const sf = fill(COUNT, sh.area, E, (x, y) => sh.shield(x, y));
    const sp = sf.pts;
    while (sp.length > COUNT) sp.splice((rnd() * sp.length) | 0, 1);
    for (let i = 0; i < COUNT; i++) {
      const p = sp[i] ?? [E.x + E.w / 2, E.y + E.h / 2];
      const ok = sh.check(p[0], p[1]);
      set(shield, i, p[0], p[1], 0, sf.step * (ok ? 0.92 : 0.44), ok ? 1 : 0.5, ok ? 1 : 0);
    }

    [face, alone, full, globe, bars, key, shield].forEach((d, i) => this.put(this.bufs[i], d));
  }

  /** Dibuja un texto en un lienzo aparte y devuelve qué píxeles quedan dentro de las letras. */
  private raster(box: Rect, text: string) {
    const q = Math.min(2, 1400 / Math.max(1, box.w));
    const c = document.createElement('canvas');
    c.width = Math.max(2, Math.round(box.w * q));
    c.height = Math.max(2, Math.round(box.h * q));
    const x = c.getContext('2d', { willReadFrequently: true })!;
    x.font = `800 100px "Geist Sans", sans-serif`;
    const m = x.measureText(text);
    const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 72;
    const wide = m.actualBoundingBoxRight + m.actualBoundingBoxLeft || 340;
    const size = 100 * Math.min(c.width / wide, c.height / tall);
    x.font = `800 ${size}px "Geist Sans", sans-serif`;
    const n = x.measureText(text);
    x.fillStyle = '#fff';
    x.fillText(text, (c.width - (n.actualBoundingBoxRight - n.actualBoundingBoxLeft)) / 2, (c.height + n.actualBoundingBoxAscent - n.actualBoundingBoxDescent) / 2);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let area = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 127) area++;
    return {
      area: area / (q * q),
      inside: (px: number, py: number) => {
        const X = Math.round((px - box.x) * q), Y = Math.round((py - box.y) * q);
        return X >= 0 && Y >= 0 && X < c.width && Y < c.height && d[(Y * c.width + X) * 4 + 3] > 127;
      },
    };
  }

  private shieldTest(E: Rect) {
    const c = document.createElement('canvas');
    const q = 400 / E.w;
    c.width = 400;
    c.height = Math.round(E.h * q);
    const x = c.getContext('2d', { willReadFrequently: true })!;
    // Mismo escudo que el logotipo (lienzo de 24 x 24, recortado a su caja).
    const k = 400 / 15;
    x.setTransform(k, 0, 0, c.height / 19, -4.5 * k, (-2.5 * c.height) / 19);
    x.fillStyle = '#f00';
    x.fill(new Path2D('M12 2.5 L19.5 5.5 V11 C19.5 15.6 16.3 19.6 12 21.5 C7.7 19.6 4.5 15.6 4.5 11 V5.5 Z'));
    x.strokeStyle = '#ff0';
    x.lineWidth = 1.75;
    x.lineCap = 'round';
    x.lineJoin = 'round';
    x.stroke(new Path2D('M8.6 11.9 L11 14.3 L15.4 9.6'));
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let area = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] > 127) area++;
    const at = (px: number, py: number, ch: number) => {
      const X = Math.round((px - E.x) * q), Y = Math.round((py - E.y) * q);
      return X >= 0 && Y >= 0 && X < c.width && Y < c.height && d[(Y * c.width + X) * 4 + ch] > 127;
    };
    return { area: area / (q * q), shield: (a: number, b: number) => at(a, b, 0), check: (a: number, b: number) => at(a, b, 1) };
  }

  // ---------- Dibujo ----------
  /** `s` va de 0 a 6 (figuras). `intro` de 0 a 1 mientras los puntos llegan por primera vez. */
  draw(s: number, time: number, intro: number) {
    const gl = this.gl;
    if (this.lost) return;
    const i = Math.min(LAST - 1, Math.floor(s));
    const f = s - i;
    const entering = intro < 1;
    const A = entering ? this.chaos : this.bufs[i];
    const B = entering ? this.bufs[0] : this.bufs[i + 1];
    const t = entering ? intro : Field.hold(f);
    const near = (k: number) => Math.max(0, 1 - Math.abs(s - k));

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    gl.useProgram(this.prog);
    const bind = (buf: WebGLBuffer, name: string, size: number, stride: number, off: number) => {
      const l = this.loc[name];
      if (l < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, off);
    };
    bind(A, 'aPosA', 3, 24, 0);
    bind(A, 'aFxA', 3, 24, 12);
    bind(B, 'aPosB', 3, 24, 0);
    bind(B, 'aFxB', 3, 24, 12);
    bind(this.rndBuf, 'aRnd', 4, 0, 0);
    bind(this.edgeBuf, 'aEdge', 1, 0, 0);

    const spin = -0.35 + (s - 3) * 0.9 + time * 0.035;
    const g = (k: number) => (!entering && k === 3 ? [this.globe[0], this.globe[1], this.globe[2], spin] : [0, 0, 0, 0]) as [number, number, number, number];
    const u = this.uni;
    gl.uniform2f(u.uRes, this.w, this.h);
    gl.uniform1f(u.uDpr, this.dpr);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uT, t);
    gl.uniform1f(u.uStag, entering ? 0.9 : i === 0 ? 1.5 : i === 1 ? 1.4 : 0.65);
    gl.uniform1f(u.uEdge, !entering && i === 0 ? 1 : 0);
    gl.uniform1f(u.uSwirl, (entering ? 0.1 : i === 0 ? 0.05 : i === 1 ? 0.02 : 0.09) * Math.min(this.w, 1200));
    gl.uniform4f(u.uGlobeA, ...g(i));
    gl.uniform4f(u.uGlobeB, ...g(i + 1));
    gl.uniform1f(u.uTilt, -0.5);
    gl.uniform1f(u.uHits, Math.max(near(2), near(3) * 0.55));
    gl.uniform1f(u.uWave, near(2));
    gl.uniform1f(u.uTrail, !entering && i === 0 ? this.trail * (1 - t) : 0);
    gl.uniform1f(u.uFade, 1);
    gl.uniform4f(u.uPtr, this.ptr.x, this.ptr.y, Math.min(110, this.w * 0.09), this.ptr.on);
    gl.drawArrays(gl.POINTS, 0, COUNT);

    const show = entering ? 0 : Math.max(0, 1 - Math.abs(s - 3) * 2.6);
    if (show > 0) {
      gl.useProgram(this.arcProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.arcBuf);
      ([['aFrom', 0], ['aTo', 12], ['aP', 24]] as const).forEach(([n, off]) => {
        gl.enableVertexAttribArray(this.arcLoc[n]);
        gl.vertexAttribPointer(this.arcLoc[n], 3, gl.FLOAT, false, 36, off);
      });
      const a = this.arcUni;
      gl.uniform2f(a.uRes, this.w, this.h);
      gl.uniform1f(a.uDpr, this.dpr);
      gl.uniform1f(a.uTime, time);
      gl.uniform4f(a.uGlobe, this.globe[0], this.globe[1], this.globe[2], spin);
      gl.uniform1f(a.uTilt, -0.5);
      gl.uniform1f(a.uShow, show);
      gl.drawArrays(gl.POINTS, 0, this.arcCount);
    }
  }

  /** Cada figura se queda quieta un rato antes de pasar a la siguiente. */
  static hold(f: number) {
    return Math.min(1, Math.max(0, (f - 0.24) / 0.52));
  }
}
