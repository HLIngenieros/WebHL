import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Matriz de pantallas de la especificación §6 + móvil en horizontal + 320 px (el más angosto en uso; ahí desbordaba Acreedores).
const PANTALLAS = [[320, 640], [360, 780], [390, 844], [768, 1024], [1024, 768], [1366, 768], [1920, 1080], [2560, 1440], [844, 390]];
const PAGINAS = [
  '/', '/nosotros/', '/en/about/', '/muestra/', '/pendientes/', '/404.html',
  '/proyectos/', '/en/projects/', '/proyectos/planta-columbus/', '/proyectos/torre-grua-maceo/',
  '/red/', '/en/network/',
  '/gestion-integral/', '/en/integrated-management/', '/acreedores/', '/legal/datos/', '/legal/terminos/',
];

for (const [w, h] of PANTALLAS) {
  for (const ruta of PAGINAS) {
    test(`${ruta} a ${w}×${h}: sin scroll horizontal ni violaciones de accesibilidad`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(ruta);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      // content-visibility: auto no pinta lo que está fuera de pantalla: axe tomaría el fondo equivocado
      await page.addStyleTag({ content: '* { content-visibility: visible !important; }' });
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      const nombre = `${ruta.replace(/[^a-z0-9]+/gi, '_') || 'inicio'}-${w}x${h}.png`;
      await page.screenshot({ path: `test-results/pantallas/${nombre}`, fullPage: true });
    });
  }
}

// Modo oscuro: los chips de aviso con texto fijo oscuro (--hl-tinta) sobre --signal-soft quedaban ilegibles (1,1:1).
for (const [w, h] of [[390, 844], [1280, 800]]) {
  for (const ruta of PAGINAS) {
    test(`${ruta} en oscuro a ${w}×${h}: sin violaciones de accesibilidad`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
      await page.goto(ruta);
      await page.addStyleTag({ content: '* { content-visibility: visible !important; }' });
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
}
