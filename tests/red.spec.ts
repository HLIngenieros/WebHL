// Con quién lo hacemos (plan V6, flujograma v8 lámina 47; desde el 3-dic solo gente y noticias).
import { test, expect } from '@playwright/test';
import { auditar } from '../src/lib/contenido';

test.describe('Con quién lo hacemos', () => {
  test('solo gente que cumple y noticias (recorte del 3-dic)', async ({ page }) => {
    await page.goto('/red/');
    await expect(page.locator('h1')).toHaveText('Construimos con los mejores');
    expect(await page.locator('main h2[id]').evaluateAll((h) => h.map((x) => x.id))).toEqual(['red-gente', 'red-noticias']);
    await expect(page.locator('.gente a.btn')).toHaveAttribute('href', '/vacantes/');
    await expect(page.locator('.noticias .noti')).toHaveCount(3);
  });

  test('en inglés, en /en/network/ con sus enlaces EN', async ({ page }) => {
    await page.goto('/en/network/');
    await expect(page.locator('h1')).toHaveText('We build with the best');
    await expect(page.locator('.gente a.btn')).toHaveAttribute('href', '/en/jobs/');
  });

  test('un testimonio sin cita es un pendiente que bloquea el lanzamiento', () => {
    const paginas = [{ id: 'red.es', data: { pagina: 'red', lang: 'es', testimonios: [{ empresa: 'Cemex' }, { empresa: 'Argos', cita: 'Cumplieron.' }] } }];
    const ps = auditar({ paginas } as never, { modo: 'desarrollo' }).filter((x) => x.campo === 'testimonio');
    expect(ps).toMatchObject([{ bloquea: true, detalle: expect.stringContaining('Cemex') }]);
  });
});
