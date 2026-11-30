// Funciones puras sobre las colecciones (especificación §4). No importa astro:content para poder
// probarse fuera de Astro; las páginas le pasan lo que devuelve getCollection().
import type { Lang } from '../i18n/rutas';
import { UNIDADES, SINGULAR, PAISES, type Unidad } from '../i18n/ui';

export type Texto = { es: string; en?: string };
export type Entrada<T> = { id: string; data: T };
type Ref = { id: string };

export interface Proyecto {
  slug: { es: string; en: string };
  cliente?: string;
  duenoFinal?: string;
  rol?: { tipo: 'contratista' | 'subcontratista' | 'consorcio'; nombre?: string };
  pais?: string;
  ciudad?: string;
  coordenadas?: [number, number];
  inicio?: number;
  fin?: number;
  meses?: number;
  hh?: number;
  sector: Ref;
  tipo?: Ref;
  capacidades: Ref[];
  cifras: { valor: number; unidad?: Unidad; etiqueta: Texto }[];
  cantidades: { valor?: number; unidad?: Unidad; concepto: Texto }[];
  fotos: { archivo: unknown; pie?: Texto }[];
  visibilidad: 'destacado' | 'normal' | 'discreta';
  fuente: 'web' | 'ecohl';
  confirmar?: string[];
  es: { titulo: string; resumen: string; descripcion: string; reto?: string; resultado?: string };
  en?: { titulo: string; resumen: string; descripcion: string; reto?: string; resultado?: string };
}

interface ConIdiomas { es?: object; en?: object; confirmar?: string[] }
interface Tipo extends ConIdiomas { ejemplo?: Ref }
interface Sede { nombre: Texto; buzon?: string; confirmar?: string[] }
interface Certificacion { norma: Texto; vence?: Date; pdf?: string; confirmar?: string[] }
interface Hito extends ConIdiomas { anio?: number; foto?: unknown }
interface Testimonio { autorizado: boolean; cargo: Texto; cita: Texto }
interface Sitio { paises?: string[]; asociadas?: { nombre?: string; aprobada?: boolean }[]; clientes?: { nombre?: string }[]; video?: object; textos?: 'provisional' | 'aprobados'; confirmar?: string[] }
interface Pagina { pagina: string; lang: Lang; revisionJuridica?: boolean; confirmar?: string[]; testimonios?: { empresa: string; cita?: string }[] }
interface Noticia { lang: Lang; muestra?: boolean }

export interface Datos {
  proyectos?: Entrada<Proyecto>[];
  capacidades?: Entrada<ConIdiomas>[];
  tipos?: Entrada<Tipo>[];
  sectores?: Entrada<ConIdiomas>[];
  sedes?: Entrada<Sede>[];
  certificaciones?: Entrada<Certificacion>[];
  historia?: Entrada<Hito>[];
  testimonios?: Entrada<Testimonio>[];
  sitio?: Entrada<Sitio>[];
  paginas?: Entrada<Pagina>[];
  noticias?: Entrada<Noticia>[];
}

export type Pendiente = {
  coleccion: string;
  id: string;
  campo: string;
  tipo: 'insumo' | 'traduccion' | 'confirmar' | 'aviso';
  bloquea: boolean;
  detalle?: string;
};

// ── Textos y números ──

export const txt = (t: Texto | undefined, lang: Lang): string | undefined => (t ? t[lang] ?? t.es : undefined);

/** Bloque de textos del idioma pedido (`es:` / `en:`), con respaldo en español. */
export const bloque = <T>(d: { es: T; en?: T }, lang: Lang): T => d[lang] ?? d.es;

const formatos = {
  es: new Intl.NumberFormat('es-CO', { useGrouping: 'always' }),
  en: new Intl.NumberFormat('en-US', { useGrouping: 'always' }),
};
export const numero = (valor: number, lang: Lang): string => formatos[lang].format(valor);

/** Cifra con su unidad: `5.250 t/día` / `5,250 t/day`; el porcentaje lleva espacio fino solo en español. */
export function medida(valor: number, unidad: Unidad | undefined, lang: Lang): string {
  const n = numero(valor, lang);
  if (!unidad) return n;
  if (unidad === 'pct') return lang === 'es' ? `${n} %` : `${n}%`;
  return `${n} ${(valor === 1 && SINGULAR[unidad]?.[lang]) || UNIDADES[unidad][lang]}`;
}

export const edad = (fundacion: number, hoy = new Date()): number => hoy.getFullYear() - fundacion;

export function periodo(p: { inicio?: number; fin?: number }): string | undefined {
  const { inicio, fin } = p;
  if (inicio && fin && inicio !== fin) return `${inicio}–${fin}`;
  return String(inicio ?? fin ?? '') || undefined;
}

// ── Relaciones derivadas: las discretas nunca entran en listas, destacados ni portada ──

type P = Entrada<Proyecto>;
const peso = (x: P) => (x.data.visibilidad === 'destacado' ? 0 : 1);
const ordenar = (xs: P[]) =>
  [...xs].sort((a, b) => peso(a) - peso(b) || (b.data.fin ?? 0) - (a.data.fin ?? 0) || a.id.localeCompare(b.id));
const visibles = (xs: P[]) => xs.filter((x) => x.data.visibilidad !== 'discreta');

export const destacados = (xs: P[]) => ordenar(xs.filter((x) => x.data.visibilidad === 'destacado'));
export const paraExplorador = (xs: P[]) => [...ordenar(visibles(xs)), ...ordenar(xs.filter((x) => x.data.visibilidad === 'discreta'))];


// ── Auditoría: lo que falta para lanzar (especificación §4, validación en dos modos) ──

/** Falta el bloque `en` o alguno de los campos que sí tiene el bloque `es` (p. ej. `reto`, `faq`). */
const bloqueIncompleto = (d: { es?: object; en?: object }) =>
  !d.en || Object.entries(d.es ?? {}).some(([k, v]) => v !== undefined && (d.en as Record<string, unknown>)[k] === undefined);

function faltaIngles(p: Proyecto): boolean {
  const etiquetas = [...p.cifras.map((c) => c.etiqueta), ...p.cantidades.map((c) => c.concepto), ...p.fotos.flatMap((f) => (f.pie ? [f.pie] : []))];
  return bloqueIncompleto(p) || etiquetas.some((t) => !t.en);
}

export function auditar(datos: Datos, opciones: { modo: 'desarrollo' | 'lanzamiento'; hoy?: Date }): Pendiente[] {
  const hoy = opciones.hoy ?? new Date();
  const out: Pendiente[] = [];
  const add = (coleccion: string, id: string, campo: string, tipo: Pendiente['tipo'], bloquea = true, detalle?: string) =>
    out.push({ coleccion, id, campo, tipo, bloquea, ...(detalle ? { detalle } : {}) });
  const dudas = (coleccion: string, id: string, xs?: string[]) => xs?.forEach((d) => add(coleccion, id, 'confirmar', 'confirmar', true, d));
  const ingles = (coleccion: string, xs: Entrada<ConIdiomas>[] = []) =>
    xs.forEach(({ id, data }) => { if (bloqueIncompleto(data)) add(coleccion, id, 'en', 'traduccion'); dudas(coleccion, id, data.confirmar); });

  const proyectos = datos.proyectos ?? [];
  // Errores que rompen rutas o relaciones: detienen la compilación en cualquier modo. Astro solo registra
  // las referencias rotas, y un slug repetido haría que una ficha tapara a otra sin aviso.
  const errores: string[] = [];
  const existe = (xs: Entrada<unknown>[] | undefined, ref: Ref) => !xs || xs.some((x) => x.id === ref.id);
  for (const { id, data: p } of proyectos) {
    for (const c of p.capacidades) if (!existe(datos.capacidades, c)) errores.push(`- proyectos/${id}: capacidad "${c.id}" no existe`);
    if (p.tipo && !existe(datos.tipos, p.tipo)) errores.push(`- proyectos/${id}: tipo "${p.tipo.id}" no existe`);
    if (!existe(datos.sectores, p.sector)) errores.push(`- proyectos/${id}: sector "${p.sector.id}" no existe`);
    if (p.pais && !PAISES[p.pais]) errores.push(`- proyectos/${id}: país "${p.pais}" sin nombre en src/i18n/ui.ts (PAISES)`);
    if (p.slug.es !== id) errores.push(`- proyectos/${id}: slug.es "${p.slug.es}" debe ser igual al nombre del archivo`);
  }
  // El proyecto de ejemplo de cada tipo: existe, no es discreto (D6) y es de ese tipo.
  for (const { id, data } of datos.tipos ?? []) {
    if (!data.ejemplo) continue;
    const x = proyectos.find((y) => y.id === data.ejemplo!.id);
    if (!x) errores.push(`- tipos/${id}: proyecto de ejemplo "${data.ejemplo.id}" no existe`);
    else if (x.data.visibilidad === 'discreta') errores.push(`- tipos/${id}: "${x.id}" es discreto (D6) y no va de ejemplo`);
    else if (x.data.tipo?.id !== id) errores.push(`- tipos/${id}: el ejemplo "${x.id}" no es de este tipo`);
  }
  for (const lang of ['es', 'en'] as const) {
    const vistos = new Map<string, string>();
    for (const { id, data } of proyectos) {
      const previo = vistos.get(data.slug[lang]);
      if (previo) errores.push(`- proyectos/${id}: slug.${lang} "${data.slug[lang]}" repite el de ${previo}`);
      else vistos.set(data.slug[lang], id);
    }
  }
  for (const { id, data } of datos.sitio ?? []) {
    for (const c of data.paises ?? []) if (!PAISES[c]) errores.push(`- sitio/${id}: país "${c}" sin nombre en src/i18n/ui.ts (PAISES)`);
  }
  if (errores.length) throw new Error(`Errores en el contenido:\n${errores.join('\n')}`);

  for (const { id, data: p } of proyectos) {
    if (!p.cliente) add('proyectos', id, 'cliente', 'insumo');
    if (!p.rol) add('proyectos', id, 'rol', 'insumo');
    if (!p.pais) add('proyectos', id, 'pais', 'insumo');
    if (!p.ciudad) add('proyectos', id, 'ciudad', 'insumo');
    if (!p.inicio || !p.fin) add('proyectos', id, 'años', 'insumo');
    if (!p.tipo) add('proyectos', id, 'tipo', 'insumo', true, 'construcción nueva, ampliación o repotenciación');
    if (!p.es.reto || !p.es.resultado) add('proyectos', id, 'reto y resultado', 'insumo', true, 'ficha 3.12: 60-100 palabras (Comercial)');
    if (!p.cifras.length) add('proyectos', id, 'cifra', 'insumo', true, 'cifra destacada de la tarjeta');
    if (!p.fotos.length) add('proyectos', id, 'fotos', 'aviso', false, 'se muestra una ilustración de línea');
    if (!p.cantidades.length) add('proyectos', id, 'cantidades', 'aviso', false, 'sin cantidades de obra');
    const sinPie = p.fotos.filter((f) => !f.pie).length;
    if (sinPie) add('proyectos', id, 'pies de foto', 'insumo', true, `${sinPie} de ${p.fotos.length}`);
    if (faltaIngles(p)) add('proyectos', id, 'en', 'traduccion');
    dudas('proyectos', id, p.confirmar);
  }
  ingles('capacidades', datos.capacidades);
  ingles('tipos', datos.tipos);
  ingles('sectores', datos.sectores);
  for (const { id, data } of datos.sedes ?? []) {
    if (!data.buzon) add('sedes', id, 'buzon', 'insumo', true, 'D7');
    if (!data.nombre.en) add('sedes', id, 'en', 'traduccion');
    dudas('sedes', id, data.confirmar);
  }
  for (const { id, data } of datos.certificaciones ?? []) {
    if (!data.vence) add('certificaciones', id, 'vence', 'insumo');
    else if (data.vence < hoy) add('certificaciones', id, 'vence', 'aviso', true, `vencida desde ${data.vence.toISOString().slice(0, 10)}`);
    if (!data.pdf) add('certificaciones', id, 'pdf', 'insumo');
    if (!data.norma.en) add('certificaciones', id, 'en', 'traduccion');
    dudas('certificaciones', id, data.confirmar);
  }
  // La década es el dato real de cada hito (guía §12.3); lo que falta son las fotos en alta resolución.
  if (datos.historia?.length) add('historia', 'todas', 'fotos', 'aviso', false, 'fotos de archivo en alta resolución (las actuales son copias web de 2020) y una foto actual para "Hoy"');
  ingles('historia', datos.historia);
  // Testimonios y empresas del grupo vuelven en Con quién lo hacemos (plan V, V-4); sus pendientes llegan con V6.
  for (const { id, data } of datos.sitio ?? []) {
    const sinNombre = data.clientes?.filter((c) => !c.nombre).length;
    if (sinNombre) add('sitio', id, 'clientes', 'insumo', true, `${sinNombre} logos sin nombre`);
    if (data.textos !== 'aprobados') add('sitio', id, 'textos', 'confirmar', true, 'textos del flujograma v8 con la opción A provisional: elegir cada ficha en la hoja de decisión (y su traducción final)');
    if (!data.video) add('sitio', id, 'video', 'insumo', true, 'video de obra para el Home (20-30 s, MP4 + WebM, ≤ 6 MB) y su póster; hoy, póster provisional de Columbus');
    dudas('sitio', id, data.confirmar);
  }
  const paginas = datos.paginas ?? [];
  for (const { id, data } of paginas) {
    if (data.lang === 'es' && !paginas.some((x) => x.data.pagina === data.pagina && x.data.lang === 'en')) add('paginas', id, 'en', 'traduccion');
    if (['datos', 'terminos', 'acreedores'].includes(data.pagina) && !data.revisionJuridica) add('paginas', id, 'revisión jurídica', 'confirmar');
    dudas('paginas', id, data.confirmar);
    if (data.lang === 'es') for (const x of data.testimonios ?? []) if (!x.cita) add('paginas', id, 'testimonio', 'insumo', true, `testimonio de ${x.empresa} (ficha 5.4): cita de 30 palabras, nombre y cargo, con autorización`);
  }
  for (const { id, data } of datos.noticias ?? []) {
    if (data.lang === 'es' && data.muestra) add('noticias', id, 'muestra', 'insumo', true, 'entrada de muestra: reemplazar por una noticia real (adjudicación, iniciativa o evento)');
  }

  const bloqueantes = out.filter((x) => x.bloquea);
  if (opciones.modo === 'lanzamiento' && bloqueantes.length) {
    const lista = bloqueantes.map((x) => `- ${x.coleccion}/${x.id}: ${x.campo}${x.detalle ? ` (${x.detalle})` : ''}`);
    throw new Error(`${bloqueantes.length} pendientes bloquean el lanzamiento:\n${lista.join('\n')}`);
  }
  return out;
}
