# Especificación del sitio nuevo del Grupo HL

Versión 3.0 · 2026-12-01 · Aprobada por secciones con Juan David Urbina (1.1: D2, Inicio, Nosotros y F3;
1.2: menú con submenú en Proyectos, prevalencia de Cemento y Minería, explorador con mapa vivo; 2.0:
Plan R, identidad y orden del acta GHL-WEB-001, ver [plan-r.md](plan-r.md); **3.0: Plan V, estructura del
flujograma v8 del 30-nov, ver [plan-v.md](plan-v.md); manda sobre el acta donde la contradiga**).
Complementa a [guia-visual.md](guia-visual.md) (identidad), [../design/tokens.css](../design/tokens.css)
(valores) y [../contenido/](../contenido/) (contenido extraído). Si algo aquí contradice la propuesta
Rev. 0, manda este documento.

## 1. Objetivo y contexto

Reemplazar el WordPress de hlingenieros.com por un sitio estático, rápido y bilingüe de **HL Ingenieros
S.A.** que muestre su experiencia con datos verificables.

- **Público:** amplio e institucional (clientes, candidatos, proveedores, acreedores, comunidad), sin
  descuidar al cliente que evalúa contratistas ni al que precalifica proveedores.
- **Situación:** el proyecto aún no está lanzado oficialmente. Se construye con discreción y en local
  para tener casi todo listo cuando se apruebe. El WordPress queda congelado y no se piden insumos a las
  áreas: se trabaja con lo extraído y lo faltante queda marcado.
- **Lanzamiento:** uno solo, completo, en español e inglés.

**Éxito:**
- Un visitante llega en 2 clics a un proyecto comparable al suyo y a cómo contactar.
- Ninguna URL actual queda rota (301 o 410).
- Se cumple el presupuesto de rendimiento (§6) en móvil.
- El sitio se ve igual de impactante en un celular de 360 px y en una pantalla de 2560 px.

## 2. Decisiones que fijan el diseño

| # | Decisión |
|---|---|
| D1 | **Cambio 20-oct:** el sitio es del **Grupo HL** (mismo logo; HL Ingenieros es el nombre anterior, que aún usan los clientes antiguos). La razón social y las menciones legales siguen como HL Ingenieros S.A. Las empresas del grupo (por definir cuáles) van en Nosotros. |
| D4 | **Sin CMS.** El contenido vive en el repo como colecciones de Astro; no se agregan servicios de terceros ni credenciales. |
| D5 | Hosting actual (Apache + PHP 8.3). Despliegue manual: compilar y subir `dist/`. |
| D2 | **En revisión (V-6, 30-nov).** El H1 del Inicio es el slogan del equipo (opción A): "Integramos proyectos. Construimos confianza. Transformamos industrias." El lema anterior ("Construimos la industria con gente que cumple, desde 1968.") ya no se publica. |
| D6 | Los casos sensibles se publican con `visibilidad: discreta`. |
| — | Stack: Astro + Tailwind (con los tokens) + islas Preact solo donde haga falta. |

D3 y D7 se decidieron el 20-oct (ver Formularios y Hablar con HL). Sigue abierta D8 (equipo; por ahora,
interno). Las empresas del grupo que se muestran son HL Ingenieros, HL Infraestructura y ECOHL (V-4).
**Textos:** se usa la opción A (v7) de cada ficha del flujograma como provisional hasta que el comité
llene la hoja de decisión; `textos: provisional` en `sitio.yaml` bloquea el lanzamiento (V-2).

## 3. Arquitectura de información

**Menú de 6 pestañas** (flujograma v8, opción A): Inicio · Quiénes somos · Qué hacemos · Cómo lo hacemos ·
Con quién lo hacemos · Contáctanos. Encima, una **barra superior** con Únete a nuestro equipo · Proveedores ·
Buzón ético · teléfono · ES/EN. Sin botón de cotizar; "Hablar con HL" sigue flotante. **Las rutas son
estables** (V-1): las etiquetas viven solo en `src/i18n/ui.ts`. Cada página lleva lo que dice su lámina de flujo.

| ES | EN | Contenido (flujograma) |
|---|---|---|
| `/` | `/en/` | Hero con video (slogan, subtítulo, 2 botones), cifras, tipos de proyecto, clientes por industria |
| `/nosotros` | `/en/about` | Quiénes somos: propuesta de valor, línea del tiempo con «Hoy», misión y 6 valores, presencia regional (sin Visión) |
| `/proyectos` | `/en/projects` | Qué hacemos: tipos de proyecto, industrias, procura + 4 disciplinas, explorador (filtros tipo · industria · capacidad · país en la URL) |
| `/proyectos/[slug]` | `/en/projects/[slug]` | Ficha: datos generales con tipo y capacidades, horas hombre, reto · resultado, fotos, cantidades (~22 fichas) |
| `/gestion-integral` | `/en/integrated-management` | Cómo lo hacemos: plano navegable del proceso (etapas × ópticas) con paneles de detalle y certificaciones en el rótulo |
| `/red` | `/en/network` | Con quién lo hacemos: nuestra gente y noticias |
| `/contacto` | `/en/contact` | Contáctanos: encabezado único y 4 pestañas (cotizar · ser proveedor · buzón ético · únete), cada una con el texto de su buzón |
| `/proveedores`, `/buzon-etico`, `/trabaje-con-nosotros` | `/en/suppliers`, `/en/ethics-line`, `/en/careers` | Contáctanos con esa pestaña abierta |
| `/vacantes` | `/en/jobs` | Únete a nuestro equipo: tablero (filtro por área, vacantes desplegables), proceso de selección en 4 pasos |
| `/noticias`, `/noticias/[slug]` | `/en/news/...` | Blog con adjudicaciones, iniciativas y eventos; fuera del menú, enlazado desde Con quién lo hacemos |
| `/acreedores`, `/documentos` | `/en/creditors`, `/en/documents` | Complementaria: una plantilla con dos pestañas |
| `/legal/datos` | `/en/legal/privacy` | Complementaria: tratamiento de datos (Ley 1581) |
| `/legal/terminos` | `/en/legal/terms` | Complementaria: términos y condiciones |

**Sin páginas de servicio ni de sector** (V-3). Las capacidades (Procura · Obra civil · Montaje mecánico y
tubería · Montaje eléctrico · Instrumentación y control) y las industrias (Minería · Cemento · Otros
sectores) son secciones de Qué hacemos que filtran el explorador. `/servicios/*` y las páginas de sector
salen con 301 al explorador filtrado (`?capacidad=`, `?industria=`); `/hse` → `/gestion-integral`.

**Prevalencia:** el tipo de proyecto (construcción nueva · ampliación · repotenciación) es la categoría
grande; dentro de Industria, Minería y Cemento van primero.

**Además:** página 404, `sitemap.xml`, `robots.txt` y `.htaccess` con las 301/410 de
[inventario.csv](../contenido/inventario.csv). Los slugs en inglés van
traducidos; cada página conoce su par para el selector de idioma y `hreflang`.

## 4. Modelo de contenido

Las colecciones de Astro se validan con esquema al compilar.

- **Dos idiomas.** Los datos (cifras, fechas, referencias) se escriben una vez y los textos van en
  bloques `es:` / `en:` dentro del mismo archivo. Así ninguna cifra puede quedar distinta entre idiomas.
  Las noticias y las páginas de texto largo (Nosotros, HSE, legales) llevan un archivo por idioma.

| Colección | Unidad | Campos |
|---|---|---|
| proyectos | proyecto | slug es/en, cliente, dueño final, rol de HL (contratista, subcontratista o consorcio + nombre), país, ciudad, coordenadas, año de inicio y fin, meses, HH, sector (industria), `tipo` (nueva · ampliacion · repotenciacion), `capacidades[]`, cifras destacadas (3-4: valor, unidad, etiqueta), cantidades[], fotos[] (hasta 5, archivo y pie), `visibilidad` (destacado, normal o discreta); textos: título, resumen, descripción, reto, resultado |
| tipos | tipo de proyecto (3) | orden, slug es/en, foto, proyecto de ejemplo; textos: nombre, corto (Inicio), resumen (Qué hacemos) |
| capacidades | capacidad (5: procura + 4 disciplinas) | orden, slug es/en, normas; textos: nombre, resumen. Sin página propia |
| sectores | industria (3: minería, cemento, otros sectores) | orden; textos: nombre, corto, resumen (retos). Sin página propia |
| noticias | noticia × idioma | fecha, tipo (noticia o adjudicado), proyecto relacionado, par en el otro idioma, cuerpo |
| sedes | sede | nombre, ciudad, país, dirección, teléfono, horario, buzón, coordenadas |
| certificaciones | certificado | norma, ente, vence, PDF (aviso al compilar si está vencido) |
| historia | hito | año (de la década si no hay exacto), década, foto (archivo), pie verificable (opcional); textos: título, texto. "Hoy" no se guarda: se arma con el año actual |
| testimonios | persona | nombre, cargo, foto, `autorizado`, años en la casa (opcional, solo si la cita lo dice); textos: cita completa y fragmento (palabras textuales, omisiones con "[…]") |
| sitio | único | año de fundación (la edad se calcula), países con obra (7, con código), cifras del Inicio, clientes (con industria), redes, teléfono, buzones, bandera `textos` (provisional · aprobados) |

**Reglas**
- **Relaciones derivadas.** Un tipo, una capacidad o una industria no tiene su propia lista de proyectos:
  la obtiene de las fichas que lo mencionan. Las fichas discretas nunca aparecen en esas listas, ni en
  la portada, ni en los destacados, ni en los logos de clientes. Sí tienen ficha propia, aparecen al
  final del explorador y se indexan.
- **Validación en dos modos.** En desarrollo, lo faltante (año, rol, fotos) solo genera advertencias y
  un listado de pendientes. El modo lanzamiento exige todos los campos obligatorios. Ese listado será la
  solicitud de insumos cuando se apruebe el proyecto.
- **Material que falta.** Las fotos se reemplazan con ilustraciones de línea estructural (guía §6). Un
  testimonio sin `autorizado` no se publica.

## 5. Plantillas

Cada plantilla lleva solo el contenido de su lámina de flujo (guía §10); movimiento según guía §8.

- **Inicio:** video de fondo (póster provisional) con el slogan, subtítulo y 2 botones; cifras 1.5
  escritas en el HTML; tríptico de tipos de proyecto; clientes agrupados por industria.
- **Quiénes somos:** H1 «Desarrollador regional de proyectos ready-to-build», propuesta de valor; línea
  del tiempo (tira de negativos) con «Hoy · Integrador especializado»; misión y 6 valores; presencia
  regional en el mapa propio, sin direcciones.
- **Qué hacemos:** tipos de proyecto en grande, industrias, procura y 4 disciplinas; el explorador escribe
  la lista completa en el HTML y una isla Preact agrega los filtros (tipo · industria · capacidad · país,
  con el estado en la URL) y el mapa vivo sobre el SVG propio. Sin JavaScript la lista funciona igual.
- **Ficha:** datos generales (cliente, rol de HL, ubicación, años, duración, industria, tipo y
  capacidades enlazados al explorador), horas hombre, reto · resultado, fotos con pie, cantidades de obra.
- **Cómo lo hacemos (3-dic):** la página es un plano del ciclo de un proyecto: etapas A-E (Oportunidad · Planear ·
  Comprar · Construir · Entregar listo para operar) en columnas y ópticas (Comercial · Procura · HSE y calidad · TIC) en
  filas. Cada pieza abre su detalle: política SGI, Reglas de Oro, PIENSA®, indicadores de seguridad, categorías de compra,
  herramientas tecnológicas; certificados ISO en el rótulo. Contenido en el bloque `plano` de `hse.*.md`; el texto nuevo
  lleva `propuesta: true` y está en `/pendientes/`.
- **Con quién lo hacemos (3-dic):** nuestra gente y las 3 últimas noticias.
- **Noticias:** blog filtrable por adjudicaciones, iniciativas y eventos.
- **Contáctanos:** encabezado único (6.1), 4 pestañas y, sobre cada formulario, el texto de su buzón
  (garantías en el ético); confirmación con radicado (6.7).
- **Complementarias:** Únete a nuestro equipo (tablero de vacantes y proceso de selección), plantilla de
  texto (términos, datos), acreedores y documentos públicos (pestañas).
- **Formularios** (cotización, proveedores, buzón ético, únete), con los campos de la lámina 54: cotizar
  (contacto, industria, tipo de proyecto, país, adjunto), proveedor (razón social, NIT, categoría de compra,
  productos, portafolio), ético (tipo de reporte, anónimo) y únete (área, hoja de vida):
  - **dinámicos y animados (20-oct):** isla Preact por pasos (intención → datos → mensaje → autorización),
    campos que cambian según intención y país, validación en vivo y firma de movimiento propia; sin JS
    sigue siendo un formulario HTML que envía (mejora progresiva). Envía a un script PHP en el mismo hosting;
  - el script valida, exige la autorización de la Ley 1581, filtra el spam con un campo oculto, genera
    un radicado y envía al buzón de la función;
  - Power Automate toma los correos con el disparador estándar "Cuando llega un correo nuevo" (no
    premium);
  - el buzón ético va a su propio buzón, fuera de ese flujo;
  - **adjuntos (R-8):** cotización, proveedores y hoja de vida aceptan PDF de hasta 5 MB, validados en el
    PHP (tipo real, tamaño, cantidad) y enviados como adjunto del correo, sin guardarlos en disco.
- **Hablar con HL (D3, 20-oct):** sin asesores en vivo. Un solo agente IA que conversa y, según lo
  aprendido en la conversación, deriva a WhatsApp, a un correo por función o a un teléfono. Agente propio
  (`agente.php` → modelo de IA directo), según [plan-agente.md](plan-agente.md) Rev. 2.
- **Vacantes (20-oct):** `/vacantes` muestra las vacantes abiertas, leídas al abrir la página de
  `/api/vacantes.json`, que publica Power Automate desde una lista de SharePoint de Talento Humano
  (contrato en [plan-f4.md](plan-f4.md); `funciones` es opcional). "Postularme" lleva la vacante al
  formulario F-04 de Contáctanos.
- **Buzones (D7, 20-oct):** direcciones por función en un solo archivo de configuración, marcadas como
  pendientes en `/pendientes/` hasta confirmarlas.

## 6. Rendimiento, movimiento y pantallas

Las reglas detalladas están en la guía visual §5 y §9. Lo esencial:

| Métrica (móvil, 4G) | Meta |
|---|---|
| Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO) | ≥ 95 |
| LCP / CLS / INP | < 2,0 s / < 0,05 / < 200 ms |
| JavaScript por página | ≤ 30 KB gz (explorador ≤ 100 KB) |

- **Identidad (guía v3.0, la misma de la v2.0):** azul `#003399` + naranja `#FF6633`; las secciones se distinguen por su
  firma de movimiento, no por color. Video del Home ≤ 6 MB con póster como LCP, sin precarga.
- **Recursos:** Poppins, Open Sans e IBM Plex Mono reducidas y alojadas en el servidor. Imágenes
  AVIF/WebP responsivas con dimensiones fijas. Mapa en SVG propio, sin terceros. Compresión y caché en
  `.htaccess` (un año para recursos con hash; HTML sin caché).
- **Navegación cómoda:** precarga al pasar el cursor o al ver el enlace, Speculation Rules y transición
  de vista de ~0,5 s con la barra y el botón de contacto fijos. Desplazamiento nativo.
- **Movimiento:** solo `transform`, `opacity` y `clip-path`. Nada hace esperar. CSS primero; Motion solo
  en el explorador; GSAP solo si una secuencia lo exige. Se respeta reduced-motion.
- **Pantallas:** se diseña cada formato. Matriz de prueba: 360, 390, 768, 1024, 1366, 1920 y 2560 px, y
  móvil en horizontal.

## 7. Fases de construcción

Todo se prueba en local (`npm run dev` y vista previa de la compilación). Cada fase cierra con su
commit, Lighthouse y capturas en la matriz de pantallas (Playwright).

| Fase | Alcance | Resultado |
|---|---|---|
| F0 · Base | Proyecto Astro con los tokens; barra superior, menú móvil, pie, transiciones y precarga; rutas ES/EN emparejadas; fuente; componentes base (guía §7); 404 | Esqueleto navegable con la identidad |
| F1 · Contenido | Colecciones y esquemas; migración de `contenido/` (22 fichas, 7 servicios, 6 sectores, sedes, hitos, testimonios, certificaciones); descarga y optimización de fotos; listado de pendientes | Todos los datos dentro del sitio |
| F2 · Proyectos | Ficha, explorador, mapa SVG, páginas de servicio y sector con relaciones | El corazón del sitio |
| F3 · Institucional | Por subpartes, cada una con su commit: **F3.0** fuente y LCP · **F3.1** Inicio (primero lo aprobado; el resto tras aprobar sus maquetas) · **F3.2** Nosotros · **F3.3** HSE y calidad, Noticias (oculta si falta contenido), Acreedores y legales | Sitio completo en español |
| F4 · Contacto | 4 formularios + PHP + radicado; Hablar con HL | Contacto de punta a punta (probado con `php -S` de un PHP portátil; hoy no hay PHP instalado) |
| F5 · Inglés | Traducción con el glosario, pares de páginas y `hreflang` | Sitio bilingüe |
| Plan R · Rediseño comercial | R0-R6 de [plan-r.md](plan-r.md): identidad, armazón, Home y Quiénes somos, Proyectos y Servicios, Gestión integral y demás, cierre | Sitio con la identidad y el orden del acta |
| Plan V · Nueva estructura | V0-V8 de [plan-v.md](plan-v.md): base y rutas, datos (tipos, capacidades), Qué hacemos, Inicio, Quiénes somos, Cómo lo hacemos, Con quién lo hacemos, Contáctanos, cierre | Sitio con la estructura del flujograma v8 |
| F6 · Lanzamiento | En espera de la aprobación oficial: acceso al hosting, `.htaccess` 301/410, sitemap, GA4 y Search Console, control de calidad final, respaldo de WordPress, cambio y seguimiento por 2 semanas. Recompilar y publicar después de cada 1 de enero (el año del pie se fija al compilar) | Producción |

**En paralelo:** redacción en español durante F1-F3 a partir de lo extraído; el inglés se traduce sobre
textos ya cerrados. Las decisiones abiertas tienen fecha límite: D3 y D7 antes de F4.

**F3.0 · Fuente y LCP.** El LCP del explorador (2,3 s) y de la ficha (2,0 s) pasa de la meta porque el
texto se repinta al llegar Archivo (88 KB, `swap`). Se resuelve en dos frentes: reducir el archivo a los
rangos de peso y ancho que usan los tokens, y una fuente de respaldo con métricas ajustadas
(`size-adjust`, `ascent-override`…) para que el cambio no mueva el texto. Se mide antes y después.

## 8. Fuera de alcance

- Arreglos en el WordPress actual (queda congelado).
- Un CMS o un panel de edición. Si más adelante otras personas deben editar, se evalúa Decap sobre los
  mismos archivos.
- Sitio de pruebas publicado.
- Portal interno (ERP, BI, correo, campus).
