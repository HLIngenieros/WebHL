// Documentos para la página Documentos (D3, plan AG.11; rehecho el 2-dic con la estructura del Plan V y la identidad v3).
// Arma en PDF, en español e inglés, lo que el sitio ya publica: portafolio de proyectos, brochure corporativo, Qué hacemos
// (tipos de proyecto, industrias y capacidades), política de gestión integral, Reglas de Oro con PIENSA® y sedes y contacto.
// Salen en documentos-web/<carpeta>/ con los mismos nombres que en public/documentos/ y un documentos-web/LEEME.md con sus
// datos. Juan David los revisa; lo aprobado se copia tal cual a public/documentos/ (y se ajusta src/content/documentos.yaml).
// Uso: node design/documentos.mjs        (necesita Playwright, ya instalado para las pruebas)
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { chromium } from 'playwright';
import { UNIDADES, SINGULAR, PAISES } from '../src/i18n/ui.ts';
import { RUTAS } from '../src/i18n/rutas.ts';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'documentos-web');
const C = (p) => join(RAIZ, 'src', 'content', p);
const leer = (p) => parse(readFileSync(p, 'utf8'));
const frente = (p) => parse(readFileSync(p, 'utf8').split(/^---$/m)[1]);
const coleccion = (d) => readdirSync(C(d)).filter((f) => f.endsWith('.yaml')).map((f) => ({ id: f.replace('.yaml', ''), ...leer(C(`${d}/${f}`)) })).sort((a, b) => a.orden - b.orden);

const sitio = leer(C('sitio.yaml'))[0];
const sedes = leer(C('sedes.yaml'));
const certs = leer(C('certificaciones.yaml')).filter((c) => c.id.startsWith('iso'));
const tipos = leer(C('tipos.yaml')).sort((a, b) => a.orden - b.orden);
const capacidades = coleccion('capacidades');
const industrias = coleccion('sectores');
const proyectos = coleccion('proyectos').filter((p) => p.visibilidad !== 'discreta'); // D6: las discretas no van en piezas
const pagina = (n, lang) => frente(C(`paginas/${n}.${lang}.md`));

const hoy = new Date();
const EDAD = hoy.getFullYear() - sitio.fundacion;
const FECHA = hoy.toISOString().slice(0, 10);
const MES = `${String(hoy.getMonth() + 1).padStart(2, '0')}-${hoy.getFullYear()}`;

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tx = (o, lang) => (o && typeof o === 'object' ? o[lang] ?? o.es : o);
const de = (x, lang) => x[lang] ?? x.es;
const num = (v, lang) => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', { useGrouping: 'always' }).format(v);
const medida = (v, u, lang) => (!u ? num(v, lang) : u === 'pct' ? `${num(v, lang)}${lang === 'es' ? ' ' : ''}%` : `${num(v, lang)} ${(v === 1 && SINGULAR[u]?.[lang]) || UNIDADES[u][lang]}`);
const TIPOS_MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const datos = (ruta) => `data:${TIPOS_MIME[extname(ruta).toLowerCase()]};base64,${readFileSync(ruta).toString('base64')}`;
const fuente = (archivo) => datos(join(RAIZ, 'public/fonts', archivo));
// El monograma del repo trae el azul anterior: en los PDF va con el azul corporativo de la identidad v3.
const MONO = readFileSync(join(RAIZ, 'src/assets/marca/monograma-hl.svg'), 'utf8').replace(/<!--.*?-->/s, '').replaceAll('#0B509E', '#003399');
const URL_SITIO = 'hlingenieros.com';
const ruta = (k, lang) => RUTAS[k][lang];

const T = {
  es: {
    grupo: 'Grupo HL', antes: 'antes HL Ingenieros', razon: 'HL Ingenieros S.A.', anios: 'años', desde: 'desde', paises: 'países con obra', proyectosN: 'proyectos en el portafolio',
    rev: 'Rev.', hoja: 'Hoja', cliente: 'Cliente', lugar: 'Lugar', tipo: 'Tipo de proyecto', capacidades: 'Capacidades', rol: 'Rol de HL', duracion: 'Duración', hh: 'Horas hombre',
    roles: { contratista: 'Contratista', subcontratista: 'Subcontratista', consorcio: 'Consorcio' },
    portafolio: ['Portafolio', 'de proyectos'], portafolioTxt: (n) => `${n} proyectos ready-to-build de misión crítica para la minería, el cemento y otros sectores, con su cliente, alcance y cifras.`,
    brochure: ['Presentación', 'corporativa'],
    queHacemos: ['Qué', 'hacemos'],
    quienes: 'Quiénes somos', mueve: 'Lo que nos mueve', mision: 'Misión', valores: 'Valores corporativos', tiposT: 'Tipos de proyecto', industriasT: 'Industrias', capacidadesT: 'Capacidades',
    capacidadesTxt: 'Procura y cuatro disciplinas de construcción y montaje, integradas bajo un solo responsable.',
    certT: 'Certificaciones', presencia: 'Presencia en la región', sedesT: 'Sedes', contacto: 'Contacto', referencias: 'Proyectos de referencia', ejemplo: 'Ejemplo',
    politica: ['Política de', 'gestión integral'], compromisos: 'Nos comprometemos con', cimiento: 'Base', cubierta: 'Sistema',
    reglas: ['Reglas de Oro HSE', 'y PIENSA®'], reglasTxt: 'Diez reglas que todo trabajador del Grupo HL conoce y aplica, y la metodología con que se enseñan.', piensaT: 'PIENSA®',
    directorio: ['Sedes', 'y contacto'], directorioTxt: 'Dónde estamos y a qué canal escribir según su solicitud.', telefono: 'Teléfono', direccion: 'Dirección',
    canales: 'Canales en línea', canal: [['Cotizaciones y proyectos', 'contacto'], ['Proveedores', 'proveedores'], ['Trabaje con nosotros', 'trabaje'], ['Vacantes', 'vacantes'], ['Buzón ético · confidencial', 'buzon']],
    correo: 'Correo general', publicado: `Contenido publicado en ${URL_SITIO}`, mas: 'Más en',
  },
  en: {
    grupo: 'Grupo HL', antes: 'formerly HL Ingenieros', razon: 'HL Ingenieros S.A.', anios: 'years', desde: 'since', paises: 'countries with projects', proyectosN: 'projects in the portfolio',
    rev: 'Rev.', hoja: 'Sheet', cliente: 'Client', lugar: 'Location', tipo: 'Project type', capacidades: 'Capabilities', rol: "HL's role", duracion: 'Duration', hh: 'Man-hours',
    roles: { contratista: 'Contractor', subcontratista: 'Subcontractor', consorcio: 'Consortium' },
    portafolio: ['Project', 'portfolio'], portafolioTxt: (n) => `${n} mission-critical ready-to-build projects for mining, cement and other sectors, with their client, scope and figures.`,
    brochure: ['Company', 'profile'],
    queHacemos: ['What', 'we do'],
    quienes: 'Who we are', mueve: 'What drives us', mision: 'Mission', valores: 'Corporate values', tiposT: 'Project types', industriasT: 'Industries', capacidadesT: 'Capabilities',
    capacidadesTxt: 'Procurement and four construction and installation disciplines, integrated under a single point of responsibility.',
    certT: 'Certifications', presencia: 'Presence in the region', sedesT: 'Offices', contacto: 'Contact', referencias: 'Reference projects', ejemplo: 'Example',
    politica: ['Integrated', 'management policy'], compromisos: 'We are committed to', cimiento: 'Foundation', cubierta: 'System',
    reglas: ['HSE Golden Rules', 'and PIENSA®'], reglasTxt: 'Ten rules every Grupo HL worker knows and applies, and the method used to teach them.', piensaT: 'PIENSA®',
    directorio: ['Offices', 'and contact'], directorioTxt: 'Where we are and which channel to use for your request.', telefono: 'Phone', direccion: 'Address',
    canales: 'Online channels', canal: [['Quotes and projects', 'contacto'], ['Suppliers', 'proveedores'], ['Careers', 'trabaje'], ['Jobs', 'vacantes'], ['Ethics line · confidential', 'buzon']],
    correo: 'General email', publicado: `Content published at ${URL_SITIO}`, mas: 'More at',
  },
};

// Identidad v3 (design/tokens.css): azul #003399 y azul noche, naranja solo como relleno o sobre azul oscuro, Poppins para
// títulos y cifras, Open Sans para el texto, Plex Mono solo para códigos (su subconjunto no trae tildes ni ñ).
const CSS = `
@font-face { font-family: Poppins; font-weight: 600; src: url(${fuente('poppins-600.woff2')}) format('woff2'); }
@font-face { font-family: Poppins; font-weight: 700; src: url(${fuente('poppins-700.woff2')}) format('woff2'); }
@font-face { font-family: "Open Sans"; font-weight: 400 600; src: url(${fuente('open-sans-var.woff2')}) format('woff2'); }
@font-face { font-family: "IBM Plex Mono"; font-weight: 500; src: url(${fuente('plex-mono-500.woff2')}) format('woff2'); }
@page { size: A4; margin: 16mm 16mm 20mm; }
@page portada { margin: 0; }
* { box-sizing: border-box; }
:root { --azul: #003399; --noche: #071A40; --noche-950: #040F26; --naranja: #FF6633; --senal: #E2541F; --tinta: #14181C; --muted: #56606A;
  --papel: #EEF2FB; --linea: #D5DBE3; --tenue: #A7B4CB; --trazo: #8FB0F0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Open Sans", Arial, sans-serif; font-size: 10pt; line-height: 1.55; color: var(--tinta); }
h1, h2, h3 { margin: 0; font-family: Poppins, Arial, sans-serif; line-height: 1.12; text-wrap: balance; }
p { margin: 0 0 2.5mm; }
a { color: var(--azul); text-decoration: none; }
.et { font-weight: 600; font-size: 8pt; line-height: 1.4; color: var(--muted); }
.dato { font-family: "IBM Plex Mono", Consolas, monospace; font-weight: 500; font-size: 7pt; letter-spacing: .12em; text-transform: uppercase; }
.salto { break-before: page; }

/* Rótulo de plano (pod P1): franja de señal, marca, código y nombre del documento */
.rotulo { display: inline-grid; grid-template-columns: 5px auto auto auto; border: 1px solid var(--linea); border-radius: 4px; overflow: hidden; background: #fff; margin-bottom: 10mm; }
.rotulo::before { content: ""; background: var(--senal); }
.rotulo > span { display: flex; align-items: center; gap: 2mm; padding: 1.5mm 3mm; }
.rotulo > span + span { border-left: 1px solid var(--linea); }
.rotulo svg { width: 5.5mm; height: auto; display: block; }
.rotulo .marca { font-family: Poppins; font-weight: 700; font-size: 8.5pt; letter-spacing: .04em; }
.rotulo .cod { color: var(--azul); }
.rotulo .nom { font-weight: 600; font-size: 8pt; color: var(--muted); }

/* Cota de plano (como la del hero) */
.cota { position: relative; height: 9px; border-inline: 1px solid var(--senal); margin: 6mm 0; }
.cota::before { content: ""; position: absolute; left: 0; right: 0; top: 4px; border-top: 1px solid var(--senal); }

/* Portada: la foto bajo el velo azul noche, anclada abajo como el hero del Inicio (opción B) */
.portada { page: portada; position: relative; height: 297mm; overflow: hidden; background: var(--noche-950); color: #fff; break-after: page; }
.portada .fondo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.portada .velo { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(4,15,38,.97) 0%, rgba(4,15,38,.9) 45%, rgba(4,15,38,.4) 72%, rgba(4,15,38,.25) 100%); }
.portada .dentro { position: relative; height: 100%; padding: 16mm; display: flex; flex-direction: column; }
.portada .rotulo { background: rgba(4,15,38,.6); border-color: rgba(255,255,255,.3); }
.portada .rotulo > span + span { border-color: rgba(255,255,255,.3); }
.portada .rotulo .cod { color: var(--trazo); }
.portada .rotulo .nom { color: var(--tenue); }
.portada .abajo { margin-top: auto; }
.portada .cota { border-color: rgba(255,255,255,.45); margin-top: 0; }
.portada .cota::before { border-color: rgba(255,255,255,.35); }
.portada h1 { font-weight: 700; font-size: 46pt; letter-spacing: -.02em; line-height: 1.02; }
.portada h1 span { display: block; color: var(--naranja); }
.portada .lead { font-size: 12.5pt; color: var(--tenue); max-width: 135mm; margin: 6mm 0 0; }
.cifras { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 12mm; padding-top: 5mm; border-top: 1px solid rgba(255,255,255,.25); }
.cifras div + div { padding-left: 6mm; border-left: 1px solid rgba(255,255,255,.18); }
.cifras b { display: block; font-family: Poppins; font-weight: 700; font-size: 28pt; line-height: 1.1; font-variant-numeric: tabular-nums; }
.cifras .et { color: var(--tenue); }
.portada .lema { margin: 9mm 0 1.5mm; font-family: Poppins; font-weight: 600; font-size: 12.5pt; line-height: 1.35; }
.portada .lema span { color: var(--naranja); }
.portada .legal { color: var(--tenue); margin: 0; }

/* Interior */
.cab { margin-bottom: 2mm; }
.cab h1 { font-weight: 700; font-size: 30pt; letter-spacing: -.02em; line-height: 1.05; }
.cab h1 span { color: var(--azul); }
.cab .lead { font-size: 11pt; color: var(--muted); max-width: 165mm; margin: 4mm 0 0; }
h2 { font-weight: 700; font-size: 16pt; letter-spacing: -.02em; margin: 0 0 4mm; break-after: avoid; break-inside: avoid; }
.junto { break-inside: avoid; }
h2::before { content: ""; display: block; width: 12mm; height: 1.2mm; background: var(--naranja); margin-bottom: 2.5mm; }
h3 { font-weight: 600; font-size: 11.5pt; margin-bottom: 1.5mm; }
section { margin-bottom: 7mm; }
.dos { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.tres { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.caja { background: var(--papel); border-radius: 6px; padding: 4.5mm; break-inside: avoid; }
.caja > .et { display: block; margin-bottom: 1mm; }
.caja p:last-child { margin-bottom: 0; }
.banda { background: var(--noche); color: #fff; border-radius: 6px; padding: 7mm 8mm; break-inside: avoid; }
.banda .et { color: var(--tenue); display: block; margin-bottom: 2mm; }
.banda p { font-family: Poppins; font-weight: 600; font-size: 13.5pt; line-height: 1.35; margin: 0; }
.banda p span { color: var(--trazo); }
.fila { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3mm; }
.fila .caja { padding: 3.5mm; }
.fila .caja:first-child { background: var(--noche); color: #fff; }
.fila .caja:first-child .et { color: var(--tenue); }
.proy { display: grid; grid-template-columns: 62mm 1fr; gap: 6mm; padding: 6mm 0; border-top: 1px solid var(--linea); break-inside: avoid; }
.proy .foto, .proy .sinfoto { width: 62mm; height: 41mm; border-radius: 6px; object-fit: cover; background: var(--papel); }
.proy .sinfoto { display: grid; place-items: center; }
.proy h3 { font-size: 13pt; }
.ficha { display: grid; grid-template-columns: auto 1fr; gap: .8mm 4mm; margin: 2.5mm 0 0; font-size: 9pt; }
.ficha dt { font-weight: 600; font-size: 8pt; color: var(--muted); padding-top: .3mm; }
.ficha dd { margin: 0; }
.nums { display: flex; flex-wrap: wrap; gap: 2mm 7mm; margin-top: 3.5mm; padding-top: 3mm; border-top: 1px dashed var(--linea); }
.nums b { display: block; font-family: Poppins; font-weight: 700; font-size: 13pt; color: var(--azul); line-height: 1.15; font-variant-numeric: tabular-nums; }
.nums span { font-size: 7.5pt; color: var(--muted); }
.industria { break-inside: avoid; break-after: avoid; margin-top: 4mm; }
.industria p { color: var(--muted); max-width: 160mm; }
ul.refs { list-style: none; padding: 0; margin: 3mm 0 0; font-size: 8.5pt; }
ul.refs li { padding: 1.2mm 0; border-top: 1px solid var(--linea); }
ul.refs b { font-weight: 600; }
.sellos { display: flex; gap: 6mm; align-items: center; }
.sellos img { height: 17mm; width: auto; }
.regla { display: grid; grid-template-columns: 10mm 1fr; gap: 3mm; padding: 3mm 0; border-top: 1px solid var(--linea); break-inside: avoid; }
.regla .n { font-family: Poppins; font-weight: 700; font-size: 16pt; color: var(--azul); line-height: 1; font-variant-numeric: tabular-nums; }
.regla b { display: block; font-family: Poppins; font-weight: 600; }
.pasos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.pasos .caja b { display: block; font-family: Poppins; font-weight: 600; color: var(--azul); }
.estructura { display: grid; gap: 3mm; }
.estructura .cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.estructura .cols .caja { border-top: 1.2mm solid var(--azul); }
.estructura .cols b { display: block; font-family: Poppins; font-weight: 600; margin-bottom: 1mm; }
.pie-doc { margin-top: 8mm; padding-top: 3mm; border-top: 1px solid var(--linea); }
`;

const rotulo = (codigo, nombre, lang) => `<div class="rotulo"><span>${MONO}<b class="marca">${T[lang].grupo.toUpperCase()}</b></span><span class="dato cod">${esc(codigo)}</span><span class="nom">${esc(nombre)} · ${T[lang].rev} ${MES}</span></div>`;
// El eslogan del Inicio (D2 en revisión: reemplaza al lema anterior), con la última frase en naranja como en el hero.
const eslogan = (lang) => {
  const f = pagina('inicio', lang).titulo.match(/[^.]+\./g).map((s) => s.trim());
  return `${esc(f.slice(0, -1).join(' '))} <span>${esc(f.at(-1))}</span>`;
};
const portada = (lang, titulo, lead, codigo, foto) => `
  <div class="portada">
    <img class="fondo" src="${datos(foto)}" alt=""><div class="velo"></div>
    <div class="dentro">
      ${rotulo(codigo, titulo.join(' '), lang)}
      <div class="abajo">
        <div class="cota"></div>
        <h1>${esc(titulo[0])}<span>${esc(titulo[1])}</span></h1>
        <p class="lead">${esc(lead)}</p>
        <div class="cifras">
          <div><b>${EDAD}</b><span class="et">${T[lang].anios} · ${T[lang].desde} ${sitio.fundacion}</span></div>
          <div><b>${sitio.paises.length}</b><span class="et">${T[lang].paises}</span></div>
          <div><b>${proyectos.length}</b><span class="et">${T[lang].proyectosN}</span></div>
        </div>
        <p class="lema">${eslogan(lang)}</p>
        <p class="et legal">${T[lang].grupo}, ${T[lang].antes} · ${T[lang].razon} · ${URL_SITIO}</p>
      </div>
    </div>
  </div>`;
const cabecera = (lang, codigo, titulo, lead) => `${rotulo(codigo, titulo.join(' '), lang)}
  <div class="cab"><h1>${esc(titulo[0])} <span>${esc(titulo[1])}</span></h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div><div class="cota"></div>`;
const html = (lang, cuerpo) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${cuerpo}</body></html>`;

const nombreDe = (lista, id, lang) => (lista.find((x) => x.id === id) ? de(lista.find((x) => x.id === id), lang).nombre : id);
const lugar = (p, lang) => [p.ciudad, p.pais && PAISES[p.pais]?.[lang]].filter(Boolean).join(', ');
const destacadosPrimero = (a, b) => (a.visibilidad === 'destacado' ? -1 : 0) - (b.visibilidad === 'destacado' ? -1 : 0);
const refs = (lista, lang) => (lista.length ? `<ul class="refs">${[...lista].sort(destacadosPrimero).slice(0, 4).map((p) => `<li><b>${esc(de(p, lang).titulo)}</b>${p.cliente ? ` · ${esc(p.cliente)}` : ''}${lugar(p, lang) ? ` · ${esc(lugar(p, lang))}` : ''}</li>`).join('')}</ul>` : '');
const sellos = () => `<div class="sellos">${certs.map((c) => `<img src="${datos(join(C(''), c.sello))}" alt="">`).join('')}</div>`;
const FOTO = {
  columbus: join(RAIZ, 'src/assets/proyectos/planta-columbus/1.jpg'),
  gente: join(C('paginas'), pagina('nosotros', 'es').foto),
  tipo: join(C(''), tipos[0].foto),
};

// ---------- Piezas ----------
function portafolio(lang) {
  const t = T[lang];
  const bloques = industrias.map((ind) => {
    const suyos = proyectos.filter((p) => p.sector === ind.id).sort(destacadosPrimero);
    if (!suyos.length) return '';
    const d = de(ind, lang);
    return `<div class="industria"><h2>${esc(d.nombre)}</h2><p>${esc(d.corto)}</p></div>` + suyos.map((p) => {
      const dp = de(p, lang);
      const foto = p.fotos?.[0] ? `<img class="foto" src="${datos(join(C('proyectos'), p.fotos[0].archivo))}">` : `<div class="sinfoto et">${esc(d.nombre)}</div>`;
      // Las horas hombre y la duración van en la ficha: no se repiten entre las cifras.
      const cifras = (p.cifras ?? []).filter((c) => c.unidad !== 'hh' && c.unidad !== 'meses').slice(0, 4).map((c) => `<div><b>${esc(medida(c.valor, c.unidad, lang))}</b><span>${esc(tx(c.etiqueta, lang))}</span></div>`).join('');
      return `<div class="proy">${foto}<div>
        <h3>${esc(dp.titulo)}</h3><p>${esc(dp.resumen)}</p>
        <dl class="ficha">
          ${p.cliente ? `<dt>${t.cliente}</dt><dd>${esc(p.cliente)}</dd>` : ''}
          ${lugar(p, lang) ? `<dt>${t.lugar}</dt><dd>${esc(lugar(p, lang))}</dd>` : ''}
          ${p.tipo ? `<dt>${t.tipo}</dt><dd>${esc(nombreDe(tipos, p.tipo, lang))}</dd>` : ''}
          ${p.capacidades?.length ? `<dt>${t.capacidades}</dt><dd>${esc(p.capacidades.map((c) => nombreDe(capacidades, c, lang)).join(' · '))}</dd>` : ''}
          ${p.rol?.tipo ? `<dt>${t.rol}</dt><dd>${esc(t.roles[p.rol.tipo])}</dd>` : ''}
          ${p.meses ? `<dt>${t.duracion}</dt><dd>${esc(medida(p.meses, 'meses', lang))}</dd>` : ''}
          ${p.hh ? `<dt>${t.hh}</dt><dd>${esc(num(p.hh, lang))}</dd>` : ''}
        </dl>
        ${cifras ? `<div class="nums">${cifras}</div>` : ''}
      </div></div>`;
    }).join('');
  }).join('');
  return html(lang, portada(lang, t.portafolio, t.portafolioTxt(proyectos.length), 'PORTAFOLIO', FOTO.columbus)
    + rotulo('PORTAFOLIO', t.portafolio.join(' '), lang) + bloques
    + `<p class="pie-doc et">${t.mas} ${URL_SITIO}${ruta('proyectos', lang)}</p>`);
}

function brochure(lang) {
  const t = T[lang];
  const n = pagina('nosotros', lang);
  return html(lang, portada(lang, t.brochure, n.descripcion, 'BROCHURE', FOTO.gente) + rotulo('BROCHURE', t.brochure.join(' '), lang) + `
    <section><h2>${t.quienes}</h2>${(n.quienes ?? []).map((q) => `<p>${esc(q)}</p>`).join('')}</section>
    <section class="banda"><span class="et">${t.mueve} · ${t.mision}</span><p>${esc(n.mision.antes)} <span>${esc(n.mision.clave)}</span></p></section>
    <section><h2>${t.valores}</h2><div class="tres">${n.valores.map((v) => `<div class="caja"><h3>${esc(v.nombre)}</h3><p>${esc(v.frase)}</p></div>`).join('')}</div></section>
    <section class="salto"><h2>${t.tiposT}</h2><div class="tres">${tipos.map((x) => `<div class="caja"><h3>${esc(de(x, lang).nombre)}</h3><p>${esc(de(x, lang).corto)}</p></div>`).join('')}</div></section>
    <section><h2>${t.industriasT}</h2><div class="tres">${industrias.map((x) => `<div class="caja"><h3>${esc(de(x, lang).nombre)}</h3><p>${esc(de(x, lang).corto)}</p></div>`).join('')}</div></section>
    <section><h2>${t.capacidadesT}</h2><p>${esc(t.capacidadesTxt)}</p><div class="fila">${capacidades.map((x) => `<div class="caja"><h3>${esc(de(x, lang).nombre)}</h3></div>`).join('')}</div></section>
    <section class="dos">
      <div><h2>${t.certT}</h2>${sellos()}<p class="et" style="margin-top:3mm">${esc(certs.map((c) => tx(c.norma, lang)).join(' · '))} · SGS</p></div>
      <div><h2>${t.presencia}</h2><p>${esc(n.presencia?.texto)}</p><p class="et">${esc(sitio.paises.map((p) => PAISES[p][lang]).join(' · '))}</p></div>
    </section>
    <p class="pie-doc et">${t.contacto}: ${URL_SITIO}${ruta('contacto', lang)} · ${esc(sedes[0].telefono)}</p>`);
}

function queHacemos(lang) {
  const t = T[lang];
  const pq = pagina('proyectos', lang);
  const caja = (x, lista, extra = '') => `<div class="caja"><h3>${esc(de(x, lang).nombre)}</h3><p>${esc(de(x, lang).resumen)}</p>${extra}${lista.length ? `<span class="et" style="display:block;margin-top:3mm">${t.referencias}</span>${refs(lista, lang)}` : ''}</div>`;
  const ejemplo = (x) => { const p = proyectos.find((q) => q.id === x.ejemplo); return p ? `<p class="et">${t.ejemplo}: ${esc(de(p, lang).titulo)}</p>` : ''; };
  return html(lang, portada(lang, t.queHacemos, pq.descripcion, 'QUE-HACEMOS', FOTO.tipo)
    + rotulo('QUE-HACEMOS', t.queHacemos.join(' '), lang) + `
    <section><h2>${t.tiposT}</h2><div class="estructura">${tipos.map((x) => caja(x, proyectos.filter((p) => p.tipo === x.id && p.id !== x.ejemplo), ejemplo(x))).join('')}</div></section>
    <section class="salto"><h2>${t.industriasT}</h2><div class="estructura">${industrias.map((x) => caja(x, proyectos.filter((p) => p.sector === x.id))).join('')}</div></section>
    <section class="salto"><h2>${t.capacidadesT}</h2><p>${esc(t.capacidadesTxt)}</p><div class="estructura">${capacidades.map((x) => caja(x, proyectos.filter((p) => p.capacidades?.includes(x.id)))).join('')}</div></section>
    <p class="pie-doc et">${t.mas} ${URL_SITIO}${ruta('proyectos', lang)}</p>`);
}

function politica(lang) {
  const t = T[lang];
  const h = pagina('hse', lang).politica;
  return html(lang, cabecera(lang, 'SGI', t.politica, h.intro) + `
    <section class="estructura">
      <div class="caja"><span class="et">${t.cubierta}</span><p>${esc(h.cubierta)}</p></div>
      <span class="et">${t.compromisos}</span>
      <div class="cols">${h.compromisos.map((c) => `<div class="caja"><b>${esc(c.titulo)}</b>${esc(c.texto)}</div>`).join('')}</div>
      <div class="caja"><span class="et">${t.cimiento}</span><p>${esc(h.cimiento)}</p></div>
    </section>
    <section class="junto"><h2>${t.certT}</h2><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:6mm">${sellos()}<p class="et" style="margin:0">${t.publicado}${ruta('hse', lang)}</p></div></section>`);
}

function reglas(lang) {
  const t = T[lang];
  const h = pagina('hse', lang);
  return html(lang, cabecera(lang, 'HSE', t.reglas, t.reglasTxt) + `
    <section class="dos">${[0, 1].map((col) => `<div>${h.reglas.slice(col * 5, col * 5 + 5).map((r, i) => `<div class="regla"><span class="n">${String(col * 5 + i + 1).padStart(2, '0')}</span><span><b>${esc(r.titulo)}</b>${esc(r.texto)}</span></div>`).join('')}</div>`).join('')}</section>
    <section class="junto"><h2>${t.piensaT}</h2><p>${esc(h.piensa.texto)}</p>
      <div class="pasos">${h.piensa.pasos.map((p) => `<div class="caja"><b>${esc(p.titulo)}</b>${esc(p.texto)}</div>`).join('')}</div></section>
    <p class="pie-doc et">${t.publicado}${ruta('hse', lang)}</p>`);
}

function directorio(lang) {
  const t = T[lang];
  return html(lang, cabecera(lang, 'DIRECTORIO', t.directorio, t.directorioTxt) + `
    <section class="dos">${sedes.map((s) => `<div class="caja"><span class="et">${esc(tx(s.nombre, lang))}</span><h3>${esc(s.ciudad)}, ${esc(PAISES[s.pais][lang])}</h3>
      <dl class="ficha"><dt>${t.direccion}</dt><dd>${esc(s.direccion)}</dd><dt>${t.telefono}</dt><dd>${esc(s.telefono)}</dd></dl></div>`).join('')}</section>
    <section><h2>${t.canales}</h2><dl class="ficha" style="font-size:10.5pt;gap:2.5mm 8mm">${t.canal.map(([nombre, r]) => `<dt>${esc(nombre)}</dt><dd><a href="https://${URL_SITIO}${ruta(r, lang)}">${URL_SITIO}${ruta(r, lang)}</a></dd>`).join('')}
      <dt>${t.correo}</dt><dd>hlisa@hlingenieros.com</dd></dl></section>
    <p class="pie-doc et">${t.razon} · ${URL_SITIO}</p>`);
}

// ---------- Salida (mismos nombres que en public/documentos/) ----------
const PIEZAS = [
  { carpeta: 'portafolio', base: 'hl-portafolio-de-proyectos', fn: portafolio, titulo: { es: 'Portafolio de proyectos', en: 'Project portfolio' }, area: 'Comercial', desc: { es: `${proyectos.length} proyectos con cliente, lugar, tipo, capacidades y cifras`, en: `${proyectos.length} projects with client, location, type, capabilities and figures` } },
  { carpeta: 'brochures', base: 'hl-brochure-corporativo', fn: brochure, titulo: { es: 'Brochure corporativo', en: 'Company profile' }, area: 'Comunicaciones', desc: { es: 'Quiénes somos, misión, valores, qué hacemos, certificaciones y presencia', en: 'Who we are, mission, values, what we do, certifications and presence' } },
  { carpeta: 'brochures', base: 'hl-que-hacemos', fn: queHacemos, titulo: { es: 'Qué hacemos', en: 'What we do' }, area: 'Comercial', desc: { es: 'Tipos de proyecto, industrias y capacidades, con sus proyectos de referencia', en: 'Project types, industries and capabilities, with their reference projects' } },
  { carpeta: 'politicas', base: 'hl-politica-de-gestion-integral', fn: politica, titulo: { es: 'Política de gestión integral', en: 'Integrated management policy' }, area: 'Calidad', desc: { es: 'Compromisos con clientes, gente, comunidades y grupo; base de valores y sistema de gestión', en: 'Commitments to clients, people, communities and the group; values and management system' } },
  { carpeta: 'politicas', base: 'hl-reglas-de-oro-hse', fn: reglas, titulo: { es: 'Reglas de Oro HSE y PIENSA®', en: 'HSE Golden Rules and PIENSA®' }, area: 'HSE', desc: { es: 'Las 10 Reglas de Oro y la metodología PIENSA®', en: 'The 10 Golden Rules and the PIENSA® method' } },
  { carpeta: 'directorio', base: 'hl-sedes-y-contacto', fn: directorio, titulo: { es: 'Sedes y contacto', en: 'Offices and contact' }, area: 'Comunicaciones', desc: { es: 'Las 4 sedes con dirección y teléfono, y los canales en línea por tipo de solicitud', en: 'The 4 offices with address and phone, and the online channels by type of request' } },
];

// Se vacía la carpeta en lugar de borrarla: OneDrive o una terminal abierta en ella impiden quitar la raíz (EPERM).
mkdirSync(SALIDA, { recursive: true });
for (const f of readdirSync(SALIDA)) rmSync(join(SALIDA, f), { recursive: true, force: true });
const filas = [];
const navegador = await chromium.launch();
for (const pieza of PIEZAS) {
  mkdirSync(join(SALIDA, pieza.carpeta), { recursive: true });
  for (const lang of ['es', 'en']) {
    const archivo = `${pieza.base}${lang === 'en' ? '-en' : ''}.pdf`;
    const p = await navegador.newPage();
    await p.setContent(pieza.fn(lang), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({
      path: join(SALIDA, pieza.carpeta, archivo), format: 'A4', printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font-family:'Open Sans',Arial,sans-serif;font-size:7px;color:#56606A;padding:0 16mm;display:flex;justify-content:space-between"><span>Grupo HL · ${esc(pieza.titulo[lang])} · ${URL_SITIO}</span><span>${T[lang].hoja} <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    });
    await p.close();
    filas.push({ carpeta: pieza.carpeta, archivo, titulo: pieza.titulo[lang], idioma: lang.toUpperCase(), area: pieza.area, desc: pieza.desc[lang] });
  }
}
await navegador.close();

const leeme = `# Documentos para la página Documentos (borrador)

Generados el ${FECHA} con \`node design/documentos.mjs\` a partir del contenido del sitio (\`src/content/\`), con la estructura
del Plan V y la identidad v3. **Revísalos antes de aprobarlos**: lo aprobado se copia tal cual a \`public/documentos/<carpeta>/\`
(los nombres ya coinciden) y se ajusta \`src/content/documentos.yaml\`; queda público en la página Documentos y el agente lo cita.

| Carpeta | Archivo | Título | Idioma | Área | Descripción |
|---|---|---|---|---|---|
${filas.map((f) => `| ${f.carpeta} | \`${f.archivo}\` | ${f.titulo} | ${f.idioma} | ${f.area} | ${f.desc} |`).join('\n')}

La política de datos M-TI-001 no se genera: es el PDF oficial de Jurídica (\`public/documentos/politica-datos-M-TI-001-act-2.pdf\`).

## Antes de publicar, confirma
- **Textos provisionales:** salen de la opción A del flujograma (\`textos: provisional\` en \`sitio.yaml\`); si el comité elige B o C,
  se regeneran.
- **Portafolio y Qué hacemos:** el tipo y las capacidades de cada ficha son la propuesta del 30-nov (por validar con Operaciones);
  las cifras de Columbus siguen por confirmar y ninguna ficha es posterior a 2020. Los proyectos discretos (D6) no se incluyen.
- **Brochure:** los valores y los 7 países están por confirmar con Gerencia; no lleva las empresas del grupo (D1).
- **Sedes y contacto:** la dirección de Panamá dice "Patio MegaCranes" (Megacranes ya salió del grupo) y no está confirmado si el
  +507 6781 0368 es institucional (ver \`/pendientes/\`).
- **Certificaciones y formularios:** siguen sin PDF (los certificados ISO los emite SGS; se piden a Calidad).
`;
writeFileSync(join(SALIDA, 'LEEME.md'), leeme);
console.log(`${filas.length} PDF en documentos-web/`);
