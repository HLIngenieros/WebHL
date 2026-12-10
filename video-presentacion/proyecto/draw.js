// Motor de dibujo del plano, adaptado del de Blueprint (Lemo-Opuscar): coordenadas de hoja → cámara → pantalla;
// toda la geometría son polilíneas para poder "dibujarla por longitud" con una punta que brilla.
// Colores y fuentes: solo los del sitio (design/tokens.css y public/fonts/).
export const W = 1920, H = 1080;
export const inkC = document.createElement('canvas'); inkC.width = W; inkC.height = H;
export const fxC = document.createElement('canvas'); fxC.width = W; fxC.height = H;
export const ovC = document.createElement('canvas'); ovC.width = W; ovC.height = H;
export const g = inkC.getContext('2d'), f = fxC.getContext('2d'), ov = ovC.getContext('2d');
export const TAU = Math.PI * 2;
export const cam = { x: 3600, y: 2000, z: .3 };
export const LW = { out: 3.4, det: 2.2, thin: 1.4, hair: 1.0 };
export const C = {
  blanco: '#F4F7FC',   // --hl-blanco (algo tibio para que la mezcla no queme)
  trazo: '#8FB0F0',    // --hl-trazo: líneas de dibujo y antetítulos sobre azul noche
  tenue: '#A7B4CB',    // --noche-tenue: texto secundario sobre azul noche
  naranja: '#FF6633',  // --hl-naranja: acento puntual (cotas, marcas, sello)
  azul: '#003399',     // --azul-600
  noche: '#071A40',    // --azul-900
  tinta: '#14181C',    // --hl-tinta
  gris: '#56606A',     // --muted
  linea: '#D5DBE3',    // --line
  niebla: '#EEF2FB',   // --azul-50
};
export const FONT = { titulo: 'Poppins', texto: 'Open Sans', mono: 'IBM Plex Mono' };
let zp = 1;
export function setCam(c) { Object.assign(cam, c); zp = Math.pow(cam.z / .5, .65); }
export const lw = w => w * zp;
export function clear() {
  for (const c of [g, f]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); }
  ov.setTransform(1, 0, 0, 1, 0, 0); ov.globalAlpha = 1; ov.clearRect(0, 0, W, H);
}
export function S(x, y) { return [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2]; }
export function camMatrix(ctx, x = 0, y = 0, rot = 0, sc = 1) {
  const [sx, sy] = S(x, y), c = Math.cos(rot) * cam.z * sc, s = Math.sin(rot) * cam.z * sc;
  ctx.setTransform(c, s, -s, c, sx, sy);
}
export function plen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
export function trunc(p, u) {
  if (u >= 1) return [p, null]; if (u <= 0) return [[], null];
  const L = plen(p) * u; let acc = 0; const out = [p[0]];
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + l >= L) { const k = (L - acc) / (l || 1); const q = [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k]; out.push(q); return [out, q]; }
    acc += l; out.push(p[i]);
  }
  return [out, p[p.length - 1]];
}
const DASH = { center: [60, 12, 10, 12], hidden: [18, 12], dot: [3, 12] };
function pathScreen(ctx, pts, closed) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) { const [x, y] = S(pts[i][0], pts[i][1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  if (closed) ctx.closePath();
}
export const NIBS = [];
const rgba = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
// Línea: o = {w, dash, closed, u (avance 0-1), c (color), a (opacidad), nib}
export function line(pts, o = {}) {
  if (!pts || pts.length < 2) return;
  const u = o.u ?? 1; if (u <= 0) return;
  let P = pts, closed = o.closed;
  if (u < 1) { const [tp, nib] = trunc(closed ? [...pts, pts[0]] : pts, u); P = tp; closed = false; if (nib && o.nib !== false) NIBS.push([nib[0], nib[1], o.c || C.blanco]); }
  if (P.length < 2) return;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.strokeStyle = rgba(o.c || C.blanco, o.a ?? 1);
  g.lineWidth = lw(o.w ?? LW.det); g.lineCap = o.cap || 'round'; g.lineJoin = 'round';
  if (o.dash) { g.setLineDash((DASH[o.dash] || o.dash).map(x => x * cam.z)); g.lineDashOffset = (o.dashOff || 0) * cam.z; } else g.setLineDash([]);
  pathScreen(g, P, closed); g.stroke(); g.setLineDash([]);
}
export function knock(pts) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; pathScreen(g, pts, true); g.fill(); }
export function fill(pts, c = C.blanco, a = 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = rgba(c, a); pathScreen(g, pts, true); g.fill(); }
export const circ = (cx, cy, r, n = 64, a0 = 0, a1 = TAU) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; };
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// Texto (tamaño en unidades de hoja); u = avance de escritura de izquierda a derecha, con la punta que brilla
export function text(str, x, y, o = {}) {
  const size = o.size ?? 40, u = o.u ?? 1; if (u <= 0 || !str) return 0;
  const ctx = o.ctx || g;
  camMatrix(ctx, x, y, o.rot || 0);
  ctx.font = `${o.weight || 400} ${size}px "${o.font || FONT.texto}"`;
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
  ctx.letterSpacing = (o.ls || 0) * size + 'px';
  const wdt = ctx.measureText(str).width;
  ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = o.c || C.blanco;
  if (u < 1) {
    const x0 = o.align === 'center' ? -wdt / 2 : o.align === 'right' ? -wdt : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(x0 - 6, -size * 1.4, wdt * u + 6, size * 2.2); ctx.clip();
    ctx.fillText(str, 0, 0); ctx.restore();
    if (o.nib !== false && ctx === g) NIBS.push([x + x0 + wdt * u, y - size * .35, o.c || C.blanco]);
  } else ctx.fillText(str, 0, 0);
  ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.letterSpacing = '0px';
  return wdt;
}
export function textW(str, size, font = FONT.texto, weight = 400, ls = 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.font = `${weight} ${size}px "${font}"`; g.letterSpacing = ls * size + 'px'; const w = g.measureText(str).width; g.letterSpacing = '0px'; return w; }
export function arrow(p, dir, c, len = 26, wid = 7) {
  const [tx, ty] = dir, nx = -ty, ny = tx;
  fill([p, [p[0] + tx * len + nx * wid, p[1] + ty * len + ny * wid], [p[0] + tx * len - nx * wid, p[1] + ty * len - ny * wid]], c);
}
// Cota: p1-p2 desplazada `off` por la normal, con su rótulo en Plex Mono (en naranja, como en el sitio)
export function dim(p1, p2, off, label, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return;
  const c = o.c || C.naranja;
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L, nx = -ty, ny = tx;
  const sg = Math.sign(off) || 1, gap = 14, ext = 24;
  const a = [p1[0] + nx * off, p1[1] + ny * off], b = [p2[0] + nx * off, p2[1] + ny * off];
  if (off) {
    line([[p1[0] + nx * gap * sg, p1[1] + ny * gap * sg], [a[0] + nx * ext * sg, a[1] + ny * ext * sg]], { w: LW.hair, u: Math.min(1, u * 2), c, nib: false });
    line([[p2[0] + nx * gap * sg, p2[1] + ny * gap * sg], [b[0] + nx * ext * sg, b[1] + ny * ext * sg]], { w: LW.hair, u: Math.min(1, u * 2), c, nib: false });
  }
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], uu = Math.max(0, Math.min(1, u * 1.4 - .2));
  if (uu > 0) {
    const h = uu / 2;
    line([mid, [mid[0] - tx * L * h, mid[1] - ty * L * h]], { w: LW.thin, c, nib: false });
    line([mid, [mid[0] + tx * L * h, mid[1] + ty * L * h]], { w: LW.thin, c, nib: false });
    if (uu >= 1) { arrow(a, [tx, ty], c); arrow(b, [-tx, -ty], c); }
  }
  if (label && u > .6) {
    let ang = Math.atan2(ty, tx); if (ang > Math.PI / 2 + .01) ang -= Math.PI; if (ang < -Math.PI / 2 - .01) ang += Math.PI;
    const up = [Math.sin(ang), -Math.cos(ang)], sz = o.size ?? 36;
    text(label, mid[0] + up[0] * 16, mid[1] + up[1] * 16, { size: sz, align: 'center', rot: ang, font: FONT.mono, weight: 500, ls: .12, c, u: Math.min(1, (u - .6) / .4), nib: false });
  }
}
// Burbuja de eje (P2 del sitio): círculo con letra o número, y su eje punteado
export function burbuja(x, y, r, lab, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return;
  knock(circ(x, y, r, 40));
  line(circ(x, y, r, 48, -Math.PI / 2, -Math.PI / 2 + TAU), { w: LW.thin, u: Math.min(1, u * 1.5), c: o.c || C.trazo, nib: false });
  if (u > .5) text(lab, x, y + r * .36, { size: r * 1.0, align: 'center', font: FONT.titulo, weight: 600, c: o.c || C.trazo, a: Math.min(1, (u - .5) * 2) });
}
export function nibs(a = 1) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  for (const [x, y, c] of NIBS) {
    const [sx, sy] = S(x, y), R = 22 * zp; const gr = g.createRadialGradient(sx, sy, 0, sx, sy, R);
    gr.addColorStop(0, rgba(C.blanco, a)); gr.addColorStop(.25, rgba(c, .5 * a)); gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.fillRect(sx - R, sy - R, 2 * R, 2 * R);
  }
  NIBS.length = 0;
}
// Sombra proyectada (fx R) y sello (fx G)
export function fxShadow(pts, a, blur) { f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'lighter'; f.filter = blur ? `blur(${blur * cam.z}px)` : 'none'; f.fillStyle = `rgba(255,0,0,${a})`; pathScreen(f, pts, true); f.fill(); f.filter = 'none'; f.globalCompositeOperation = 'source-over'; }
// Muestreo de un path SVG en polilíneas (una por subtrazo), en coordenadas de hoja
const svgNS = 'http://www.w3.org/2000/svg';
export function samplePath(d, n = 160) {
  const svg = document.createElementNS(svgNS, 'svg'); svg.style.position = 'absolute'; svg.style.left = '-9999px'; document.body.appendChild(svg);
  const subs = d.match(/M[^M]*/g) || [d];
  const out = subs.map(sd => {
    const p = document.createElementNS(svgNS, 'path'); p.setAttribute('d', sd); svg.appendChild(p);
    const L = p.getTotalLength(), k = Math.max(8, Math.round(n * Math.min(1, L / 300))), pts = [];
    for (let i = 0; i <= k; i++) { const q = p.getPointAtLength(L * i / k); pts.push([q.x, q.y]); }
    return pts;
  });
  svg.remove(); return out;
}
export const xf = (pts, tx, ty, sc = 1) => pts.map(([x, y]) => [tx + x * sc, ty + y * sc]);
