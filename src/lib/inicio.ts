// Datos del Inicio (flujograma v8, plan V3). Funciones puras: el Inicio las alimenta con cargar().
import { numero, txt, type Texto } from './contenido';
import type { Lang } from '../i18n/rutas';

export type ClaveCifra = 'cemento' | 'mineria' | 'otros' | 'horas';
export type CifraInicio = {
  clave: ClaveCifra;
  valor: number;
  /** Valor final como se escribe en el HTML (el contador termina en él). */
  texto: string;
  unidad: string;
  descripcion: string;
  destacada: boolean;
};

/** Las cifras del Inicio (ficha 1.5) en el orden de sitio.yaml, con el número en el formato del idioma. */
export function cifrasInicio(
  xs: { clave: ClaveCifra; valor: number; destacada?: boolean; etiqueta: Texto; texto: Texto }[],
  lang: Lang,
): CifraInicio[] {
  return xs.map((c) => ({
    clave: c.clave, valor: c.valor, texto: numero(c.valor, lang),
    unidad: txt(c.etiqueta, lang)!, descripcion: txt(c.texto, lang)!, destacada: c.destacada ?? false,
  }));
}

/** El título del Inicio (ficha 1.1) en sus frases, una por línea: "Integramos proyectos." · "Construimos confianza." … */
export function frases(titulo: string): string[] {
  return (titulo.match(/[^.]+\.?/g) ?? [titulo]).map((x) => x.trim()).filter(Boolean);
}
