// Cómo lo hacemos como plano navegable (3-dic, maqueta como-lo-hacemos) · acreedores, legales y noticias.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Cómo lo hacemos: plano navegable', () => {
  test('el plano: 5 etapas (A-E), 4 ópticas, las piezas con su código y el rótulo del SGI', async ({ page }) => {
    await page.goto('/gestion-integral/');
    await expect(page.locator('h1')).toHaveText('Procura y construcción integradas, listas para operar');
    await expect(page.locator('.etapa strong')).toHaveText(['Oportunidad', 'Planear', 'Comprar', 'Construir', 'Entregar listo para operar']);
    await expect(page.locator('.optica')).toHaveText([/Comercial/, /Procura/, /HSE y calidad/, /TIC/]);
    await expect(page.locator('.pieza')).toHaveCount(18);
    await expect(page.locator('.pieza.decision .cod')).toHaveText('B1');
    await expect(page.locator('.pieza.transversal .cod')).toHaveText('A–E');
    await expect(page.locator('.pieza[data-id="procore"] .cod')).toHaveText('D–E');
    await expect(page.locator('.pl-rotulo')).toContainText('ISO 45001');
  });

  test('filtrar por óptica atenúa las demás filas; la etapa aísla su columna', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('/gestion-integral/');
    await page.locator('.opticas button', { hasText: 'HSE y calidad' }).click();
    await expect(page.locator('.opticas button[aria-pressed=true]')).toHaveText('HSE y calidad');
    await expect(page.locator('.celda:not(.apagada) .pieza')).toHaveCount(5);
    await expect(page.locator('.carril.on')).toHaveCount(1);
    await page.locator('.opticas button', { hasText: 'Todo el proceso' }).click();
    await page.locator('.etapa', { hasText: 'Comprar' }).click();
    await expect(page.locator('.etapa[aria-pressed=true] strong')).toHaveText('Comprar');
    // Columna C: compras, proveedores alineados y Libra; Microsoft 365 (transversal) no se apaga.
    await expect(page.locator('.celda:not(.apagada) .pieza')).toHaveText([/Compra y seguimiento/, /Proveedores alineados/, /Libra/, /Microsoft 365/]);
  });

  test('cada pieza abre su panel; Siguiente recorre la óptica y cerrar limpia la URL', async ({ page }) => {
    await page.goto('/gestion-integral/');
    await page.locator('.pieza[data-id="reglas"]').click();
    const panel = page.locator('.pl-panel');
    await expect(panel).toBeVisible();
    await expect(panel.locator('h2')).toHaveText('Reglas de Oro');
    await expect(panel.locator('.reglas li')).toHaveCount(10);
    await expect(page).toHaveURL(/#d-reglas$/);
    await panel.locator('.d-pie .sig').click();
    await expect(panel.locator('h2')).toHaveText('PIENSA®');
    await panel.locator('.d-pie .sig').click();
    await expect(panel.locator('.pl-cifra')).toHaveCount(4);
    await panel.locator('.d-pie .sig').click();
    await expect(panel.locator('h2')).toHaveText('Certificaciones ISO');
    await expect(panel.locator('.sellos li').first()).toContainText('ISO 9001');
    await expect(panel.locator('.d-pie .sig')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    expect(new URL(page.url()).hash).toBe('');
  });

  test('una herramienta citada lleva a su pieza de TIC; la URL con #d- abre el panel', async ({ page }) => {
    await page.goto('/gestion-integral/#d-compras');
    const panel = page.locator('.pl-panel');
    await expect(panel.locator('h2')).toHaveText('Compra y seguimiento');
    await expect(panel.locator('.cats li')).toHaveCount(5);
    await expect(panel.locator('a.btn')).toHaveAttribute('href', '/proveedores/');
    await panel.locator('.usa a', { hasText: 'Libra' }).click();
    await expect(panel.locator('h2')).toHaveText('Libra ERP');
    await expect(panel.locator('.uso li.on')).toHaveText([/^CComprar/, /^DConstruir/]);
  });

  test('en inglés vive en /en/integrated-management/ y /hse/ ya no existe', async ({ page, request }) => {
    await page.goto('/en/integrated-management/');
    await expect(page.locator('.etapa strong').first()).toHaveText('Opportunity');
    await expect(page.locator('#nav-principal a[href="/en/integrated-management/"]')).toHaveAttribute('aria-current', 'page');
    expect((await request.get('/hse/')).status()).toBe(404);
  });

  test('en el celular las etapas bajan en una columna y la óptica elegida oculta las demás', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/gestion-integral/');
    const [a, b] = await Promise.all([page.locator('.etapa').first().boundingBox(), page.locator('.etapa').nth(1).boundingBox()]);
    expect(b!.y).toBeGreaterThan(a!.y + 100);
    await page.locator('.opticas button', { hasText: 'TIC' }).click();
    await expect(page.locator('.celda:visible .pieza')).toHaveCount(5);
  });

  test.describe('sin JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('no hay filtro; cada pieza lleva a su detalle, que se lee bajo el plano', async ({ page }) => {
      await page.goto('/gestion-integral/');
      await expect(page.locator('.vista')).toBeHidden();
      await expect(page.locator('.detalles .det')).toHaveCount(19);
      await page.locator('.pieza[data-id="politica"]').click();
      await expect(page.locator('#d-politica')).toBeInViewport();
      await expect(page.locator('#d-politica .compromisos li')).toHaveCount(4);
    });
  });

  for (const tema of ['light', 'dark'] as const) {
    test(`axe sin violaciones (${tema}), también con el panel abierto`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: tema });
      await page.goto('/gestion-integral/');
      const tags = ['wcag2a', 'wcag2aa', 'wcag21aa'];
      let r = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      await page.locator('.pieza[data-id="indicadores"]').click();
      r = await new AxeBuilder({ page }).include('.pl-panel').withTags(tags).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
});

test.describe('acreedores y legales', () => {
  test('acreedores: en el pie y como pestaña de Documentos públicos (flujograma v8)', async ({ page }) => {
    await page.goto('/documentos/');
    await expect(page.locator('footer a[href="/acreedores/"]')).toHaveCount(1);
    await page.locator('.pst-pub a[href="/acreedores/"]').click();
    await expect(page).toHaveURL(/\/acreedores\/$/);
  });

  test('acreedores: las 3 convocatorias en PDF descargables desde el sitio', async ({ page, request }) => {
    await page.goto('/acreedores/');
    const docs = page.locator('.linea .doc');
    await expect(docs).toHaveCount(3);
    const href = await docs.first().getAttribute('href');
    expect(href).toMatch(/^\/documentos\/.+\.pdf$/);
    expect((await request.get(href!)).headers()['content-type']).toContain('pdf');
  });

  test('datos: cajetín con el PDF, aviso jurídico e índice que marca la sección', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('/legal/datos/');
    await expect(page.locator('.cajetin')).toContainText('M-TI-001');
    await expect(page.locator('.juridica')).toBeVisible();
    const enlaces = page.locator('.indice a');
    expect(await enlaces.count()).toBeGreaterThan(2);
    await page.locator('.texto h2').nth(2).scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollBy(0, 200));
    await expect(page.locator('.indice a.actual')).toHaveCount(1);
  });

  test('términos existe en los dos idiomas', async ({ page }) => {
    for (const url of ['/legal/terminos/', '/en/legal/terms/', '/en/legal/privacy/', '/en/creditors/']) {
      const r = await page.goto(url);
      expect(r?.status(), url).toBe(200);
      await expect(page.locator('h1'), url).toHaveCount(1);
    }
  });
});

test.describe('noticias (acta: adjudicaciones, iniciativas y eventos)', () => {
  test('el índice filtra por tipo y la marca sigue al botón también en dos filas (móvil)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const r = await page.goto('/noticias/');
    expect(r?.status()).toBe(200);
    await expect(page.locator('#nav-principal a[href="/red/"]')).toHaveCount(1); // Noticias vive en Con quién lo hacemos
    const tarjetas = page.locator('.noti:not([hidden])');
    const total = await tarjetas.count();
    expect(total).toBeGreaterThanOrEqual(3);
    const boton = page.locator('.filtros button[data-f="iniciativa"]');
    await boton.click();
    await expect.poll(() => tarjetas.count()).toBeLessThan(total);
    await expect(tarjetas.first()).toHaveAttribute('data-tipo', 'iniciativa');
    await page.waitForTimeout(700);
    const [m, bb] = await Promise.all([page.locator('.filtros .marca').boundingBox(), boton.boundingBox()]);
    expect(Math.abs(m!.y - bb!.y)).toBeLessThan(2);
    expect(Math.abs(m!.height - bb!.height)).toBeLessThan(2);
  });

  test('regla pura: hacen falta 3 en español', async () => {
    const { hayNoticias } = await import('../src/lib/noticias');
    const n = (lang: 'es' | 'en') => ({ id: 'x', data: { lang, fecha: new Date() } });
    expect(hayNoticias([n('es'), n('es')])).toBe(false);
    expect(hayNoticias([n('es'), n('es'), n('en')])).toBe(false);
    expect(hayNoticias([n('es'), n('es'), n('es')])).toBe(true);
  });
});
