// Demo para el comité en Vercel (3-dic): compila en modo `demo` (formularios y agente avisan que no envían) en
// demo-vercel/, quita lo que no aplica sin PHP o es interno, marca todo con noindex y publica SOLO ese HTML
// estático (no sube el código fuente) en el proyecto webhl-demo del equipo GrupoHL.
// Uso: `npm run demo` (compila y publica) · `npm run demo -- --sin-publicar` (solo compila).
import { execSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';

const SALIDA = 'demo-vercel';
const PROYECTO = 'webhl-demo';
const EQUIPO = 'grupo-hl';
const correr = (cmd) => execSync(cmd, { stdio: 'inherit' });

correr(`npx astro build --mode demo --outDir ${SALIDA}`);

// Sin PHP en Vercel; .htaccess y sitemap son de producción; /pendientes/ y /muestra/ son internos.
for (const x of ['api/agente.php', 'api/enviar.php', 'api/.user.ini', 'api/.htaccess', 'api/conocimiento.json',
  '.htaccess', 'sitemap.xml', 'pendientes', 'muestra', 'en/pendientes', 'en/muestra']) {
  rmSync(`${SALIDA}/${x}`, { recursive: true, force: true });
}
// Rastreo permitido a propósito: el buscador tiene que poder leer la cabecera noindex para no indexar.
writeFileSync(`${SALIDA}/robots.txt`, 'User-agent: *\nAllow: /\n');
writeFileSync(`${SALIDA}/vercel.json`, JSON.stringify({
  trailingSlash: true,
  headers: [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }],
}, null, 2));

if (!process.argv.includes('--sin-publicar')) {
  correr(`vercel deploy ${SALIDA} --prod --yes --project ${PROYECTO} --create-if-missing --scope ${EQUIPO}`);
}
