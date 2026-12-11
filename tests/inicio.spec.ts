import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { cifrasInicio, frases } from '../src/lib/inicio';
import { auditar } from '../src/lib/contenido';

// ── Datos del Inicio (flujograma v8, plan V3) ──

test.describe('cifras del Inicio (ficha 1.5)', () => {
  const xs = [
    { clave: 'cemento' as const, valor: 7, etiqueta: { es: 'Proyectos en cemento', en: 'Cement projects' }, texto: { es: 'T', en: 'T' } },
    { clave: 'horas' as const, valor: 14859207, destacada: true, etiqueta: { es: 'Horas hombre ejecutadas', en: 'Man-hours worked' }, texto: { es: 'T', en: 'T' } },
  ];

  test('en el orden del sitio, con el número y la etiqueta del idioma', () => {
    const es = cifrasInicio(xs, 'es');
    const en = cifrasInicio(xs, 'en');
    expect(es.map((c) => c.clave)).toEqual(['cemento', 'horas']);
    expect([es[1].texto, en[1].texto]).toEqual(['14.859.207', '14,859,207']);
    expect([es[0].unidad, en[0].unidad]).toEqual(['Proyectos en cemento', 'Cement projects']);
    expect(es.map((c) => c.destacada)).toEqual([false, true]);
  });
});

test('el título del Inicio se parte en sus frases, una por línea', () => {
  expect(frases('Integramos proyectos. Construimos confianza. Transformamos industrias.'))
    .toEqual(['Integramos proyectos.', 'Construimos confianza.', 'Transformamos industrias.']);
  expect(frases('Sin punto final')).toEqual(['Sin punto final']);
});

test('un país de la lista del sitio sin nombre detiene la compilación', () => {
  const sitio = [{ id: 'hl', data: { paises: ['CO', 'XX'], asociadas: [{}], clientes: [] } }];
  expect(() => auditar({ sitio } as never, { modo: 'desarrollo' })).toThrow(/"XX"/);
});

test('sin video del Home queda un pendiente que bloquea el lanzamiento', () => {
  const sitio = [{ id: 'hl', data: { paises: ['CO'], asociadas: [{}], clientes: [] } }];
  expect(auditar({ sitio } as never, { modo: 'desarrollo' }).some((x) => x.campo === 'video' && x.bloquea)).toBe(true);
});

// ── Hero: lema sobre el póster o el video, con pausa ──

const TITULO = 'Integramos proyectos. Construimos confianza. Transformamos industrias.';
const SUB = 'Desde 1968 integramos procura y construcción en proyectos de misión crítica para minería y cemento: arranques limpios que impulsan la región.';
const texto = (s: string | null) => (s ?? '').replace(/\s+/g, ' ').trim();
const salirDelHero = (page: import('@playwright/test').Page) =>
  page.evaluate(() => { const h = document.querySelector('.hero')!; window.scrollTo(0, h.getBoundingClientRect().height + 200); });

test.describe('hero del Home', () => {
  test('un solo h1 con el slogan (1.1) en tres frases, y el subtítulo (1.2) como descripción', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    expect(texto(await page.locator('h1').textContent())).toBe(TITULO);
    await expect(page.locator('h1 .l')).toHaveCount(3);
    await expect(page.locator('.hero .sub')).toHaveText(SUB);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', SUB);
    await expect(page).toHaveTitle('HL Ingenieros');
  });

  test('en inglés, el slogan en inglés', async ({ page }) => {
    await page.goto('/en/');
    expect(texto(await page.locator('h1').textContent())).toBe('We integrate projects. We build trust. We transform industries.');
    await expect(page.locator('.hero a.principal')).toHaveAttribute('href', '/en/projects/');
  });

  test('dos botones (1.3): Qué hacemos y Cotizar; sin gráficas encima', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero a')).toHaveCount(2);
    await expect(page.locator('.hero a.principal')).toHaveAttribute('href', '/proyectos/');
    await expect(page.locator('.hero a.linea')).toHaveAttribute('href', '/contacto/');
    await expect(page.locator('.hero canvas')).toHaveCount(0);
    await expect(page.locator('.hero img.hero-poster')).toHaveAttribute('fetchpriority', 'high');
  });

  test('la pausa detiene el acercamiento del póster y cambia su nombre', async ({ page }) => {
    await page.goto('/');
    const boton = page.locator('.hero-pausa');
    await expect(boton).toHaveAttribute('aria-label', 'Pausar el video de fondo');
    await boton.click();
    await expect(boton).toHaveAttribute('aria-pressed', 'true');
    await expect(boton).toHaveAttribute('aria-label', 'Reproducir el video de fondo');
    await expect(page.locator('.hero img.hero-poster')).toHaveCSS('animation-play-state', 'paused');
  });

  test('con movimiento reducido arranca en pausa', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.hero-pausa')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.hero img.hero-poster')).toHaveCSS('animation-name', 'none');
  });

  test('a 360 px no hay scroll horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
});

test.describe('barra inmersa', () => {
  // Ventana baja: el hero mide al menos 560 px, así siempre hay hacia dónde bajar.
  test.use({ viewport: { width: 1366, height: 300 } });

  test('está inmersa en el hero y pasa a la barra normal al bajar', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header.barra')).toHaveClass(/inmersa/);
    await salirDelHero(page);
    await expect(page.locator('header.barra')).not.toHaveClass(/inmersa/);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator('header.barra')).toHaveClass(/inmersa/);
  });

  test('Hablar con HL sigue flotante en el hero y al bajar (R2)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#hablar')).toBeVisible();
    await salirDelHero(page);
    await expect(page.locator('#hablar')).toBeVisible();
  });

  test('las demás páginas nunca la tienen', async ({ page }) => {
    await page.goto('/nosotros/');
    await expect(page.locator('header.barra')).not.toHaveClass(/inmersa/);
  });

  test('ir y volver con el router la restablece con un solo observador', async ({ page }) => {
    await page.goto('/');
    await page.locator('#nav-principal a[href="/nosotros/"]').click();
    await expect(page).toHaveURL(/\/nosotros\/$/);
    await expect(page.locator('header.barra')).not.toHaveClass(/inmersa/);
    await page.locator('header.barra a.logo').click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('header.barra')).toHaveClass(/inmersa/);
    expect(await page.evaluate(() => (window as any).__barraObs)).toBe(1);
  });
});

// ── Cifras y clientes ──

test.describe('cifras del Inicio', () => {
  test.describe('sin JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('las 4 cifras (cemento, minería, otros, horas) están escritas en su valor final', async ({ page }) => {
      await page.goto('/');
      const claves = await page.locator('.ci-cifra').evaluateAll((xs) => xs.map((x) => x.getAttribute('data-clave')));
      expect(claves).toEqual(['cemento', 'mineria', 'otros', 'horas']);
      const valores = await page.locator('.ci-valor').allTextContents();
      expect(valores.map(texto)).toEqual(['7', '4', '11', '14.859.207']);
      await expect(page.locator('.ci-cifra.clave')).toHaveAttribute('data-clave', 'horas');
    });
  });

  test('al entrar en pantalla, la cota se mide y el contador termina en el valor final', async ({ page }) => {
    await page.goto('/');
    await page.locator('.ci').scrollIntoViewIfNeeded();
    await expect(page.locator('.ci-cifra').first()).toHaveClass(/visible/);
    await expect(page.locator('.ci-cifra').nth(3).locator('[data-n]')).toHaveText('14.859.207');
  });

  test('en inglés, con su formato', async ({ page }) => {
    await page.goto('/en/');
    await page.locator('.ci').scrollIntoViewIfNeeded();
    await expect(page.locator('.ci-cifra').nth(3).locator('[data-n]')).toHaveText('14,859,207');
  });
});

test.describe('tipos de proyecto en el Inicio (1A)', () => {
  test('tres paneles que llevan a Qué hacemos filtrado, con su número de proyectos', async ({ page }) => {
    await page.goto('/');
    const paneles = page.locator('.tipos-inicio a.panel');
    await expect(paneles).toHaveCount(3);
    await expect(paneles.nth(0)).toHaveAttribute('href', '/proyectos/?tipo=construcciones-nuevas#explorador');
    await expect(paneles.locator('.n')).toHaveText(['13 proyectos', '6 proyectos', '3 proyectos']);
    await expect(paneles.nth(2).locator('.prov')).toHaveCount(1);
  });

  test('a 1366 px el panel señalado se abre y los demás se cierran', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('/');
    const paneles = page.locator('.tipos-inicio a.panel');
    await paneles.nth(2).scrollIntoViewIfNeeded();
    await paneles.nth(2).hover();
    await expect.poll(async () => (await paneles.nth(2).boundingBox())!.width / (await paneles.nth(0).boundingBox())!.width).toBeGreaterThan(1.5);
  });
});

test.describe('el Inicio lleva lo del flujograma', () => {
  test('hero, cifras, tipos de proyecto y clientes (lámina 13); nada más', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('main > section').evaluateAll((xs) => xs.map((x) => x.className.split(' ')[0])))
      .toEqual(['hero', 'ci', 'tipos-inicio', 'clientes']);
  });

  test('clientes agrupados por industria: cemento, minería y otros sectores', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.clientes .cinta ul:not([aria-hidden]) .grupo')).toHaveText(['Cemento', 'Minería', 'Otros sectores']);
    await expect(page.locator('.clientes a.enlace')).toHaveCount(0); // Con quién ya no muestra clientes (3-dic)
  });

  test('clientes: cada logo con su nombre y una sola copia accesible', async ({ page }) => {
    await page.goto('/');
    const leibles = page.locator('.clientes .cinta ul:not([aria-hidden]) img');
    const n = await leibles.count();
    expect(n).toBeGreaterThan(10);
    const alts = await leibles.evaluateAll((xs) => xs.map((x) => x.getAttribute('alt')));
    expect(alts.every(Boolean)).toBe(true);
    await expect(page.locator('.clientes ul[aria-hidden] img[alt=""]')).toHaveCount(n);
  });

  test('con movimiento reducido las cintas de clientes no corren', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.clientes .cinta').first()).toHaveCSS('animation-name', 'none');
  });
});

test.describe('accesibilidad del Home', () => {
  for (const [ruta, tema] of [['/', 'light'], ['/en/', 'light'], ['/', 'dark']] as const) {
    test(`${ruta} sin violaciones (${tema})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      await page.goto(ruta);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
});
