// Web HL · la película: una sola hoja de plano, una cámara y una línea de tiempo en la rejilla de la música.
// Pista «Technology Corporate», 112 BPM, tramo 12,964 → 53,0 s: compás = 2,1429 s; la entrada fuerte cae en el compás 2.
import { W, H, g, f, ov, C, FONT, LW, setCam, clear, S, camMatrix, line, knock, fill, circ, rect, text, textW, dim, burbuja, nibs, fxShadow, samplePath, xf, NIBS } from './draw.js';

export const B = 60 / 112, BAR = 4 * B;
export const DUR = 18 * BAR + 1.5;          // 40,07 s: 18 compases y 1,5 s de cierre quieto con fundido
export const SW = 7200, SH = 4000;
const bar = n => n * BAR;
const cl = x => Math.max(0, Math.min(1, x));
const P = (t, a, d) => cl((t - a) / d);
const e3 = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, k) => a + (b - a) * k;

// Escenas (fronteras en compases)
export const ESC = [
  { id: 'escena-1', n: 1, desde: bar(0), hasta: bar(2), titulo: 'Un sitio de 2019', sub: 'Se quedó en el tiempo' },
  { id: 'escena-2', n: 2, desde: bar(2), hasta: bar(4), titulo: 'Renovamos nuestro sitio', sub: 'El nuevo sitio del Grupo HL' },
  { id: 'escena-3', n: 3, desde: bar(4), hasta: bar(7), titulo: 'Una identidad clara', sub: 'Azul, naranja y lenguaje de plano' },
  { id: 'escena-4', n: 4, desde: bar(7), hasta: bar(9), titulo: 'Seis secciones, un recorrido', sub: 'Del inicio al contacto' },
  { id: 'escena-5', n: 5, desde: bar(9), hasta: bar(11), titulo: 'Nuestras obras, en mapa', sub: 'Siete países con obra' },
  { id: 'escena-6', n: 6, desde: bar(11), hasta: bar(13), titulo: 'En español e inglés', sub: 'Cada página con su par' },
  { id: 'escena-7', n: 7, desde: bar(13), hasta: bar(15), titulo: 'Un agente que responde', sub: 'Cita la fuente, a toda hora' },
  { id: 'escena-8', n: 8, desde: bar(15), hasta: bar(17), titulo: 'Para cada visitante', sub: 'Una puerta para cada intención' },
  { id: 'escena-9', n: 9, desde: bar(17), hasta: DUR, titulo: 'Web HL', sub: 'El nuevo sitio del Grupo HL' },
];

// Cámara: [t, x, y, z]; entre claves, curva suave
const K = [
  [0, 3500, 2000, .30], [3.9, 3500, 2000, .335],
  [4.9, 2300, 1150, .5], [8.45, 2280, 1160, .49],
  [9.45, 1750, 2250, .62], [12.55, 1800, 2250, .64],
  [13.15, 2640, 2250, .58], [14.75, 2660, 2250, .58],
  [15.55, 5600, 1000, .60], [18.95, 5620, 1000, .62],
  [19.75, 4900, 2620, .56], [23.25, 4920, 2620, .58],
  [23.95, 6070, 2280, .85], [27.55, 6070, 2280, .85],
  [28.3, 5920, 3130, .75], [31.85, 5920, 3150, .75],
  [32.6, 2500, 3129, .62], [35.75, 2450, 3129, .63],
  [36.35, 1280, 3280, .75], [36.95, 1280, 3280, .75],
  [37.85, 3600, 2000, .255], [38.5, 3600, 2020, .268], [DUR, 3600, 2020, .268],
];
export function camAt(t) {
  if (t <= K[0][0]) return { x: K[0][1], y: K[0][2], z: K[0][3] };
  for (let i = 0; i < K.length - 1; i++) {
    const a = K[i], b = K[i + 1];
    if (t <= b[0]) {
      const lin = i === 0;                 // el empuje del inicio va parejo
      const k = lin ? (t - a[0]) / (b[0] - a[0]) : e3((t - a[0]) / (b[0] - a[0]));
      const z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k));
      return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z };
    }
  }
  const z = K[K.length - 1]; return { x: z[1], y: z[2], z: z[3] };
}

let MONO = null, MAPA = null, LOGO = null;
export async function cargar() {
  const m = await (await fetch('assets/monograma.json')).json();
  const s = 1080 / m.vb, ox = 1750 - 540, oy = 2350 - 540;     // monograma de Ø 1080 centrado en (1750, 2350)
  MONO = { circ: circ(1750, 2350, 540, 160), letras: samplePath(m.letras, 220).map(p => xf(p, ox, oy, s)) };
  const paises = await (await fetch('assets/mapa.json')).json();
  // punteado de tierra sin fronteras (Opuscar §13): se rasteriza cada país y se toman puntos de una rejilla
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1450; const c = cv.getContext('2d');
  const con = new Set(['co', 'pa', 'cr', 'do', 'gt', 'bo', 'ec']);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const nums = paises.flatMap(p => p.d.match(/-?\d+(\.\d+)?/g).map(Number));
  for (let i = 0; i < nums.length; i += 2) { x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]); y0 = Math.min(y0, nums[i + 1]); y1 = Math.max(y1, nums[i + 1]); }
  const box = { x: 4200, y: 1950, w: 1400, h: 1450 };
  const sc = Math.min(box.w / (x1 - x0), box.h / (y1 - y0));
  const tx = box.x + (box.w - (x1 - x0) * sc) / 2, ty = box.y;
  const puntos = [], centros = {};
  const paso = 16;
  const caminos = paises.map(p => ({ id: p.id, p: new Path2D(p.d) }));
  for (let y = y0; y <= y1; y += paso) for (let x = x0 + ((y / paso) % 2 ? paso / 2 : 0); x <= x1; x += paso) {
    for (const k of caminos) if (c.isPointInPath(k.p, x, y)) {
      const o = con.has(k.id);
      puntos.push([tx + (x - x0) * sc, ty + (y - y0) * sc, o]);
      if (o) { const q = centros[k.id] ||= [0, 0, 0]; q[0] += x; q[1] += y; q[2]++; }
      break;
    }
  }
  // un punto por país con obra (centroide de sus puntos), en el orden de la presencia del sitio
  const orden = ['co', 'pa', 'cr', 'gt', 'do', 'ec', 'bo'];
  MAPA = { puntos, sc, obras: orden.filter(i => centros[i]).map(i => { const q = centros[i]; return [tx + (q[0] / q[2] - x0) * sc, ty + (q[1] / q[2] - y0) * sc]; }), centro: null };
  MAPA.centro = MAPA.obras[0];
  LOGO = new Image(); LOGO.src = 'assets/logo-placa.png'; await LOGO.decode();
}

// ---------- Escena 1: el plano de 2019, en papel de calco encima de la hoja nueva ----------
function calco(t) {
  const lift = e3(P(t, 4.2, .95));
  if (lift >= 1) return;
  const curl = P(t, 3.75, .54) * (1 - lift);
  const dx = lift * 2900, dy = -lift * 2600, rot = -lift * .28;
  const Q = [[300, 250], [6900, 250], [6900, 3750], [300, 3750]];
  const cx = 3600, cy = 2000;
  const tr = ([x, y]) => { const X = x - cx, Y = y - cy, c = Math.cos(rot), s = Math.sin(rot); return [cx + c * X - s * Y + dx, cy + s * X + c * Y + dy]; };
  // sombra del calco sobre la hoja: crece mientras se levanta
  if (lift > 0 || curl > 0) fxShadow(Q.map(tr).map(([x, y]) => [x + 60 + 260 * lift, y + 90 + 300 * lift]), .55 * (1 - lift * .4), 40 + 120 * lift);
  const o = ov; const k = Math.cos(rot), s = Math.sin(rot);
  const [sx, sy] = S(cx + dx, cy + dy);
  o.setTransform(k * camZ(), s * camZ(), -s * camZ(), k * camZ(), sx, sy);
  // papel (pálido, casi opaco: la hoja azul apenas se adivina debajo)
  o.globalAlpha = .955; o.fillStyle = C.niebla; o.fillRect(300 - cx, 250 - cy, 6600, 3500); o.globalAlpha = 1;
  // la esquina que se dobla antes del levantamiento
  if (curl > 0) {
    const r = 420 * curl; o.fillStyle = '#C9D2E0';
    o.beginPath(); o.moveTo(6900 - cx - r, 3750 - cy); o.lineTo(6900 - cx, 3750 - cy - r); o.lineTo(6900 - cx - r * .9, 3750 - cy - r * .9); o.closePath(); o.fill();
  }
  const L = (pts, u, w = 3, col = '#8A949B') => {
    if (u <= 0) return; let p = pts;
    if (u < 1) { let tot = 0; for (let i = 1; i < p.length; i++) tot += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); let acc = 0; const out = [p[0]]; for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (acc + l >= tot * u) { const q = (tot * u - acc) / l; out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * q, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * q]); break; } acc += l; out.push(p[i]); } p = out; }
    o.strokeStyle = col; o.lineWidth = w * .9 / camZ(); o.lineJoin = o.lineCap = 'round';
    o.beginPath(); p.forEach(([x, y], i) => i ? o.lineTo(x - cx, y - cy) : o.moveTo(x - cx, y - cy)); o.stroke();
  };
  const T = (str, x, y, sz, col, wgt = 400, font = FONT.texto, u = 1, al = 'left') => {
    if (u <= 0) return; o.font = `${wgt} ${sz}px "${font}"`; o.fillStyle = col; o.textAlign = al;
    const w = o.measureText(str).width, x0 = al === 'center' ? -w / 2 : 0;
    o.save(); o.beginPath(); o.rect(x - cx + x0 - 10, y - cy - sz * 1.3, (w + 20) * u, sz * 2); o.clip(); o.fillText(str, x - cx, y - cy); o.restore();
  };
  // el sitio viejo, en alambre gris: ventana, menú, portada, contadores en cero y pie
  const d0 = P(t, 0, 1.0);
  L([[1500, 900], [5700, 900], [5700, 3350], [1500, 3350], [1500, 900]], d0);
  L([[1500, 1060], [5700, 1060]], P(t, .3, .5));
  for (let i = 0; i < 6; i++) L([[3300 + i * 380, 980], [3560 + i * 380, 980]], P(t, .45 + i * .05, .3), 6);
  L([[1650, 1180], [5550, 1180], [5550, 2050], [1650, 2050], [1650, 1180]], P(t, .5, .6));
  L([[1650, 1180], [5550, 2050]], P(t, .7, .5), 2, '#C9D2E0'); L([[5550, 1180], [1650, 2050]], P(t, .7, .5), 2, '#C9D2E0');
  T('52 AÑOS', 2700, 1700, 230, '#8A949B', 700, FONT.titulo, P(t, 2.14, .4));
  for (let i = 0; i < 3; i++) T('0', 2300 + i * 1300, 2550, 240, '#8A949B', 700, FONT.titulo, P(t, 1.07 + i * .09, .2), 'center');
  for (let i = 0; i < 3; i++) L([[1950 + i * 1300, 2680], [2650 + i * 1300, 2680]], P(t, 1.07 + i * .09, .3), 4, '#C9D2E0');
  L([[1500, 3000], [5700, 3000]], P(t, .9, .5));
  T('© 2019', 3600, 3220, 90, '#8A949B', 500, FONT.mono, P(t, 3.21, .3), 'center');
  // marcas de revisión en naranja (--signal sobre claro): lo que quedó congelado
  const nube = (x, y, rx, ry, u) => { if (u <= 0) return; const pts = []; const n = 120; for (let i = 0; i <= n * u; i++) { const a = i / n * Math.PI * 2 - 2.4; const w = 1 + .035 * Math.abs(Math.sin(a * 9)); pts.push([x + Math.cos(a) * rx * w, y + Math.sin(a) * ry * w]); } L(pts, 1, 7, '#E2541F'); };
  nube(3600, 2510, 1750, 260, P(t, 1.25, .55));
  nube(3600, 1625, 1080, 230, P(t, 2.32, .55));
  nube(3600, 3190, 520, 130, P(t, 3.39, .4));
  // título de la escena, escrito sobre el calco
  T(ESC[0].titulo, 1500, 610, 150, C.tinta, 700, FONT.titulo, P(t, .25, .75));
  T(ESC[0].sub, 1510, 760, 80, C.gris, 400, FONT.texto, P(t, .85, .55));
  o.setTransform(1, 0, 0, 1, 0, 0);
}
let _z = .3, CLARO = 0;
const vis = (t, i) => { const e = ESC[i]; const dentro = Math.min(P(t, e.desde - .3, .3), 1 - P(t, e.hasta + .15, .35)); return Math.max(dentro, P(t, 37.0, .6)); }; const camZ = () => _z;

// ---------- Rótulo de plano (abajo a la izquierda, lejos de la insignia) ----------
function rotulo(t) {
  const u = P(t, 6.96, .8); if (u <= 0) return;
  const x0 = 150, y0 = 3200, x1 = 1150, y1 = 3850;
  knock(rect(x0, y0, x1, y1));
  line([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { closed: true, w: LW.det, u, c: C.trazo, nib: false });
  const filas = [3330, 3460, 3590, 3720];
  filas.forEach((y, i) => line([[x0, y], [x1, y]], { w: LW.hair, u: P(t, 7.2 + i * .07, .4), c: C.trazo, nib: false }));
  line([[400, 3330], [400, 3850]], { w: LW.hair, u: P(t, 7.5, .4), c: C.trazo, nib: false });
  const a = P(t, 7.5, .5);
  if (a > 0) {
    fill(circ(225, 3265, 42, 40), C.blanco, a);
    text('GRUPO HL', 290, 3285, { size: 56, font: FONT.titulo, weight: 700, a, u: P(t, 7.5, .4), nib: false });
    const et = (s, y) => text(s, 175, y, { size: 26, font: FONT.mono, weight: 500, ls: .12, c: C.trazo, a });
    et('PLANO', 3408); et('IDIOMAS', 3538); et('REV.', 3668); et('ESTADO', 3798);
    text('Nuevo sitio web', 425, 3410, { size: 46, font: FONT.titulo, weight: 600, u: P(t, 7.7, .4), nib: false });
    text('ES · EN', 425, 3540, { size: 46, font: FONT.titulo, weight: 600, u: P(t, 7.8, .3), nib: false });
    const rv = P(t, 7.9, .3);
    text('0 · 2019', 425, 3670, { size: 40, font: FONT.mono, weight: 500, c: C.tenue, u: rv, nib: false });
    line([[420, 3655], [640, 3655]], { w: LW.det, u: P(t, 8.1, .25), c: C.naranja, nib: false });
    text('1 · NUEVO', 680, 3670, { size: 40, font: FONT.mono, weight: 500, u: P(t, 8.25, .3), nib: false });
  }
  if (a > 0) {   // letras del monograma caladas en el rótulo
    const m = MONO.letras.map(p => xf(p.map(([x, y]) => [(x - 1750) / 1080 * 84, (y - 2350) / 1080 * 84]), 225, 3265));
    m.forEach(p => knock(p));
  }
}

// ---------- Escena 2: la hoja nueva y el encabezado ----------
function encabezado(t) {
  // línea de centro que cruza la hoja en el golpe fuerte
  line([[180, 1350], [7020, 1350]], { w: LW.thin, dash: 'center', u: eo(P(t, bar(2), .8)), c: C.trazo });
  // burbujas de eje A-F arriba (pod P2 del sitio)
  'ABCDEF'.split('').forEach((l, i) => {
    const x = 600 + i * 1200, u = P(t, 5.36 + i * .09, .35);
    if (u <= 0) return;
    line([[x, 300], [x, 430]], { w: LW.hair, u, c: C.trazo, nib: false, dash: 'hidden' });
    burbuja(x, 230, 62, l, { u });
  });
  text('WEB HL  ·  GRUPO HL', 610, 560, { size: 64, font: FONT.mono, weight: 500, ls: .12, c: C.trazo, u: P(t, 5.9, .45) });
  text(ESC[1].titulo, 600, 850, { size: 240, font: FONT.titulo, weight: 700, ls: -.02, u: P(t, 6.43, .85) });
  text(ESC[1].sub, 608, 1060, { size: 110, font: FONT.texto, weight: 400, c: C.tenue, u: P(t, 7.5, .6) });
  // cota naranja sobre la línea de centro: desde 1968
  dim([600, 1350], [3800, 1350], -70, 'DESDE 1968', { u: P(t, 8.04, .5), size: 52 });
}

// ---------- Escena 3: identidad (monograma, color y letra) ----------
function identidad(t) {
  const t0 = bar(4);
  text(ESC[2].titulo, 1190, 1600, { size: 110, font: FONT.titulo, weight: 700, u: P(t, t0 + .3, .55), a: vis(t, 2) });
  text(ESC[2].sub, 1195, 1700, { size: 58, font: FONT.texto, c: C.tenue, u: P(t, t0 + .85, .5), a: vis(t, 2) });
  // ejes del monograma
  line([[1750, 1700], [1750, 3000]], { w: LW.hair, dash: 'center', u: P(t, t0, .5), c: C.trazo, nib: false });
  line([[1100, 2350], [2400, 2350]], { w: LW.hair, dash: 'center', u: P(t, t0 + .1, .5), c: C.trazo, nib: false });
  // círculo y letras, en orden de dibujo
  const uc = e3(P(t, t0 + .54, .8));
  const rell = P(t, t0 + 2.14, .45);
  if (rell > 0) { fill(MONO.circ, C.blanco, rell); MONO.letras.forEach(p => { g.globalAlpha = 1; knock(p); }); }
  line(MONO.circ, { w: LW.out, u: uc, closed: true });
  MONO.letras.forEach(p => line(p, { w: LW.det, u: e3(P(t, t0 + 1.07, 1.0)), closed: true, c: rell > 0 ? C.trazo : C.blanco }));
  // cota del monograma
  dim([1210, 2890], [2290, 2890], 90, 'MONOGRAMA HL', { u: P(t, t0 + 3.21, .5), size: 40 });
  // color: azul y naranja, con su código
  const sw = (x, y, col, cod, nom, a0) => {
    const u = e3(P(t, a0, .45)); if (u <= 0) return;
    const r = rect(x, y, x + 470, y + 430);
    camMatrix(ov, 0, 0); ov.fillStyle = col; ov.globalAlpha = 1 - CLARO;
    ov.fillRect(x, y + 430 * (1 - u), 470, 430 * u); ov.setTransform(1, 0, 0, 1, 0, 0);
    line(r, { closed: true, w: LW.thin, c: C.trazo, u, nib: false });
    text(cod, x, y + 490, { size: 38, font: FONT.mono, weight: 500, ls: .1, u: P(t, a0 + .2, .3), nib: false });
    text(nom, x, y + 540, { size: 30, font: FONT.mono, weight: 500, ls: .12, c: C.tenue, u: P(t, a0 + .3, .3), nib: false });
  };
  sw(2720, 1810, C.azul, '#003399', 'AZUL HL', bar(6));
  sw(3300, 1810, C.naranja, '#FF6633', 'NARANJA HL', bar(6) + B);
  // letra: las tres voces del sitio
  const tipo = (x, muestra, font, wgt, nom, a0) => {
    text(muestra, x, 2700, { size: 230, font, weight: wgt, u: P(t, a0, .35) });
    text(nom, x, 2790, { size: 30, font: FONT.mono, weight: 500, ls: .12, c: C.tenue, u: P(t, a0 + .15, .3), nib: false });
  };
  tipo(2720, 'Aa', FONT.titulo, 700, 'POPPINS', bar(6) + 2 * B);
  tipo(3130, 'Aa', FONT.texto, 400, 'OPEN SANS', bar(6) + 2.5 * B);
  tipo(3540, 'Aa', FONT.mono, 500, 'PLEX MONO', bar(6) + 3 * B);
}

// ---------- Escena 4: el sitio en seis secciones ----------
const SECC = ['Inicio', 'Quiénes somos', 'Qué hacemos', 'Cómo lo hacemos', 'Con quién lo hacemos', 'Contáctanos'];
function recorrido(t) {
  const t0 = bar(7);
  const pos = SECC.map((_, i) => [4700 + (i % 3) * 770, i < 3 ? 470 : 930]);
    pos.forEach(([x, y], i) => {
    const a0 = t0 + i * B, u = e3(P(t, a0, .45));
    if (u <= 0) return;
    knock(rect(x, y, x + 650, y + 300));
    line(rect(x, y, x + 650, y + 300), { closed: true, w: LW.det, u, c: C.trazo });
    text('0' + (i + 1), x + 30, y + 70, { size: 36, font: FONT.mono, weight: 500, ls: .1, c: C.naranja, u: P(t, a0 + .2, .2), nib: false });
    text(SECC[i], x + 30, y + 200, { size: SECC[i].length > 16 ? 50 : 58, font: FONT.titulo, weight: 600, u: P(t, a0 + .25, .4) });
  });
  // línea estructural en naranja entre las dos filas: el recorrido
  line([[4700, 860], [6890, 860]], { w: LW.out, c: C.naranja, u: e3(P(t, t0 + 1.2, .9)) });
  text(ESC[3].titulo, 4700, 1500, { size: 100, font: FONT.titulo, weight: 700, u: P(t, t0 + .3, .6), a: vis(t, 3) });
  text(ESC[3].sub, 4705, 1590, { size: 54, font: FONT.texto, c: C.tenue, u: P(t, t0 + .9, .45), a: vis(t, 3) });
}

// ---------- Escena 5: presencia en mapa ----------
function mapa(t) {
  const t0 = bar(9);
  text(ESC[4].titulo, 4200, 1800, { size: 92, font: FONT.titulo, weight: 700, u: P(t, t0 + .3, .6), a: vis(t, 4) });
  text(ESC[4].sub, 4205, 1880, { size: 50, font: FONT.texto, c: C.tenue, u: P(t, t0 + .8, .45), a: vis(t, 4) });
  const R = P(t, t0, 1.2); if (R <= 0) return;
  const [cx, cy] = MAPA.centro, rmax = 1900;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const z = camAt(t).z, rr = Math.max(1.6, 5.2 * z);
  for (const [x, y, o] of MAPA.puntos) {
    const d = Math.hypot(x - cx, y - cy) / rmax; if (d > R) continue;
    const [sx, sy] = S(x, y);
    g.fillStyle = o ? 'rgba(143,176,240,.95)' : 'rgba(143,176,240,.32)';
    g.beginPath(); g.arc(sx, sy, rr, 0, Math.PI * 2); g.fill();
  }
  MAPA.obras.forEach(([x, y], i) => {
    const a0 = t0 + B * 2 + i * B / 2, u = P(t, a0, .25); if (u <= 0) return;
    const [sx, sy] = S(x, y);
    g.fillStyle = C.naranja; g.beginPath(); g.arc(sx, sy, 11 * z * 1.6 * eo(u), 0, Math.PI * 2); g.fill();
    const p = P(t, a0, .9); if (p < 1) { g.strokeStyle = `rgba(255,102,51,${1 - p})`; g.lineWidth = 2; g.beginPath(); g.arc(sx, sy, (12 + 60 * p) * z * 1.6, 0, Math.PI * 2); g.stroke(); }
  });
  const lu = P(t, t0 + BAR + B, .5);
  if (lu > 0) {
    fill(circ(4230, 3460, 14, 20), C.naranja, lu);
    text('7 PAÍSES CON OBRA', 4270, 3475, { size: 40, font: FONT.mono, weight: 500, ls: .1, c: C.naranja, u: lu, nib: false });
  }
}

// ---------- Escena 6: español e inglés ----------
const LEMA = [['Integramos proyectos.', 'We integrate projects.'], ['Construimos confianza.', 'We build trust.'], ['Transformamos industrias.', 'We transform industries.']];
function idiomas(t) {
  const t0 = bar(11);
  text(ESC[5].titulo, 5750, 1900, { size: 96, font: FONT.titulo, weight: 700, u: P(t, t0 + .25, .55), a: vis(t, 5) });
  text(ESC[5].sub, 5755, 1980, { size: 50, font: FONT.texto, c: C.tenue, u: P(t, t0 + .75, .45), a: vis(t, 5) });
  LEMA.forEach(([es, en], i) => {
    const col = i === 2 ? C.naranja : C.blanco, y = 2130 + i * 105;
    const strike = e3(P(t, t0 + BAR / 2 + i * B / 2, .4));
    text(es, 5750, y, { size: 82, font: FONT.titulo, weight: 600, c: col, a: 1 - .55 * strike, u: P(t, t0 + .35 + i * .18, .4) });
    if (strike > 0) line([[5745, y - 28], [5750 + textW(es, 82, FONT.titulo, 600), y - 28]], { w: LW.det, c: C.trazo, u: strike, nib: false });
    text(en, 5750, 2500 + i * 105, { size: 82, font: FONT.titulo, weight: 600, c: col, u: P(t, t0 + BAR + i * .2, .45) });
  });
  // selector ES | EN, como el de la barra del sitio
  const u = P(t, t0 + 1.5 * BAR - .3, .4); if (u <= 0) return;
  const k = e3(P(t, t0 + 1.5 * BAR, .35)), x = 6650, y = 1990;
  knock(rect(x, y - 50, x + 260, y + 50));
  line(rect(x, y - 50, x + 260, y + 50), { closed: true, w: LW.thin, c: C.trazo, u, nib: false });
  fill(rect(x + 6 + k * 124, y - 44, x + 130 + k * 124, y + 44), C.naranja, u);
  text('ES', x + 68, y + 16, { size: 44, font: FONT.titulo, weight: 600, align: 'center', c: k < .5 ? C.tinta : C.blanco, a: u });
  text('EN', x + 192, y + 16, { size: 44, font: FONT.titulo, weight: 600, align: 'center', c: k >= .5 ? C.tinta : C.blanco, a: u });
}

// ---------- Escena 7: el agente ----------
function agente(t) {
  const t0 = bar(13);
  text(ESC[6].titulo, 5750, 2860, { size: 92, font: FONT.titulo, weight: 700, u: P(t, t0 + .25, .55), a: vis(t, 6) });
  text(ESC[6].sub, 5755, 2938, { size: 50, font: FONT.texto, c: C.tenue, u: P(t, t0 + .75, .45), a: vis(t, 6) });
  const nota = (x0, y0, x1, y1, str, a0, col, al) => {
    const u = e3(P(t, a0, .35)); if (u <= 0) return;
    knock(rect(x0, y0, x1, y1));
    line(rect(x0, y0, x1, y1), { closed: true, w: LW.thin, c: col, u, nib: false });
    line(rect(x0 + 10, y0 + 10, x1 - 10, y1 - 10), { closed: true, w: LW.hair, c: col, u, nib: false });
    text(str, al === 'right' ? x1 - 36 : x0 + 36, (y0 + y1) / 2 + 18, { size: 50, font: FONT.texto, weight: 600, align: al, u: P(t, a0 + .35, .55) });
  };
  nota(5750, 3000, 6620, 3130, '¿Han hecho plantas de cemento?', t0 + B, C.trazo, 'left');
  nota(6020, 3170, 7050, 3300, 'Sí: la Planta Columbus.', t0 + 3 * B, C.blanco, 'right');
  const lu = P(t, t0 + 5 * B, .45);
  if (lu > 0) {
    line([[6060, 3300], [6060, 3370], [6300, 3370]], { w: LW.thin, c: C.naranja, u: lu, nib: false });
    text('FUENTE · PROYECTOS / PLANTA COLUMBUS', 6320, 3383, { size: 32, font: FONT.mono, weight: 500, ls: .08, c: C.naranja, u: P(t, t0 + 5 * B + .25, .45), nib: false });
  }
}

// ---------- Escena 8: una puerta para cada quien ----------
const PUERTAS = ['Cotizar un proyecto', 'Ser proveedor', 'Trabajar con HL', 'Buzón ético'];
function puertas(t) {
  const t0 = bar(15);
  text(ESC[7].titulo, 1350, 3110, { size: 92, font: FONT.titulo, weight: 700, u: P(t, t0 + .25, .55), a: vis(t, 7) });
  text(ESC[7].sub, 1355, 3188, { size: 50, font: FONT.texto, c: C.tenue, u: P(t, t0 + .75, .45), a: vis(t, 7) });
  const o = [1480, 3500], u0 = P(t, t0 + .3, .3);
  if (u0 > 0) { fill(circ(o[0], o[1], 34 * u0, 30), C.naranja); }
  PUERTAS.forEach((s, i) => {
    const y = 3290 + i * 130, a0 = t0 + B * (2 + i), u = e3(P(t, a0, .45)); if (u <= 0) return;
    line([o, [1800, o[1]], [1950, y], [2300, y]], { w: LW.det, c: C.trazo, u });
    const ub = P(t, a0 + .25, .35); if (ub <= 0) return;
    knock(rect(2300, y - 55, 3600, y + 55));
    line(rect(2300, y - 55, 3600, y + 55), { closed: true, w: LW.thin, c: C.trazo, u: ub, nib: false });
    text(s, 2350, y + 20, { size: 56, font: FONT.titulo, weight: 600, u: P(t, a0 + .35, .4) });
    text('→', 3540, y + 20, { size: 56, font: FONT.titulo, weight: 600, align: 'right', c: C.naranja, a: ub });
  });
}

// ---------- Escena 9: sello, plano completo y cierre en modo claro ----------
function sello(t) {
  const a0 = bar(17), u = P(t, a0 - .06, .14); if (u <= 0) return;
  const sc = 1 + .35 * (1 - eo(u)), rot = -.12, x = 640, y = 3560;
  f.setTransform(1, 0, 0, 1, 0, 0);
  camMatrix(f, x, y, rot); const z = camAt(t).z;
  f.scale(sc, sc);
  f.globalCompositeOperation = 'lighter'; f.globalAlpha = Math.min(1, u * 1.4);
  f.strokeStyle = 'rgb(0,255,0)'; f.lineWidth = 16; f.strokeRect(-460, -110, 920, 220); f.lineWidth = 6; f.strokeRect(-436, -86, 872, 172);
  f.fillStyle = 'rgb(0,255,0)'; f.font = `700 128px "${FONT.titulo}"`; f.textAlign = 'center'; f.textBaseline = 'middle'; f.letterSpacing = '6px';
  f.fillText('RENOVADO', 0, 6); f.letterSpacing = '0px';
  f.globalAlpha = 1; f.globalCompositeOperation = 'source-over'; f.setTransform(1, 0, 0, 1, 0, 0);
}
// recorrido final: una línea naranja une las figuras en el orden en que se dibujaron y termina en el rótulo
const RECAP = [[1750, 2350], [3220, 2050], [5800, 860], [4900, 2650], [6400, 2400], [6400, 3240], [2950, 3550], [1150, 3560]];
function recap(t) { const u = e3(P(t, 36.9, 1.0)); if (u > 0) line(RECAP, { w: LW.out * 1.6, c: C.naranja, u }); }
function cierre(t) {
  const v = e3(P(t, 37.6, .45)); if (v <= 0) return;
  const o = ov; o.setTransform(1, 0, 0, 1, 0, 0);
  const vg = o.createRadialGradient(W / 2, 400, 0, W / 2, 400, 1150); vg.addColorStop(0, 'rgba(7,26,64,.97)'); vg.addColorStop(.3, 'rgba(7,26,64,.95)'); vg.addColorStop(.55, 'rgba(7,26,64,.86)'); vg.addColorStop(1, 'rgba(7,26,64,.62)');
  o.globalAlpha = v; o.fillStyle = vg; o.fillRect(0, 0, W, H); o.globalAlpha = 1;
  const px = 560, py = 450, pw = 800, ph = 330, cx = W / 2;
  // barra naranja de los títulos del sitio (48 × 4 a escala) y «Web HL» escrito con la punta
  const bu = e3(P(t, 37.7, .3));
  if (bu > 0) { o.fillStyle = C.naranja; o.fillRect(cx - 48 * bu, 184, 96 * bu, 8); }
  const esc = (str, y, font, col, ls, u) => {
    if (u <= 0) return; o.font = font; o.fillStyle = col; o.textAlign = 'center'; o.letterSpacing = ls;
    const w = o.measureText(str).width; o.save(); o.beginPath(); o.rect(cx - w / 2 - 8, y - 200, (w + 16) * u, 260); o.clip(); o.fillText(str, cx, y); o.restore(); o.letterSpacing = '0px';
    if (u < 1) { const nx = cx - w / 2 + w * u, ny = y - 40; const gr = o.createRadialGradient(nx, ny, 0, nx, ny, 26); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); o.fillStyle = gr; o.fillRect(nx - 26, ny - 26, 52, 52); }
  };
  esc('Web HL', 330, `700 128px "${FONT.titulo}"`, C.blanco, '-2px', e3(P(t, 37.75, .5)));
  esc(ESC[8].sub, 392, `400 40px "${FONT.texto}"`, C.tenue, '0px', P(t, 38.0, .35));
  // placa blanca: contorno trazado, cotas naranjas, relleno y logo con fundido
  const u = e3(P(t, 37.8, .42));
  if (u > 0) {
    const per = [[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph], [px, py]];
    const L = 2 * (pw + ph) * u; let acc = 0; o.strokeStyle = C.blanco; o.lineWidth = 2.5; o.beginPath(); o.moveTo(px, py); let head = [px, py];
    for (let i = 1; i < per.length; i++) { const l = Math.hypot(per[i][0] - per[i - 1][0], per[i][1] - per[i - 1][1]); if (acc + l >= L) { const k = (L - acc) / l; head = [per[i - 1][0] + (per[i][0] - per[i - 1][0]) * k, per[i - 1][1] + (per[i][1] - per[i - 1][1]) * k]; o.lineTo(...head); break; } acc += l; o.lineTo(...per[i]); head = per[i]; }
    o.stroke();
    if (u < 1) { const gr = o.createRadialGradient(head[0], head[1], 0, head[0], head[1], 24); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); o.fillStyle = gr; o.fillRect(head[0] - 24, head[1] - 24, 48, 48); }
  }
  const cu = e3(P(t, 38.02, .3));
  if (cu > 0) {
    o.strokeStyle = C.naranja; o.fillStyle = C.naranja; o.lineWidth = 2;
    const yb = py + ph + 34, xr = px + pw + 34, m = (px + px + pw) / 2, mv = py + ph / 2;
    o.beginPath(); o.moveTo(m - pw / 2 * cu, yb); o.lineTo(m + pw / 2 * cu, yb); o.moveTo(px, py + ph + 12); o.lineTo(px, yb + 12); o.moveTo(px + pw, py + ph + 12); o.lineTo(px + pw, yb + 12);
    o.moveTo(xr, mv - ph / 2 * cu); o.lineTo(xr, mv + ph / 2 * cu); o.moveTo(px + pw + 12, py); o.lineTo(xr + 12, py); o.moveTo(px + pw + 12, py + ph); o.lineTo(xr + 12, py + ph); o.stroke();
    if (cu >= 1) for (const [x, y, dx, dy] of [[px, yb, 1, 0], [px + pw, yb, -1, 0], [xr, py, 0, 1], [xr, py + ph, 0, -1]]) { o.beginPath(); o.moveTo(x, y); o.lineTo(x + dx * 16 - dy * 5, y + dy * 16 + dx * 5); o.lineTo(x + dx * 16 + dy * 5, y + dy * 16 - dx * 5); o.closePath(); o.fill(); }
  }
  const fu = e3(P(t, 38.15, .25));
  if (fu > 0) {
    o.globalAlpha = fu; o.fillStyle = '#FFFFFF'; o.beginPath(); o.roundRect(px, py, pw, ph, 6); o.fill();
    o.globalAlpha = e3(P(t, 38.22, .35)); o.drawImage(LOGO, Math.round(px + (pw - LOGO.width) / 2), Math.round(py + (ph - LOGO.height) / 2)); o.globalAlpha = 1;
  }
}

export const EV = [
  { t: 4.29, type: 'papel' },
  { t: bar(17), type: 'sello' },
];

export function renderFilm(t) {
  const c = camAt(t); { const k = t - bar(17); if (k > 0 && k < .3) c.y += 14 * Math.exp(-k * 18) * Math.sin(k * 90) / c.z * .3; } setCam(c); _z = c.z; CLARO = 0; clear();
  encabezado(t); rotulo(t);
  if (t >= bar(4)) identidad(t);
  if (t >= bar(7)) recorrido(t);
  if (t >= bar(9)) mapa(t);
  if (t >= bar(11)) idiomas(t);
  if (t >= bar(13)) agente(t);
  if (t >= bar(15)) puertas(t);
  sello(t);
  nibs();
  calco(t);
  cierre(t);
  return { sheet: [SW, SH], cam: c, seed: 3, claro: CLARO, fade: 0 };
}
