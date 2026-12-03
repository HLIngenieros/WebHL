// Con quién lo hacemos (plan V6, flujograma v8 lámina 47, maqueta 4A).
import { test, expect } from '@playwright/test';
import { auditar } from '../src/lib/contenido';

test.describe('Con quién lo hacemos', () => {
  test('secciones en el orden del flujograma, con accesos desde el encabezado', async ({ page }) => {
    await page.goto('/red/');
    await expect(page.locator('h1')).toHaveText('Construimos con los mejores');
    const ids = await page.locator('main h2[id]').evaluateAll((h) => h.map((x) => x.id));
    expect(ids).toEqual(['red-clientes', 'red-empresas', 'red-aliados', 'red-gente', 'red-noticias']);
    expect(await page.locator('.secciones a').evaluateAll((a) => a.map((x) => x.getAttribute('href')))).toEqual(ids.map((i) => `#${i}`));
  });

  test('clientes en tres columnas (cemento, minería, otros), con los logos de la ficha 5.3 y un testimonio cada una', async ({ page }) => {
    await page.goto('/red/');
    await expect(page.locator('.col-ind h3')).toHaveText(['Cemento', 'Minería', 'Otros sectores']);
    const logos = await page.locator('.col-ind').evaluateAll((cs) => cs.map((c) => [...c.querySelectorAll('.logos img')].map((i) => i.getAttribute('alt'))));
    expect(logos).toEqual([
      ['Cementos Argos', 'Cemex', 'OHLA'],
      ['Cerrejón', 'Zijin-Continental Gold'],
      ['Chevron', 'Hyundai Heavy Industries', 'Unilever', 'Occidental', 'Diana Pet Food'],
    ]);
    await expect(page.locator('.testi')).toHaveCount(3);
    await expect(page.locator('.testi.pendiente .chip-pend')).toHaveCount(3);
  });

  test('un grupo, tres especialidades: la matriz primero; aliados con 5 categorías; gente y noticias con sus enlaces', async ({ page }) => {
    await page.goto('/red/');
    await expect(page.locator('.emp h3')).toContainText(['HL Ingenieros', 'HL Infraestructura', 'ECOHL']);
    await expect(page.locator('.emp.matriz')).toHaveCount(1);
    await expect(page.locator('.cats li')).toHaveCount(5);
    await expect(page.locator('.aliados a.btn')).toHaveAttribute('href', '/proveedores/');
    await expect(page.locator('.gente a.btn')).toHaveAttribute('href', '/vacantes/');
    await expect(page.locator('.noticias .noti')).toHaveCount(3);
  });

  test('en inglés, en /en/network/ con sus enlaces EN', async ({ page }) => {
    await page.goto('/en/network/');
    await expect(page.locator('h1')).toHaveText('We build with the best');
    await expect(page.locator('.aliados a.btn')).toHaveAttribute('href', '/en/suppliers/');
  });

  test('un testimonio sin cita es un pendiente que bloquea el lanzamiento', () => {
    const paginas = [{ id: 'red.es', data: { pagina: 'red', lang: 'es', testimonios: [{ empresa: 'Cemex' }, { empresa: 'Argos', cita: 'Cumplieron.' }] } }];
    const ps = auditar({ paginas } as never, { modo: 'desarrollo' }).filter((x) => x.campo === 'testimonio');
    expect(ps).toMatchObject([{ bloquea: true, detalle: expect.stringContaining('Cemex') }]);
  });
});
