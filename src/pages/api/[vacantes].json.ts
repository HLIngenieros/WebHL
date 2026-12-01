// Vacantes de MUESTRA para desarrollo. En producción, /api/vacantes.json lo escribe Power Automate desde la
// lista "Vacantes" de SharePoint (Talento Humano); por eso `--mode lanzamiento` no lo genera: subir `dist/`
// nunca pisa las vacantes reales ni publica las de muestra.
import type { APIRoute } from 'astro';
import muestra from '../../lib/vacantes-muestra.json';

export const getStaticPaths = () => (import.meta.env.MODE === 'lanzamiento' ? [] : [{ params: { vacantes: 'vacantes' } }]);

// Las fechas de la muestra se escribieron el 20-oct-2026; se corren al día de compilación para que no venzan
// (el tablero oculta las vacantes cerradas y las pruebas necesitan varias abiertas).
const BASE = Date.UTC(2026, 9, 20);
const DIA = 864e5;
const corre = (iso: string, d: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + d * DIA).toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  const hoy = new Date();
  const d = Math.max(0, Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - BASE) / DIA));
  return new Response(JSON.stringify(muestra.map((v) => ({ ...v, publicada: corre(v.publicada, d), cierre: corre(v.cierre, d) }))));
};
