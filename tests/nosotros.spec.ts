import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { hitos, tratamiento, avance } from '../src/lib/nosotros';
import { auditar } from '../src/lib/contenido';

// ── Contenido de Nosotros (guía §12.2-12.3) ──

const HOY = new Date(2026, 9, 19);
const hito = (id: string, orden: number, anio: number, decada: string) =>
  ({ id, data: { orden, anio, decada: { es: decada, en: decada }, es: { titulo: id, texto: 'T' } } });
const HISTORIA = [
  hito('la-idea-de-servicio', 1, 1968, 'Década de los 60'),
  hito('iniciando-la-operacion', 2, 1970, 'Década de los 70'),
  hito('hacia-la-especializacion', 3, 1980, 'Década de los 80'),
  hito('el-desarrollo', 4, 1990, 'Década de los 90'),
  hito('alianzas-para-crecer', 5, 2000, 'Desde el 2000'),
];

test.describe('línea del tiempo', () => {
  test('hitos(): los 5 en orden y "Hoy" al final con el año actual', () => {
    const xs = hitos([...HISTORIA].reverse() as never, 'es', HOY);
    expect(xs).toHaveLength(6);
    expect(xs.map((h) => h.anio)).toEqual([1968, 1970, 1980, 1990, 2000, 2026]);
    expect(xs.at(-1)!.hoy).toBe(true);
    expect(xs.slice(0, 5).every((h) => !h.hoy)).toBe(true);
    expect(xs[0].decada).toBe('Década de los 60');
  });

  test('tratamiento(): blanco y negro en 1968, color pleno hoy', () => {
    expect(tratamiento(1968, HOY)).toEqual({ gris: 1, sepia: 0.35, contraste: 1.12 });
    expect(tratamiento(2026, HOY)).toEqual({ gris: 0, sepia: 0, contraste: 1 });
    const medio = tratamiento(1997, HOY);
    expect(medio.gris).toBeGreaterThan(0);
    expect(medio.gris).toBeLessThan(1);
  });

  test('avance(): del primer hito al último con el scroll', () => {
    const anios = [1968, 1970, 1980, 1990, 2000, 2026];
    expect(avance(0, anios)).toEqual({ anio: 1968, indice: 0, local: 0 });
    expect(avance(1, anios)).toMatchObject({ anio: 2026, indice: 5 });
    // Al final del scroll el navegador redondea: el hito acompaña al año que se muestra.
    expect(avance(0.9999, anios)).toMatchObject({ anio: 2026, indice: 5 });
    const entre = avance((1985 - 1968) / (2026 - 1968), anios);
    expect(entre.indice).toBe(2);
    expect(entre.local).toBeGreaterThan(0);
    expect(entre.local).toBeLessThan(1);
  });
});

test.describe('avisos de contenido', () => {
  test('testimonios y asociadas no generan pendientes (no se publican, R-7)', () => {
    const datos = {
      testimonios: [{ id: 't1', data: { autorizado: false, cargo: { es: 'C', en: 'C' }, cita: { es: 'Q', en: 'Q' } } }],
      sitio: [{ id: 'hl', data: { paises: ['CO'], video: { mp4: '/v.mp4' }, textos: 'aprobados', asociadas: [{ nombre: 'ECOHL', aprobada: false }], clientes: [], cifras: [] } }],
    };
    const ps = auditar(datos as never, { modo: 'lanzamiento' });
    expect(ps.filter((p) => p.coleccion === 'testimonios' || p.campo === 'asociadas')).toEqual([]);
  });

  test('las fotos de archivo en baja resolución son un aviso, no un bloqueo', () => {
    const ps = auditar({ historia: HISTORIA } as never, { modo: 'desarrollo' });
    expect(ps.filter((p) => p.coleccion === 'historia' && p.campo === 'anio')).toEqual([]);
    expect(ps.find((p) => p.coleccion === 'historia' && p.campo === 'fotos')).toMatchObject({ tipo: 'aviso', bloquea: false });
  });
});

// ── Página Nosotros (guía §12.2) ──

test.describe('página Nosotros', () => {
  test('un solo h1 (2.1), propuesta de valor (2.2) y misión del tablero (2.7); sin visión (V-5)', async ({ page }) => {
    await page.goto('/nosotros/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Desarrollador regional de proyectos ready-to-build');
    await expect(page.locator('.lead-1')).toContainText('No vendemos horas hombre: entregamos arranques limpios.');
    await expect(page.locator('.mision')).toContainText('Somos un desarrollador regional de proyectos ready-to-build de misión crítica');
    await expect(page.locator('#mv-titulo')).toHaveText('Lo que nos mueve');
    await expect(page.locator('.vision, .indicador-valor')).toHaveCount(0);
  });

  test('la línea del tiempo lleva su título visible (2.3) y la tira lo usa como nombre', async ({ page }) => {
    await page.goto('/nosotros/');
    await expect(page.locator('#historia-titulo')).toHaveText('De 1968 a la región');
    await expect(page.locator('[data-tira]')).toHaveAttribute('aria-labelledby', 'historia-titulo');
    await expect(page.locator('.tira-lista h3').last()).toHaveText('Integrador especializado');
  });

  test('seis valores (2.8), cada uno con su pictograma y su frase', async ({ page }) => {
    await page.goto('/nosotros/');
    const valores = page.locator('.valor');
    await expect(valores).toHaveCount(6);
    await expect(page.locator('.valor svg[aria-hidden="true"]')).toHaveCount(6);
    await expect(valores.locator('.valor-nombre')).toHaveText(['Excelencia', 'Compromiso', 'Transparencia', 'Desarrollo', 'Innovación', 'Confianza']);
    // Frases con comas y dos puntos: no se cortan (YAML en línea).
    await expect(valores.nth(1)).toContainText('Cumplimos plazo, costo y alcance, porque de ello depende la operación del cliente.');
    await expect(valores.nth(2)).toContainText('No ocultamos los desafíos: gestionamos los riesgos a la vista');
  });

  test('presencia regional (2.9) con enlace al mapa de Qué hacemos', async ({ page }) => {
    await page.goto('/nosotros/');
    await expect(page.locator('#presencia-titulo')).toHaveText('Presencia en la región');
    await expect(page.locator('.presencia-enlace')).toHaveAttribute('href', '/proyectos/#explorador');
  });

  test('sin testimonios, empresas asociadas ni cierre (acta R-7)', async ({ page }) => {
    await page.goto('/nosotros/');
    await expect(page.locator('.testimonios, .asociadas, .asociada, .mosaico, .cierre')).toHaveCount(0);
  });

  test('presencia: mapa con los 7 países con obra, un punto por país y sin direcciones', async ({ page }) => {
    await page.goto('/nosotros/');
    const botones = page.locator('.presencia-paises button');
    expect((await botones.allTextContents()).map((x) => x.replace(/^\s*[A-Z]{2}\s+/, '').trim())).toEqual(
      ['Colombia', 'Panamá', 'Costa Rica', 'República Dominicana', 'Guatemala', 'Bolivia', 'Ecuador']);
    await expect(page.locator('.presencia .pm-punto')).toHaveCount(7);
    await expect(page.locator('.presencia .pm-tierra path.obra')).toHaveCount(7);
    await expect(page.locator('.presencia')).not.toContainText(/Calle|Carrera|Km|Avenida/);
  });

  test('presencia: el pulso recorre los países y elegir uno lo fija', async ({ page }) => {
    await page.clock.install();
    await page.goto('/nosotros/');
    await page.locator('.presencia').scrollIntoViewIfNeeded();
    const botones = page.locator('.presencia-paises button');
    await expect(botones.nth(0)).toHaveAttribute('aria-pressed', 'true');
    await page.clock.fastForward(2600);
    await expect(botones.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.pm-punto.activo')).toHaveAttribute('data-pais', 'PA');
    await botones.nth(5).click();
    await page.clock.fastForward(8000);
    await expect(botones.nth(5)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.pm-punto.activo')).toHaveAttribute('data-pais', 'BO');
  });

  test('presencia: con movimiento reducido no hay recorrido', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await page.goto('/nosotros/');
    await page.locator('.presencia').scrollIntoViewIfNeeded();
    await page.clock.fastForward(10000);
    await expect(page.locator('.presencia-paises button').nth(0)).toHaveAttribute('aria-pressed', 'true');
  });

  for (const tema of ['light', 'dark'] as const) {
    test(`sin violaciones de accesibilidad (${tema})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      await page.goto('/nosotros/');
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }

  test('a 360 px sin scroll horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/nosotros/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
});

// ── Tira de negativos (guía §12.3) ──

const ANIO = new Date().getFullYear();
const irA = (page: import('@playwright/test').Page, fraccion: number) =>
  page.evaluate((f) => {
    const s = document.querySelector<HTMLElement>('[data-tira]')!;
    const top = s.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + (s.offsetHeight - window.innerHeight) * f);
  }, fraccion);

test.describe('tira de negativos', () => {
  test.describe('sin JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('los 6 hitos se leen en lista con su foto y su década', async ({ page }) => {
      await page.goto('/nosotros/');
      const hitos = page.locator('.tira-lista > li');
      await expect(hitos).toHaveCount(6);
      await expect(page.locator('.tira-lista img')).toHaveCount(6);
      await expect(hitos.nth(0)).toContainText('Década de los 60');
      await expect(hitos.nth(5)).toContainText(String(ANIO));
      await expect(page.locator('.tira-escena')).toBeHidden();
    });
  });

  test('con movimiento reducido es la misma lista, sin escenario fijo', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/nosotros/');
    await expect(page.locator('.tira-lista > li').nth(3)).toBeVisible();
    await expect(page.locator('.tira-escena')).toBeHidden();
  });

  test('con el scroll, el año corre y cambian los hitos', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 800 });
    await page.goto('/nosotros/');
    await expect(page.locator('[data-tira]')).toHaveClass(/activa/);
    await irA(page, 0.55);
    await expect(page.locator('.escena-titulo')).toHaveText(/Una línea de cemento completa|Alianzas para crecer/);
    await expect.poll(async () => Number(await page.locator('.escena-anio-texto').textContent())).toBeGreaterThanOrEqual(1990);
    expect(Number(await page.locator('.escena-anio-texto').textContent())).toBeLessThanOrEqual(2000);
    await irA(page, 1);
    await expect(page.locator('.escena-titulo')).toHaveText('Integrador especializado');
    await expect(page.locator('.escena-anio-texto')).toHaveText(String(ANIO));
  });

  test('a 360 px el año no desborda', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/nosotros/');
    await irA(page, 0.3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
});
