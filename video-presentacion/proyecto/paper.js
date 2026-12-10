// Compositor del plano (WebGL2), adaptado del de Blueprint (Lemo-Opuscar) a la identidad del sitio de Grupo HL:
// papel azul noche (#071A40 → #00226A, tokens.css) con la retícula de las bandas oscuras, mesa azul 950 (#040F26).
// Búfer de tinta: líneas en su color real (blanco, trazo #8FB0F0, naranja #FF6633) sobre negro; el negro tapa (líneas ocultas).
// Búfer fx: R = sombra proyectada, G = sello naranja (con grano de goma). Overlay: color pleno encima (muestras, papel de calco, cierre).
const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const FS = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D ink, fx, ov;
uniform vec2 res, sheet;
uniform vec4 cam;
uniform float seed, fade, claro;
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031 + seed*.0173); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<5;i++){ s += a*vn(p); p = p*2.03 + 17.1; a *= .5; } return s; }
vec2 toSheet(vec2 s){ vec2 d = (s - res*.5)/cam.z; return d + cam.xy; }
float gridLine(float x, float cell, float w){ float d = abs(fract(x/cell + .5) - .5)*cell; return 1. - smoothstep(w*.5, w*.5 + 1.2/cam.z, d); }
vec3 paper(vec2 p){
  float n1 = fbm(p/900.), n2 = fbm(vec2(p.x/1600., p.y/80.) + 3.), n3 = fbm(p/210. + 9.);
  vec3 dark = vec3(.024,.086,.212), light = vec3(.012,.145,.360);   // ≈ #061636 → #03255C
  float m = clamp(.30 + .55*(n1-.3) + .10*(n2-.5) + .08*(n3-.5) + .20*(p.x/sheet.x), 0., 1.);
  vec3 c = mix(dark, light, m);
  float fib = vn(p*.55)*.5 + vn(p*1.7)*.5;
  c *= .975 + .045*fib;
  // retícula del plano: celda de 120 u (fina) y 600 u (mayor), en trazo #8FB0F0
  vec3 trazo = vec3(.561,.690,.941);
  float gw = max(1.1/cam.z, 1.2);
  float gf = max(gridLine(p.x, 120., gw), gridLine(p.y, 120., gw));
  float gm = max(gridLine(p.x, 600., gw*1.6), gridLine(p.y, 600., gw*1.6));
  c = mix(c, trazo, gf*.055 + gm*.06);
  // un doblez suave en cruz (el plano estuvo doblado)
  float fx = p.x - sheet.x*.5, fy = p.y - sheet.y*.5;
  c *= 1. + .035*sign(fx)*exp(-fx*fx/400.) + .03*sign(fy)*exp(-fy*fy/400.);
  // bordes apenas más claros
  float e = min(min(p.x, sheet.x - p.x), min(p.y, sheet.y - p.y));
  c = mix(c, c*1.35 + .02, smoothstep(70., 0., e + 50.*(fbm(p/60.)-.5))*.6);
  return c;
}
void main(){
  vec2 s = vec2(uv.x, 1.-uv.y)*res;
  vec2 p = toSheet(s);
  vec4 F = texture(fx, uv), Fb = textureLod(fx, uv, 3.);
  float inside = step(0., p.x)*step(p.x, sheet.x)*step(0., p.y)*step(p.y, sheet.y);
  vec3 deskC = vec3(.016,.059,.149) * (.85 + .2*fbm(p/30.));
  vec3 col = deskC;
  vec2 sp2 = p - vec2(14., 22.);
  float shadowIn = step(0., sp2.x)*step(sp2.x, sheet.x)*step(0., sp2.y)*step(sp2.y, sheet.y);
  col *= 1. - .6*shadowIn*(1.-inside);
  if (inside > .5) {
    vec3 pc = paper(p);
    vec4 I0 = texture(ink, uv), I1 = textureLod(ink, uv, 1.6), I2 = textureLod(ink, uv, 2.8);
    float L0 = max(I0.r, max(I0.g, I0.b)), L1 = max(I1.r, max(I1.g, I1.b)), L2 = max(I2.r, max(I2.g, I2.b));
    vec3 lc = L0 > .004 ? I0.rgb / L0 : (L1 > .004 ? I1.rgb / L1 : vec3(1.));
    float grainK = .88 + .12*smoothstep(.2, .8, vn(p*.9 + 3.));
    float L = clamp(L0*grainK + L1*.12 + L2*.06, 0., 1.);
    pc = mix(pc, lc, L*.97);
    // modo claro (cierre): papel blanco con retícula azul; las líneas pasan a azul 600
    vec3 cl = vec3(1.);
    cl = mix(cl, vec3(0.,.2,.6), (max(gridLine(p.x,120.,1.1/cam.z), gridLine(p.y,120.,1.1/cam.z))*.05 + max(gridLine(p.x,600.,1.8/cam.z), gridLine(p.y,600.,1.8/cam.z))*.07));
    cl = mix(cl, vec3(0.,.2,.6), L*.07);
    pc = mix(pc, cl, claro);
    col = pc;
  }
  col *= 1. - .55*clamp(Fb.r*.5 + F.r*.5, 0., 1.);
  float st = F.g;
  if (st > .001) {
    float holes = smoothstep(.12, .45, vn(p*.45 + 11.)*.6 + fbm(p/6.)*.6);
    vec3 nar = vec3(1., .40, .20);
    col = mix(col, nar*(.9 + .15*fbm(p/20.)), clamp(st*holes*1.05, 0., .94));
  }
  vec2 q = uv - .5; col *= 1. - .18*dot(q, q)*2.2*(1.-claro);
  vec4 O = texture(ov, uv);
  col = col*(1.-O.a) + O.rgb;
  col *= 1. - fade;
  o = vec4(col, 1.);
}`;

export function makePaper(canvas, W, H) {
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = (unit) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  const tInk = tex(0), tFx = tex(1), tOv = tex(2);
  const U = n => gl.getUniformLocation(pr, n);
  gl.uniform1i(U('ink'), 0); gl.uniform1i(U('fx'), 1); gl.uniform1i(U('ov'), 2);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return (inkC, fxC, ovC, o) => {
    gl.viewport(0, 0, W, H);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tInk); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, inkC); gl.generateMipmap(gl.TEXTURE_2D);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tFx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fxC); gl.generateMipmap(gl.TEXTURE_2D);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tOv); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ovC); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform2f(U('res'), W, H); gl.uniform2f(U('sheet'), o.sheet[0], o.sheet[1]);
    gl.uniform4f(U('cam'), o.cam.x, o.cam.y, o.cam.z, 0);
    gl.uniform1f(U('seed'), o.seed ?? 3); gl.uniform1f(U('fade'), o.fade ?? 0); gl.uniform1f(U('claro'), o.claro ?? 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
