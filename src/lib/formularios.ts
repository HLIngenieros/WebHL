// Formularios por intención (especificación §5, D7), en el orden de las pestañas de Contáctanos. Una sola definición alimenta la isla, las páginas y,
// por /api/config.json, al PHP que valida (mismos ids y obligatorios en los dos lados).
// V7 (flujograma v8, lámina 54): cada buzón pide solo lo que dice su lámina; textos 6.1-6.7, opción A provisional.
import type { ClaveRuta, Lang } from '../i18n/rutas';

type T = Record<Lang, string>;
export type Intencion = 'cotizacion' | 'proveedor' | 'empleo' | 'etico';
export type TipoCampo = 'text' | 'email' | 'tel' | 'pais' | 'categoria' | 'opciones' | 'file';

export interface Campo {
  id: string;
  label: T;
  tipo: TipoCampo;
  opciones?: T[];
  opcional?: boolean;
  /** Se oculta y deja de ser obligatorio si el reporte es anónimo (buzón ético). */
  identifica?: boolean;
  auto?: string;
  ancho?: boolean;
}

export interface DefFormulario {
  id: Intencion;
  codigo: string;
  ruta: ClaveRuta;
  nombre: T;
  desc: T;
  icono: string;
  /** Texto del buzón sobre su formulario (fichas 6.2-6.5). */
  intro: T;
  /** Garantías del buzón ético (6.4): [título, texto]. */
  garantias?: [T, T][];
  mensaje: T;
  /** Confirmación propia; sin ella va la general con radicado (6.7). */
  respuesta?: T;
  campos: Campo[];
}

const nombre: Campo = { id: 'nombre', label: { es: 'Nombre y apellido', en: 'Full name' }, tipo: 'text', auto: 'name' };
const correo: Campo = { id: 'correo', label: { es: 'Correo', en: 'Email' }, tipo: 'email', auto: 'email' };
const tel: Campo = { id: 'telefono', label: { es: 'Teléfono', en: 'Phone' }, tipo: 'tel', auto: 'tel', opcional: true };
/** PDF opcional de hasta 5 MB (R-8): uno por formulario, validado también en el PHP. */
const adjunto = (es: string, en: string): Campo => ({ id: 'adjunto', label: { es: `${es} (PDF, máx. 5 MB)`, en: `${en} (PDF, max. 5 MB)` }, tipo: 'file', opcional: true, ancho: true });
const op = (...xs: [string, string][]): T[] => xs.map(([es, en]) => ({ es, en }));

/** Plazo de respuesta de 6.2 y 6.7 ("[2] días hábiles", por confirmar con Comercial). */
export const PLAZO_DIAS = 2;

export const FORMULARIOS: DefFormulario[] = [
  {
    id: 'cotizacion', codigo: 'F-01', ruta: 'contacto',
    nombre: { es: 'Cotizar un proyecto', en: 'Request a quote' },
    desc: { es: 'Construcción nueva, ampliación o repotenciación', en: 'New build, expansion or upgrade' },
    icono: 'M6 34h28M10 34V14l10-8 10 8v20M16 34v-9h8v9',
    intro: {
      es: `Cuéntenos qué necesita construir, ampliar o repotenciar. Analizaremos su proyecto desde la ejecución y le responderemos en ${PLAZO_DIAS} días hábiles.`,
      en: `Tell us what you need to build, expand or upgrade. We will review your project from an execution standpoint and reply within ${PLAZO_DIAS} business days.`,
    },
    mensaje: { es: 'Descripción del proyecto: alcance, ubicación y plazo', en: 'Project description: scope, location and timing' },
    campos: [
      nombre,
      { id: 'empresa', label: { es: 'Empresa', en: 'Company' }, tipo: 'text', auto: 'organization' },
      { ...correo, label: { es: 'Correo corporativo', en: 'Business email' } },
      tel,
      { id: 'industria', label: { es: 'Industria', en: 'Industry' }, tipo: 'opciones',
        opciones: op(['Minería', 'Mining'], ['Cemento', 'Cement'], ['Otros sectores', 'Other sectors']) },
      { id: 'tipo', label: { es: 'Tipo de proyecto', en: 'Project type' }, tipo: 'opciones',
        opciones: op(['Construcción nueva', 'New build'], ['Ampliación', 'Expansion'], ['Repotenciación', 'Upgrade'], ['Otro', 'Other']) },
      { id: 'pais', label: { es: 'País de la obra', en: 'Project country' }, tipo: 'pais' },
      adjunto('Pliego o alcance', 'Scope or bid documents'),
    ],
  },
  {
    id: 'proveedor', codigo: 'F-02', ruta: 'proveedores',
    nombre: { es: 'Ser proveedor', en: 'Become a supplier' },
    desc: { es: 'Inscripción en la base de proveedores', en: 'Registration in our supplier base' },
    icono: 'M4 28h22V12H4zM26 18h6l4 5v5H26M10 32a3 3 0 1 0 0-.1M30 32a3 3 0 1 0 0-.1',
    intro: {
      es: 'Inscriba su empresa en nuestra base de proveedores. Compras revisa cada inscripción y le contactará cuando haya una necesidad de su categoría.',
      en: 'Register your company in our supplier base. Procurement reviews every registration and will contact you when there is a need in your category.',
    },
    mensaje: { es: 'Productos o servicios que ofrece', en: 'Products or services you offer' },
    campos: [
      { id: 'empresa', label: { es: 'Razón social', en: 'Company name' }, tipo: 'text', auto: 'organization' },
      { id: 'nit', label: { es: 'NIT / RUC', en: 'Tax ID' }, tipo: 'text' },
      { ...nombre, label: { es: 'Persona de contacto', en: 'Contact person' } },
      correo,
      // Las categorías de compra de Con quién lo hacemos (5.6): una sola fuente, `paginas/red.*.md`.
      { id: 'categoria', label: { es: 'Categoría', en: 'Category' }, tipo: 'categoria' },
      adjunto('Portafolio', 'Company portfolio'),
    ],
  },
  {
    id: 'etico', codigo: 'F-03', ruta: 'buzon',
    nombre: { es: 'Buzón ético', en: 'Ethics line' },
    desc: { es: 'Confidencial, puede ser anónimo', en: 'Confidential, may be anonymous' },
    icono: 'M20 4l13 5v10c0 8-6 14-13 17C13 33 7 27 7 19V9zM14 20l4 4 8-8',
    intro: {
      es: 'Un canal para reportar conductas contrarias a la ética, la ley o nuestras políticas.',
      en: 'A channel to report conduct that goes against ethics, the law or our policies.',
    },
    garantias: [
      [{ es: 'Confidencial', en: 'Confidential' }, { es: 'Solo lo revisa el comité de ética.', en: 'Only the ethics committee reviews it.' }],
      [{ es: 'Anónimo', en: 'Anonymous' }, { es: 'Puede reportar sin dar su nombre.', en: 'You can report without giving your name.' }],
      [{ es: 'Sin represalias', en: 'No retaliation' }, { es: 'Protegemos a quien reporta de buena fe.', en: 'We protect anyone who reports in good faith.' }],
      [{ es: 'Con radicado', en: 'Case number' }, { es: 'Siga su caso con un número.', en: 'Follow your case with a number.' }],
    ],
    mensaje: { es: 'Describa lo ocurrido: qué, cuándo y dónde', en: 'Describe what happened: what, when and where' },
    respuesta: { es: 'Su reporte va directo al comité de ética, sin pasar por el asistente ni por el registro comercial. Guarde el radicado para consultar su estado.', en: 'Your report goes straight to the ethics committee, bypassing the assistant and sales records. Keep the reference number to check its status.' },
    campos: [
      { ...nombre, identifica: true },
      { ...correo, label: { es: 'Correo para seguimiento', en: 'Email for follow-up' }, identifica: true },
      { id: 'tipo', label: { es: 'Tipo de reporte', en: 'Type of report' }, tipo: 'opciones',
        opciones: op(['Conflicto de interés', 'Conflict of interest'], ['Fraude o soborno', 'Fraud or bribery'], ['Acoso', 'Harassment'], ['Seguridad y salud', 'Health and safety'], ['Otra', 'Other']) },
      adjunto('Soporte', 'Supporting document'),
    ],
  },
  {
    id: 'empleo', codigo: 'F-04', ruta: 'trabaje',
    nombre: { es: 'Únete a nuestro equipo', en: 'Join our team' },
    desc: { es: 'Hoja de vida para obra u oficina', en: 'Résumé for site or office roles' },
    icono: 'M8 18a12 10 0 0 1 24 0zM6 18h28M20 8v-2M14 26h12v8H14z',
    intro: {
      es: '¿Quiere construir con nosotros? Consulte las vacantes abiertas o déjenos su hoja de vida para futuros procesos en obra y oficina.',
      en: 'Want to build with us? See our open positions or leave your résumé for future openings on site and in the office.',
    },
    mensaje: { es: 'Experiencia y cargo al que aspira', en: 'Experience and the role you are seeking' },
    campos: [
      nombre, correo, tel,
      { id: 'area', label: { es: 'Área', en: 'Area' }, tipo: 'opciones',
        opciones: op(['Obra', 'Site'], ['Ingeniería', 'Engineering'], ['HSE', 'HSE'], ['Administración', 'Administration']) },
      { id: 'cv', label: { es: 'Hoja de vida (PDF, máx. 5 MB)', en: 'Résumé (PDF, max. 5 MB)' }, tipo: 'file', ancho: true },
    ],
  },
];

export const MENSAJE_MIN = 20;
export const MENSAJE_MAX = 1500;
export const CV_MAX = 5 * 1024 * 1024;

export const formulario = (id: Intencion) => FORMULARIOS.find((f) => f.id === id)!;

/** Reglas que comparte el PHP: obligatorios por intención (con y sin anonimato). */
export const reglasServidor = () => Object.fromEntries(FORMULARIOS.map((f) => [f.id, {
  codigo: f.codigo,
  nombre: f.nombre.es,
  campos: f.campos.map((c) => ({ id: c.id, label: c.label.es, tipo: c.tipo, opcional: !!c.opcional, identifica: !!c.identifica })),
}]));

/** Textos de la isla (se pasan ya resueltos al idioma). */
export const TEXTOS = {
  es: {
    motivo: 'Motivo', datos: 'Sus datos', mensaje: 'Mensaje', envio: 'Envío', hoja: 'Hoja', de: 'de', radicada: 'Radicada',
    cuentenos: 'Cuéntenos', revise: 'Revise y envíe', seleccione: 'Seleccione…', opcional: 'opcional',
    atras: '← Atrás', continuar: 'Continuar →', enviar: 'Enviar solicitud', enviando: 'Enviando…',
    pistas: ['Los campos se revisan al salir de cada uno', 'Sea concreto: alcance, lugar y plazo', 'Falta la autorización de datos', 'Listo para enviar'],
    obligatorio: 'Este campo es obligatorio.', correoMal: 'Revise el correo (ejemplo: nombre@empresa.com).', pdfMal: 'Adjunte un PDF de máximo 5 MB.',
    minimo: 'Mínimo', faltan: 'Faltan', caracteres: 'caracteres', suficiente: 'Suficiente', escriba: 'Escriba al menos',
    // 6.6 (texto legal, lo valida Jurídica). El correo de datos personales está por definir: se remite a la política.
    ley1: 'Autorizo a HL Ingenieros S.A. y a las empresas del Grupo HL a tratar mis datos personales para atender esta solicitud, conforme a la', ley2: 'Política de Tratamiento de Datos Personales M-TI-001', ley3: 'y a la Ley 1581 de 2012. Puedo conocer, actualizar, rectificar o suprimir mis datos por los canales de esa política.',
    anonimo: 'Enviar de forma anónima (sin nombre ni correo)', anonimoSi: 'Anónimo', identidad: 'Identidad',
    recibida: 'Solicitud recibida', radicado: 'Radicado', buzon: 'Buzón', otraVez: 'Enviar otra solicitud',
    // 6.7
    gracias: (r: string) => `Gracias. Recibimos su mensaje con el radicado ${r}. El equipo indicado le responderá en un plazo de ${PLAZO_DIAS} días hábiles al correo que registró.`,
    postulacion: 'Postulación a', quitar: 'Quitar ×', vacante: 'Vacante',
    fallo: 'No se pudo enviar. Revise su conexión e intente de nuevo, o escriba a', otro: 'Otro',
    demo: 'Versión de demostración: el envío está desactivado. Ningún dato sale de esta página.',
  },
  en: {
    motivo: 'Reason', datos: 'Your details', mensaje: 'Message', envio: 'Send', hoja: 'Sheet', de: 'of', radicada: 'Filed',
    cuentenos: 'Tell us', revise: 'Review and send', seleccione: 'Select…', opcional: 'optional',
    atras: '← Back', continuar: 'Continue →', enviar: 'Send request', enviando: 'Sending…',
    pistas: ['Fields are checked as you leave each one', 'Be specific: scope, location and timing', 'Data authorization is missing', 'Ready to send'],
    obligatorio: 'This field is required.', correoMal: 'Check the email (e.g. name@company.com).', pdfMal: 'Attach a PDF of up to 5 MB.',
    minimo: 'Minimum', faltan: '', caracteres: 'characters left', suficiente: 'Enough', escriba: 'Write at least',
    ley1: 'I authorize HL Ingenieros S.A. and the Grupo HL companies to process my personal data to handle this request, under the', ley2: 'Personal Data Processing Policy M-TI-001', ley3: 'and Colombian Law 1581 of 2012. I can access, update, correct or delete my data through the channels in that policy.',
    anonimo: 'Send anonymously (no name or email)', anonimoSi: 'Anonymous', identidad: 'Identity',
    recibida: 'Request received', radicado: 'Reference', buzon: 'Inbox', otraVez: 'Send another request',
    gracias: (r: string) => `Thank you. We received your message under reference ${r}. The right team will reply within ${PLAZO_DIAS} business days to the email you provided.`,
    postulacion: 'Applying for', quitar: 'Remove ×', vacante: 'Position',
    fallo: 'The request could not be sent. Check your connection and try again, or write to', otro: 'Other',
    demo: 'Demo version: sending is disabled. No data leaves this page.',
  },
} as const;

/** Encabezado único de Contáctanos (6.1) para las 4 pestañas; cada URL conserva su título de documento. */
export const ENCABEZADO = {
  h1: [{ es: 'Hablemos de', en: "Let's talk about" }, { es: 'su proyecto', en: 'your project' }] as [T, T],
  lead: {
    es: 'Elija el motivo de su mensaje y lo recibirá el equipo indicado. Cada solicitud recibe un radicado: transparencia y seguimiento desde el primer contacto.',
    en: 'Choose the reason for your message and the right team will receive it. Every request gets a reference number: transparency and follow-up from the first contact.',
  } as T,
};
export const TITULOS: Record<Intencion, T> = {
  cotizacion: { es: 'Contáctanos', en: 'Contact us' },
  proveedor: { es: 'Proveedores', en: 'Suppliers' },
  // /vacantes ya se titula «Únete a nuestro equipo»: esta pestaña no repite el título.
  empleo: { es: 'Envíe su hoja de vida', en: 'Send your résumé' },
  etico: { es: 'Buzón ético', en: 'Ethics line' },
};
