// Colecciones del sitio (especificación §4). El esquema es tolerante: lo que falta para lanzar no rompe la
// compilación, lo reporta auditar() en /pendientes/ y bloquea solo con `astro build --mode lanzamiento`.
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { UNIDADES, type Unidad } from './i18n/ui';

const texto = z.object({ es: z.string(), en: z.string().optional() });
const slug = z.object({ es: z.string().regex(/^[a-z0-9-]+$/), en: z.string().regex(/^[a-z0-9-]+$/) });
const confirmar = z.array(z.string()).optional();
const coordenadas = z.tuple([z.number(), z.number()]); // [lat, lon] de la ciudad, nunca de la planta
// Unidades cerradas: su texto por idioma está en src/i18n/ui.ts.
const unidad = z.enum(Object.keys(UNIDADES) as [Unidad, ...Unidad[]]);
// El id es el nombre del archivo: glob() usaría el campo slug, que aquí es un objeto { es, en }.
const porArchivo = ({ entry }: { entry: string }) => entry.replace(/\.(yaml|md)$/, '');
const yaml = (carpeta: string) => glob({ pattern: '*.yaml', base: `./src/content/${carpeta}`, generateId: porArchivo });
const idiomas = <T extends z.ZodType>(t: T) => ({ es: t, en: t.optional() });

const proyectos = defineCollection({
  loader: yaml('proyectos'),
  schema: ({ image }) => z.object({
    slug,
    cliente: z.string().optional(),
    duenoFinal: z.string().optional(),
    rol: z.object({ tipo: z.enum(['contratista', 'subcontratista', 'consorcio']), nombre: z.string().optional() }).optional(),
    pais: z.string().length(2).optional(),
    ciudad: z.string().optional(),
    region: z.string().optional(),
    coordenadas: coordenadas.optional(),
    inicio: z.number().int().optional(),
    fin: z.number().int().optional(),
    meses: z.number().optional(),
    hh: z.number().optional(),
    sector: reference('sectores'),
    // Flujograma v8 (plan V1): tipo de proyecto y capacidades (propuesta del 30-nov, por validar con Operaciones).
    tipo: reference('tipos').optional(),
    capacidades: z.array(reference('capacidades')).default([]),
    cifras: z.array(z.object({ valor: z.number(), unidad: unidad.optional(), etiqueta: texto })).default([]),
    cantidades: z.array(z.object({ valor: z.number().optional(), unidad: unidad.optional(), concepto: texto })).default([]),
    fotos: z.array(z.object({ archivo: image(), pie: texto.optional() })).default([]),
    visibilidad: z.enum(['destacado', 'normal', 'discreta']),
    fuente: z.enum(['web', 'ecohl']),
    confirmar,
    ...idiomas(z.object({ titulo: z.string(), resumen: z.string(), descripcion: z.string(), reto: z.string().optional(), resultado: z.string().optional() })),
  }),
});

// Capacidades (flujograma v8, fichas 3.8-3.9): procura + 4 disciplinas, sin página; filtran el explorador.
const capacidades = defineCollection({
  loader: yaml('capacidades'),
  schema: z.object({
    orden: z.number(),
    slug,
    normas: z.array(z.string()).default([]),
    confirmar,
    ...idiomas(z.object({ nombre: z.string(), resumen: z.string() })),
  }),
});

// Tipos de proyecto (flujograma v8): construcciones nuevas, ampliaciones y repotenciaciones. `corto` va en el Inicio
// (fichas 1.6-1.8) y `resumen` en Qué hacemos (3.5-3.7).
const tipos = defineCollection({
  loader: file('src/content/tipos.yaml'),
  schema: ({ image }) => z.object({
    orden: z.number(),
    slug,
    foto: image().optional(),
    ejemplo: reference('proyectos').optional(),
    confirmar,
    ...idiomas(z.object({ nombre: z.string(), corto: z.string(), resumen: z.string() })),
  }),
});

// Industrias (Plan R, R-6; flujograma v8, fichas 3.2-3.4): Minería · Cemento · Otros sectores, sin página.
const sectores = defineCollection({
  loader: yaml('sectores'),
  schema: ({ image }) => z.object({
    orden: z.number(),
    /** Minería y Cemento: van primero (prevalencia dentro de Industria). */
    principal: z.boolean().default(false),
    slug,
    foto: image().optional(),
    confirmar,
    // `resumen`: texto completo (3.2-3.4); `corto`: el de la tarjeta compacta de Qué hacemos.
    ...idiomas(z.object({ nombre: z.string(), resumen: z.string().optional(), corto: z.string().optional() })),
  }),
});

const sedes = defineCollection({
  loader: file('src/content/sedes.yaml'),
  schema: z.object({
    nombre: texto,
    ciudad: z.string(),
    pais: z.string().length(2),
    direccion: z.string(),
    telefono: z.string().optional(),
    horario: texto.optional(),
    buzon: z.string().optional(),
    coordenadas,
    confirmar,
  }),
});

const certificaciones = defineCollection({
  loader: file('src/content/certificaciones.yaml'),
  schema: ({ image }) => z.object({
    norma: texto,
    ente: z.string(),
    codigo: z.string().optional(),
    vence: z.coerce.date().optional(),
    sello: image().optional(),
    pdf: z.string().optional(),
    confirmar,
  }),
});

const historia = defineCollection({
  loader: file('src/content/historia.yaml'),
  schema: ({ image }) => z.object({
    orden: z.number(),
    anio: z.number().int(), // de la década si no hay año exacto (guía §12.3)
    decada: texto,
    foto: image().optional(),
    pie: texto.optional(), // solo si es verificable
    confirmar,
    ...idiomas(z.object({ titulo: z.string(), texto: z.string() })),
  }),
});

const testimonios = defineCollection({
  loader: file('src/content/testimonios.yaml'),
  schema: ({ image }) => z.object({
    orden: z.number(), // la colección se lee por id: el orden de la página va aquí
    nombre: z.string(),
    cargo: texto,
    foto: image().optional(),
    autorizado: z.boolean(),
    cita: texto,
    fragmento: texto.optional(), // palabras textuales; omisiones con "[…]"
    anios: z.number().optional(), // años en la casa, solo si la cita lo dice
    aniosMas: z.boolean().optional(), // "más de N años"
    confirmar,
  }),
});

const sitio = defineCollection({
  loader: file('src/content/sitio.yaml'),
  schema: ({ image }) => z.object({
    fundacion: z.number().int(),
    lema: texto,
    paises: z.array(z.string().length(2)).min(1),
    // Video del Home (guía v2.0 §9): rutas bajo public/. Sin video, el hero muestra el póster provisional.
    video: z.object({ mp4: z.string(), webm: z.string().optional() }).optional(),
    // Textos del flujograma v8 (plan V, V-2): `provisional` mientras rige la opción A; `aprobados` tras la hoja de decisión.
    textos: z.enum(['provisional', 'aprobados']).default('provisional'),
    redes: z.array(z.object({ red: z.string(), url: z.url() })),
    asociadas: z.array(z.object({ nombre: z.string(), logo: image().optional(), area: texto.optional(), descripcion: texto.optional(), aprobada: z.boolean() })).optional(),
    // Industria de cada cliente (plan V3): el Inicio y Con quién lo hacemos los agrupan; sin ella van en "otros".
    clientes: z.array(z.object({ nombre: z.string().optional(), logo: image(), industria: z.enum(['cemento', 'mineria', 'otros']).default('otros') })).default([]),
    // Cifras del Inicio (flujograma 1.5): `destacada` va en azul corporativo.
    cifras: z.array(z.object({
      clave: z.enum(['cemento', 'mineria', 'otros', 'horas']), valor: z.number(), destacada: z.boolean().default(false),
      etiqueta: texto, texto,
    })).default([]),
    // D7 (20-oct): buzones por función y canales a los que deriva el agente. `confirmado: false` = pendiente.
    contacto: z.object({
      buzones: z.object({ cotizacion: z.email(), proveedor: z.email(), empleo: z.email(), etico: z.email() }),
      whatsapp: z.string().regex(/^\d{8,15}$/).optional(),
      confirmado: z.boolean(),
      // D3 (21-oct): Zoho SalesIQ solo para lo comercial. Sin `widgetcode`, lo comercial va al formulario.
      salesiq: z.object({ widgetcode: z.string().min(10), dominio: z.string().default('salesiq.zohopublic.com'), departamento: z.string().default('Comercial') }).optional(),
    }),
    confirmar,
  }),
});

const LETRA = z.enum(['A', 'B', 'C', 'D', 'E']);
const OPTICA = z.enum(['comercial', 'procura', 'hse', 'tic']);
const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas', generateId: porArchivo }),
  schema: ({ image }) => z.object({
    pagina: z.enum(['inicio', 'nosotros', 'proyectos', 'hse', 'red', 'datos', 'terminos', 'acreedores']),
    lang: z.enum(['es', 'en']),
    titulo: z.string(),
    descripcion: z.string(),
    revisionJuridica: z.boolean().optional(),
    confirmar,
    // Títulos de sección en dos líneas (la segunda en azul) y su entrada; los usa Qué hacemos (plan V2).
    bloques: z.record(z.string(), z.object({ titulo: z.string(), linea: z.string().optional(), lead: z.string().optional() })).optional(),
    // Nosotros (guía §12.2) y, de estos, `indicadores` también en HSE (franja del inicio, §12.1-4).
    quienes: z.array(z.string()).optional(),
    mision: z.object({ antes: z.string(), clave: z.string() }).optional(),
    vision: z.object({ texto: z.string(), promesas: z.array(z.string()) }).optional(),
    foto: image().optional(),
    indicadores: z.array(z.object({
      valor: z.number(), signo: z.string().optional(), unidad: z.string(), etiqueta: z.string(), fuente: z.string(),
      /** En qué páginas va (inicio, hse); sin valor, en las dos. */
      donde: z.array(z.enum(['inicio', 'hse'])).optional(),
    })).optional(),
    // Cómo lo hacemos: política, Reglas de Oro, PIENSA® y herramientas (se abren desde el plano).
    politica: z.object({
      intro: z.string(),
      compromisos: z.array(z.object({ titulo: z.string(), corto: z.string(), texto: z.string() })).length(4),
      cimiento: z.string(), cubierta: z.string(),
    }).optional(),
    reglas: z.array(z.object({ titulo: z.string(), texto: z.string() })).optional(),
    // Con quién lo hacemos (flujograma v8, fichas 5.4-5.6): testimonio de un cliente por industria (lo escribe el cliente;
    // sin `cita` se muestra el espacio «por recibir» y bloquea el lanzamiento), empresas del grupo y categorías de compra.
    testimonios: z.array(z.object({
      industria: z.enum(['cemento', 'mineria', 'otros']), empresa: z.string(),
      cita: z.string().optional(), nombre: z.string().optional(), cargo: z.string().optional(),
    })).optional(),
    empresas: z.array(z.object({ nombre: z.string(), razon: z.string(), rol: z.string(), texto: z.string(), logo: image(), matriz: z.boolean().default(false) })).optional(),
    categorias: z.array(z.string()).optional(),
    // Cómo lo hacemos como plano navegable (3-dic, maqueta como-lo-hacemos): columnas = etapas (A-E), filas = ópticas,
    // piezas que abren su detalle. `contenido` toma el texto de otro campo (política, reglas, piensa, indicadores,
    // herramienta) o de las categorías de compra de red.*.md; `propuesta` = texto nuevo por validar (va a /pendientes/).
    plano: z.object({
      etapas: z.array(z.object({ letra: LETRA, nombre: z.string(), texto: z.string(), propuesta: z.boolean().optional() })).length(5),
      opticas: z.array(z.object({ id: OPTICA, nombre: z.string(), texto: z.string(), propuesta: z.boolean().optional() })).length(4),
      piezas: z.array(z.object({
        id: z.string(), optica: OPTICA, etapa: LETRA, hasta: LETRA.optional(), titulo: z.string(), texto: z.string().optional(),
        tipo: z.enum(['actividad', 'decision', 'transversal']).default('actividad'),
        contenido: z.enum(['politica', 'reglas', 'piensa', 'indicadores', 'compras', 'herramienta']).optional(),
        herramienta: z.string().optional(), usa: z.array(z.string()).default([]),
        boton: z.object({ texto: z.string(), ruta: z.enum(['contacto', 'proveedores', 'vacantes', 'documentos']) }).optional(),
        propuesta: z.boolean().optional(),
      })),
      certificaciones: z.object({ titulo: z.string(), texto: z.string(), rotulo: z.string() }),
    }).optional(),
    piensa: z.object({ texto: z.string(), pasos: z.array(z.object({ titulo: z.string(), texto: z.string() })) }).optional(),
    // Herramientas tecnológicas de gestión (acta, bloque 6): nombre, para qué y uso.
    // Diagrama (13-nov): módulos y una base `transversal` (Microsoft 365). `logo`: SVG en public/logos/ (por confirmar con TI).
    herramientas: z.array(z.object({
      nombre: z.string(), categoria: z.string(), uso: z.string(),
      transversal: z.boolean().optional(), apps: z.array(z.string()).optional(), logo: z.string().optional(),
      /** Etapas del plano en que se usa (A-E). */
      etapas: z.array(LETRA).optional(),
    })).optional(),
    // Acreedores y legales: documentos en PDF (public/documentos/).
    documentos: z.array(z.object({ numero: z.string(), titulo: z.string(), fecha: z.string(), pdf: z.string(), estado: z.enum(['vigente', 'anterior']) })).optional(),
    documento: z.object({ codigo: z.string(), actualizacion: z.number(), fecha: z.string(), ley: z.string(), pdf: z.string() }).optional(),
    valores: z.array(z.object({ nombre: z.string(), frase: z.string(), icono: z.enum(['ventana', 'anillos', 'calendario', 'escalones', 'casco', 'pulso', 'retorno']) })).optional(),
    // Presencia: el lema (titulo + clave) es opcional; en el plan V4 el H2 sale de `bloques.presencia`.
    presencia: z.object({ titulo: z.string().optional(), clave: z.string().optional(), texto: z.string() }).optional(),
  }),
});

// Noticias y adjudicados (especificación §4, guía §12.5): un archivo por noticia e idioma. Con menos de 3 en
// español la sección no se publica (src/lib/noticias.ts).
const noticias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/noticias', generateId: porArchivo }),
  schema: ({ image }) => z.object({
    lang: z.enum(['es', 'en']),
    slug: z.string(),
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    tipo: z.enum(['adjudicacion', 'iniciativa', 'evento']), // acta GHL-WEB-001: adjudicaciones, iniciativas y eventos
    muestra: z.boolean().optional(), // entrada de muestra (R5): bloquea el lanzamiento hasta reemplazarla
    foto: image().optional(),
    proyecto: reference('proyectos').optional(),
    etiqueta: z.string().optional(),
  }),
});

// Documentos públicos (plan AG.11): PDF en public/documentos/<carpeta>/; `pdf.en` es la versión en inglés si existe.
const documentos = defineCollection({
  loader: file('src/content/documentos.yaml'),
  schema: z.object({
    orden: z.number(),
    carpeta: z.enum(['certificaciones', 'politicas', 'portafolio', 'brochures', 'formularios', 'directorio']),
    titulo: texto,
    descripcion: texto,
    pdf: z.object({ es: z.string().regex(/^[A-Za-z0-9/._-]+\.pdf$/), en: z.string().regex(/^[A-Za-z0-9/._-]+\.pdf$/).optional() }),
    area: z.string(),
    emisor: z.string(),
    codigo: z.string().optional(),
    vigenteHasta: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    actualizado: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    datosClave: z.string().optional(),
  }),
});

export const collections = { proyectos, capacidades, tipos, sectores, sedes, certificaciones, historia, testimonios, sitio, paginas, noticias, documentos };
