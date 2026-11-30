// Mapa del sitio (especificación §3): cada clave une la URL en español con su par en inglés.
export type Lang = 'es' | 'en';

export const RUTAS = {
  inicio: { es: '/', en: '/en/' },
  nosotros: { es: '/nosotros/', en: '/en/about/' },
  proyectos: { es: '/proyectos/', en: '/en/projects/' },
  servicios: { es: '/servicios/', en: '/en/services/' },
  hse: { es: '/gestion-integral/', en: '/en/integrated-management/' },
  red: { es: '/red/', en: '/en/network/' },
  noticias: { es: '/noticias/', en: '/en/news/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },
  trabaje: { es: '/trabaje-con-nosotros/', en: '/en/careers/' },
  vacantes: { es: '/vacantes/', en: '/en/jobs/' },
  proveedores: { es: '/proveedores/', en: '/en/suppliers/' },
  buzon: { es: '/buzon-etico/', en: '/en/ethics-line/' },
  acreedores: { es: '/acreedores/', en: '/en/creditors/' },
  documentos: { es: '/documentos/', en: '/en/documents/' },
  datos: { es: '/legal/datos/', en: '/en/legal/privacy/' },
  terminos: { es: '/legal/terminos/', en: '/en/legal/terms/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type ClaveRuta = keyof typeof RUTAS;

/** Menú del flujograma v8 (plan V, V-1): las claves son estables y las etiquetas viven solo en ui.ts.
 *  `proyectos` = Qué hacemos, `hse` = Cómo lo hacemos, `red` = Con quién lo hacemos. */
export const MENU: ClaveRuta[] = ['inicio', 'nosotros', 'proyectos', 'hse', 'red', 'contacto'];
/** Barra superior (flujograma, ficha G.1): Únete · Proveedores · Buzón ético (más teléfono e idioma). */
export const SUPERIOR: ClaveRuta[] = ['vacantes', 'proveedores', 'buzon'];
/** Enlaces "Con HL" del pie (ficha G.6), en su orden. */
export const PIE: ClaveRuta[] = ['vacantes', 'proveedores', 'buzon', 'acreedores', 'documentos', 'datos', 'terminos'];

export const ruta = (clave: ClaveRuta, lang: Lang): string => RUTAS[clave][lang];

/** Secciones con páginas de contenido (una por entrada de la colección del mismo nombre). */
export type Seccion = 'proyectos' | 'servicios';
export const urlDe = (seccion: Seccion, slug: { es: string; en: string }, lang: Lang): string => `${RUTAS[seccion][lang]}${slug[lang]}/`;

export const langDe = (pathname: string): Lang => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es');

/** URL equivalente en el otro idioma, o undefined si la página no tiene par (para hreflang). */
export function parExacto(pathname: string): string | undefined {
  const lang = langDe(pathname);
  const otro: Lang = lang === 'es' ? 'en' : 'es';
  return Object.values(RUTAS).find((x) => x[lang] === pathname)?.[otro];
}

/** Destino del selector de idioma: el par, o el inicio del otro idioma si no lo hay. */
export function par(pathname: string): string {
  return parExacto(pathname) ?? RUTAS.inicio[langDe(pathname) === 'es' ? 'en' : 'es'];
}

/** Sección a la que pertenece una URL (también sus subpáginas); el inicio no cuenta. */
export function seccionDe(pathname: string): ClaveRuta | undefined {
  const lang = langDe(pathname);
  const k = (Object.keys(RUTAS) as ClaveRuta[])
    .filter((k) => k !== 'inicio')
    .find((k) => pathname.startsWith(RUTAS[k][lang]));
  // Proveedores, Buzón ético y Trabaje con nosotros son pestañas de Contacto (R-9); Noticias es parte de Con quién
  // lo hacemos y Servicios, de Qué hacemos (plan V).
  if (k === 'proveedores' || k === 'buzon' || k === 'trabaje') return 'contacto';
  if (k === 'noticias') return 'red';
  if (k === 'servicios') return 'proyectos';
  return k;
}
