# Guía visual · Grupo HL

Versión 3.5 · 2026-12-14 (hero del Inicio en banda baja: lema a la izquierda, subtítulo y botones a la derecha; la identidad es la de la v2.0)

Cómo se ve y cómo se mueve el sitio del Grupo HL. Es la referencia obligatoria durante el desarrollo:
si un componente nuevo no encaja en estas reglas, primero se ajusta la guía y luego el código.

- **Origen:** identidad del acta GHL-WEB-001 (10-nov-2026), su anexo "Parámetros de diseño" y la maqueta
  aprobada [design/maquetas/rediseno.html](../design/maquetas/rediseno.html) (12-nov; [plan-r.md](plan-r.md)).
  **v3.0 (1-dic):** estructura y contenido del flujograma v8 (30-nov, [plan-v.md](plan-v.md)) y su maqueta
  [design/maquetas/plan-v.html](../design/maquetas/plan-v.html); colores, tipos, formas y movimiento no cambian.
  La v1.5 (Archivo, acentos por sección, radio 0) queda en el historial de git.
- **Valores:** [design/tokens.css](../design/tokens.css) es la única fuente de verdad. Esta guía nombra
  tokens y no repite valores salvo como referencia.
- **Contraste:** `python design/contraste.py` cada vez que cambia un color; debe terminar en OK.

---

## 1. Concepto: plano técnico en azul corporativo

El sitio se ve como la documentación de una obra bien hecha, en el azul del manual de marca. Del oficio
de HL salen la cota, el eje con burbuja, el rótulo y el trazo; se usan para **presentar datos**, nunca
como adorno.

**Principios**

1. **Cada página lleva exactamente lo que define su lámina de flujo** (flujograma v8, §10). Nada de
   bloques, datos ni gráficas que no estén ahí.
2. **La evidencia manda.** Cifras de obra, años, toneladas y horas hombre antes que adjetivos.
3. **Un azul que hace casi todo; un naranja puntual.** La escala azul resuelve fondos, texto, acción y
   bandas oscuras; el naranja marca un dato, una cota o un punto activo (≤ 5 % de la pantalla).
4. **Dinamismo en el movimiento, no en el contenido.** Las secciones se distinguen por su firma de
   movimiento (§8), no por color.
5. **Claro para leer, oscuro para impactar.** Azul noche solo en el hero, el pie y las bandas clave; el
   resto, en claro.

**No hacer**

- Gráficas de plano, retículas o dibujos encima del video del Home: ahí va solo el título.
- Texto naranja sobre blanco (2,9:1): sobre claro, el naranja es relleno con texto tinta, o marca.
- Un segundo azul "para variar", degradados decorativos o sombras de color.
- Contadores que arrancan en 0 en el HTML; preloader; texto dentro de imágenes.
- Fotos de banco de imágenes.

---

## 2. Marca

### 2.1 Arquitectura de marca (D1)

El sitio es del **Grupo HL**. Nombre visible en cabecera, títulos, asistente y remitente: **grupo HL**.
"Antes HL Ingenieros" va con discreción en Quiénes somos y en las descripciones para buscadores. Razón
social y menciones legales: **HL Ingenieros S.A.**; la autorización Ley 1581 nombra al Grupo HL con sus
sociedades (por validar con Jurídica). La arquitectura definitiva sigue pendiente en el acta (Gerencia).

### 2.2 Logotipo

**Monograma HL** (`src/assets/marca/`), ahora en **`--azul-600`** con letras blancas. Junto a él, el
nombre "grupo **HL**" en Poppins (500 "grupo", 700 "HL", `--fs-marca-nombre`). Versiones:

| Fondo | Monograma | Nombre |
|---|---|---|
| Claro | Círculo azul 600, letras blancas | Tinta |
| Azul noche (cabecera sobre video, bandas) | Círculo azul 600 con aro blanco de 2 px | Blanco |
| Pie (azul 950) | Círculo blanco, letras azul 950 | Blanco |

Siempre en SVG; espacio libre igual a la altura del monograma; mínimo 24 px. El logotipo completo
("ingenieros s.a.") sigue pendiente en vector.

### 2.3 Lema (D2)

**"Construimos la industria con gente que cumple, desde 1968."** EN: **"Building industry with people
who deliver, since 1968."** En el Home es el H1 sobre el video, en dos niveles: "Construimos / la
industria" (Poppins 700, `--fs-lema`) y "con gente que cumple, desde 1968." (Poppins 500,
`--fs-lema-datos`; "desde 1968." en blanco con subrayado naranja). En textos corridos va en una línea.

### 2.4 Voz y tono

- **Concreta:** cifra antes que adjetivo ("1.100 m de banda costa afuera en 7 meses").
- **Técnica sin jerga vacía:** normas, equipos y alcances reales.
- **Fechada:** todo caso lleva año; los años de la empresa se calculan desde 1968.
- **Sin superlativos** ni metas internas. Tratamiento de **usted** en ES; inglés de EE. UU. profesional.

| Español | English |
|---|---|
| Montaje mecánico y tubería | Mechanical & piping installation |
| Obras civiles industriales | Industrial civil works |
| Montaje eléctrico e instrumentación | Electrical & instrumentation installation |
| Gestión integral | Integrated management |
| Seguridad (HSE) | Safety |
| Trayectoria / Proyectos | Track record / Projects |
| Formaleta deslizante | Slipform construction |

---

## 3. Color

### 3.1 Paleta

| Token | Valor | Uso |
|---|---|---|
| `--azul-600` ★ | `#003399` | Corporativo: enlaces, botón principal, cifras, menú activo |
| `--azul-900` | `#071A40` | Noche: hero, cabecera fija, bandas oscuras |
| `--azul-950` | `#040F26` | Pie; fondo del modo oscuro |
| `--azul-50` | `#EEF2FB` | Niebla: secciones alternas, chips |
| `--azul-100`…`800` | escala | Estados, bordes y apoyos; no se inventan azules fuera de la escala |
| `--hl-naranja` | `#FF6633` | Acento puntual: cota, punto activo, una cifra clave. Relleno o sobre azul oscuro |
| `--hl-trazo` | `#8FB0F0` | Líneas y antetítulos sobre azul noche |
| `--hl-cian` | `#3399CC` | Ilustración técnica y gráficos (no texto) |
| `--hl-tinta` | `#14181C` | Texto principal; texto sobre relleno naranja en los dos temas |
| `--muted` | `#56606A` | Texto secundario |

### 3.2 Roles

Los componentes usan roles, no primitivos: `--bg` (blanco), `--paper` (niebla), `--ink`, `--muted`,
`--line`, `--accent` (azul 600), `--accent-ink`, `--accent-soft`, `--signal` (naranja para marcas sobre
claro, `#E2541F`), `--signal-ink` (naranja como texto sobre claro, `#B23C0E`), `--signal-soft`,
`--bad`, `--good`. Sobre azul noche se usan los primitivos (`--azul-50`, `--noche-tenue`,
`--hl-trazo`, `--hl-naranja`), iguales en los dos temas.

### 3.3 Modo oscuro

Se mantiene (R-4). Fondo `--azul-950`, superficies `--azul-900`, texto `#E9EEF8`, acento `--hl-trazo`
con texto azul 950 encima, naranja puro para marcas y texto. Sigue la preferencia del sistema y el
botón de tema.

### 3.4 Contraste verificado

`contraste.py` comprueba 28 pares en los dos temas (texto ≥ 4,5:1; marcas y foco ≥ 3:1). Mínimos
relevantes: azul 600 sobre blanco 10,9:1; naranja sobre azul noche 5,9:1; tinta sobre naranja 6,1:1;
naranja de marca sobre blanco 3,8:1 (solo marcas).

### 3.5 Acentos de sección: retirados

Las variables `--sec*` y `[data-seccion]` se eliminaron en R1 (12-nov). Lo que antes
distinguía el color, ahora lo distingue el movimiento (§8).

---

## 4. Tipografía

| Voz | Familia | Uso |
|---|---|---|
| Títulos (`--f-titulo`) | **Poppins** 500 · 600 · 700 | H1, H2, H3, menú, botones, cifras |
| Texto (`--f`) | **Open Sans** 400 · 600 | Párrafos, fichas, formularios |
| Datos (`--f-mono`) | **IBM Plex Mono** 500, MAYÚSCULAS, +12 % | Solo datos: códigos (P-03, L-02), fechas, cifras, cotas, rótulos de tabla. Etiquetas de campo y metadatos van en `.voz-etiqueta` (Open Sans 600 · `--fs-sm`) |

| Estilo | Fuente · peso · tamaño / interlínea |
|---|---|
| Lema (Home) | Poppins 600 · `--fs-lema` (52 px máx.; 80 desde 1600) / 1,1 · −2 %; la última frase en naranja |
| H1 de página | Poppins 700 · `--fs-h1` (48 px máx.; 72 desde 1600) / 1,1. Encima, el rótulo de plano de la página (L-01 Quiénes somos · L-02 Qué hacemos · L-03 Cómo lo hacemos · L-04 Con quién · L-05 Noticias; F-0x formularios; P-0x páginas del pie); la entradilla, a la derecha y alineada arriba con el H1 |
| H2 de sección | Poppins 700 · `--fs-h2` (34 px máx.; 48 desde 1600) / 1,2 · −2 % (con barra naranja de 48 × 4 px encima) |
| H3 de tarjeta | Poppins 600 · `--fs-h3` / 1,3 |
| Cifra | Poppins 700 · `--fs-stat` (48 px máx.) / 1 · tabular |
| Texto | Open Sans 400 · `--fs-body` / 1,6 |
| Texto pequeño | Open Sans 400 · `--fs-sm` / 1,5 |
| Dato / código | Plex Mono 500 · `--fs-data` · `--ls-data` · MAYÚS |

Alojadas en el servidor y reducidas a los glifos de ES/EN (Plex Mono solo mayúsculas, cifras y signos),
`font-display: swap`, respaldos del sistema con métricas ajustadas (`design/fuente.py`). Si el
presupuesto de rendimiento no da, Plex Mono sale primero y los datos pasan a Open Sans 600 en mayúsculas.

---

## 5. Retícula, espaciado y formas

- **Retícula:** 12 columnas, contenedor `--wrap` (1200 px; 1360 y 1600 en pantallas grandes),
  márgenes `--gutter` (32 px; 20 en móvil), medianil 24 px.
- **Espaciado:** módulo 8 px (`--s1`…`--s7`). Secciones con 80–96 px arriba y abajo en escritorio, 56 en
  móvil.
- **Bandas oscuras:** azul 900 con retícula de plano cada 48 px (`--grid-cell`), nunca sobre el video.
- **Radios:** `--radius` 4 px (botones, campos), `--r-card` 6 px (tarjetas, logos, paneles),
  `--r-chip` 22 px (chips y filtros).
- **Bordes:** 1 px `--line`. Trazos técnicos de 1,2–1,6 px.
- **Sombras:** solo neutras y con propósito: `--sombra-card` cuando la tarjeta se eleva al pasar el
  cursor y `--sombra-panel` en el panel que sube. Sin sombras de color.
- **Íconos:** trazo de 1,8 px (`--stroke-icono`), sin relleno, 24 px, esquinas redondeadas, `currentColor`.

---

## 6. Elementos gráficos

Se usan **dentro de las secciones de contenido** para presentar datos, en SVG en línea con tokens.
Nunca sobre el video del Home.

| Elemento | Uso |
|---|---|
| **Cota** | Línea `--accent` (sobre claro) o `--hl-naranja` (sobre noche) con topes; se mide al entrar. Encima de cada cifra, en cantidades de obra y en la línea del tiempo |
| **Eje con burbuja** | Hitos de la línea del tiempo; puntos del mapa de presencia |
| **Código** | Plex Mono en `--accent` (P-01, L-02): numera fichas y antetítulos |
| **Rótulo** | Tabla de datos generales de la ficha 3.1 (etiqueta en datos, valor en texto) |

---

## 7. Componentes

- **Barra superior (v3.0):** franja azul noche sobre la cabecera con Únete a nuestro equipo · Proveedores ·
  Buzón ético · teléfono · ES/EN; se va al bajar. En móvil vive dentro del panel del menú.
- **Cabecera:** logo y menú de 6 pestañas (Inicio · Quiénes somos · Qué hacemos · Cómo lo hacemos · Con
  quién lo hacemos · Contáctanos); las etiquetas viven en `ui.ts` y las rutas no cambian con ellas. Sobre
  el video del Home es transparente; al bajar, o en las demás páginas, es azul 900. La pestaña activa y el
  hover se marcan con una línea naranja de 2 px que se mide de izquierda a derecha. Sin botón de cotizar.
  Menú completo desde 1200 px; por debajo, logo + botón "Menú" (`popover` con barrido).
- **Botones:** primario `--accent` con texto `--accent-ink`; sobre azul noche, relleno naranja con
  `--hl-tinta` o borde blanco. En el hero del Inicio (11-dic, maqueta `hero-estructura`), principal lleno de `--azul-600`
  (`--azul-500` al pasar) y secundario como texto blanco con flecha, sin subrayado; el hero no lleva naranja. Poppins 600, radio 4 px, flecha que avanza 5 px al pasar el cursor.
- **Chips y filtros:** radio 22 px, fondo `--paper`; activo en `--accent` con `--accent-ink`.
- **Tarjeta de proyecto:** foto 3:2 a color con código en una placa azul noche, título, cliente y la
  cifra destacada; sube 4 px y gana `--sombra-card` al pasar el cursor; la foto se acerca un 5 %.
- **Cifra:** cota encima, número en `--accent` (Poppins 700, tabular), unidad en Poppins 600, línea en
  `--muted`. Si la cifra es una reducción, el signo va en naranja.
- **Campo de formulario:** etiqueta siempre visible; foco con anillo azul de 2 px (`--focus-ring`).
- **Pie (todas las páginas):** azul 950. Oficina principal y teléfono; Navegación (las 6 pestañas); "Con
  HL" (Únete · Proveedores · Buzón ético · Información para acreedores · Documentos públicos · Tratamiento
  de datos · Términos); sellos ISO y redes. Nada más.
- **Pasos numerados (v3.0):** burbujas de eje de 32 px con su número, unidas por un eje que se traza al
  entrar en pantalla (proceso de selección, ruta crítica). El número solo va cuando el orden importa.
- **"Hablar con HL":** se mantiene como botón flotante que abre el agente.

---

## 8. Movimiento

Nunca bloquea el contenido, nunca hay preloader, y todo existe en el HTML aunque el JavaScript falle.
Solo se anima `transform`, `opacity` y `clip-path`; cada animación se dispara una vez al entrar en
pantalla; `prefers-reduced-motion` pone las duraciones en 0 y muestra el estado final.

| Gesto | Qué hace | Curva | Duración |
|---|---|---|---|
| **Izaje de texto** | Cada línea sube desde una máscara | `--ease-izaje` | .9 s, +.12 s por línea |
| **Izaje de panel** | El panel se descubre de abajo hacia arriba (ficha, agente) | `--ease-izaje` | `--t-izaje` |
| **Cota** | La línea se mide de izquierda a derecha | `--ease-plano` | `--t-cota` |
| **Contador** | De 0 al valor al entrar (el valor final ya está en el HTML) | ease-out cúbica | `--t-contador` |
| **Trazo** | Un dibujo de línea se dibuja solo (solo en contenido, nunca en el hero) | `--ease-plano` | `--t-trazo` |
| **Cinta continua** | Desplazamiento lineal; se pausa al pasar el cursor y se detiene con movimiento reducido | lineal | 46–52 s |
| **Pulso de mapa** | Anillo que late en el punto activo | `--ease-izaje` | 2,4 s, en bucle mientras está a la vista |
| **Barrido entre páginas** | La página entrante se descubre de derecha a izquierda (View Transitions) | `--ease-barrido` | `--t-vista` |
| **Escalonado** | Listas y grillas entran en cascada | `--ease-izaje` | `--t-escalon` por elemento, máx. 6 |

**Firma por página** (sobre el contenido del flujograma, sin agregar contenido):

| Página | Firma |
|---|---|
| Inicio | Video de fondo en bucle con botón de pausa (póster en móvil y con movimiento reducido); el slogan se iza; las cifras se miden y cuentan; el tríptico de tipos de proyecto se dibuja (trazo) |
| Quiénes somos | Línea del tiempo como tira de negativos: el año corre con dígitos rodantes y el hito se revela; recorrido automático con pausa. Mapa de presencia con pulso en el país activo |
| Qué hacemos | Los tipos de proyecto se dibujan; en el mapa, los puntos caen como estacas de topografía; al filtrar, las tarjetas se reacomodan (FLIP); la ficha sube como panel y las cantidades se miden con su cota |
| Cómo lo hacemos | Plano navegable: la ruta del proyecto se mide de A a E, las burbujas de etapa aparecen en secuencia y las piezas suben en cascada; elegir una óptica atenúa las demás filas y vuelve a medir su carril en naranja; cada pieza sube como panel (izaje) |
| Con quién lo hacemos | Las noticias entran en cascada |
| Contáctanos | Formularios por hojas animados; el radicado cae como tablero de aeropuerto |
| Únete a nuestro equipo | Tablero de vacantes con conteo, filtros que reacomodan y órdenes que se despliegan; el eje del proceso de selección se traza |

Bucles permitidos: el video del Home, las cintas de logos, el pulso del mapa, la estructura 3D de la
política y el punto de "Hablar con HL". Todo bucle se detiene fuera de pantalla y con la
pestaña oculta.

---

## 9. Video, fotografía e iconos

- **Video del Home:** 20–30 s en bucle, sin sonido, 1920 × 1080, MP4 H.264 + WebM, máx. 6 MB, con
  póster AVIF (que es el LCP). Capa `--velo-hero` (azul casi negro, oscura solo detrás del texto y transparente a la derecha, más una franja arriba para el menú) para
  que el texto se lea. Botón visible de pausa. En móvil y con movimiento reducido se muestra el póster.
  Se carga después del evento `load`. Mientras no haya video, el póster con un acercamiento lento.
- **Fotografía de obra:** real y reciente (2020 en adelante), personas con EPP, escala de los equipos.
  AVIF/WebP responsivas, hasta 2400 px de ancho cuando haya originales (hoy son de 1200 px y se muestran
  a su tamaño). Pie con proyecto y año; `alt` descriptivo.
- **Tratamiento:** sobre fondos oscuros, foto en duotono azul 900 → blanco (clase `.duotono` en la `.lamina`); en fichas y tarjetas, a color
  natural.
- **Logos de clientes:** en placa blanca con borde, en gris; a color al pasar el cursor; `alt` con el
  nombre del cliente.
- **Sellos ISO:** imagen oficial del ente certificador con su texto equivalente en HTML.

---

## 10. Contenido por página (flujograma v8, exacto)

| Página | Contenido |
|---|---|
| Inicio | Hero con video (slogan, subtítulo, 2 botones) · cifras · tipos de proyecto · para quién lo hacemos (clientes por industria) |
| Quiénes somos | Propuesta de valor · línea del tiempo (con «Hoy») · misión y 6 valores · presencia regional |
| Qué hacemos | Encabezado · tipos de proyecto (prevalencia) · industrias (Minería y Cemento primero) · procura + 4 disciplinas · explorador (mapa y filtros) · ficha |
| Cómo lo hacemos | Un plano: etapas A-E (columnas) × ópticas Comercial · Procura · HSE y calidad · TIC (filas); cada pieza abre su panel (política, Reglas de Oro, PIENSA®, indicadores, herramientas, compras); certificaciones en el rótulo |
| Con quién lo hacemos | Nuestra gente · noticias |
| Contáctanos | Encabezado · 4 pestañas (cotizar · ser proveedor · buzón ético · únete) · confirmación con radicado · Agente HL |
| Pie (todas) | Oficina principal, Navegación, Con HL, sellos ISO y redes |
| Complementarias | Únete a nuestro equipo (vacantes y proceso de selección), términos, tratamiento de datos, acreedores y documentos públicos; Noticias como blog |

Las complementarias usan la plantilla de texto: H1, índice cuando el texto es largo y contenido.

---

## 11. Accesibilidad (mínimos no negociables)

- WCAG 2.2 AA; ningún color nuevo sin pasar `contraste.py`.
- Zoom permitido; foco visible (`--focus-ring`); un H1 por página.
- `alt` en imágenes con contenido; nada solo en imágenes ni solo en color.
- Botones y enlaces con nombre accesible; áreas táctiles ≥ 44 × 44 px.
- Navegable con teclado: menú, filtros, ficha (Escape cierra y devuelve el foco), chat y formularios.
- Todo lo que se mueve más de 5 s tiene pausa (video, cintas) o se detiene con movimiento reducido.
- `lang` y `hreflang` correctos entre ES y EN.

## 12. Rendimiento

Presupuesto vigente (CLAUDE.md): Lighthouse ≥ 95 en móvil, LCP < 2,0 s, CLS < 0,05, INP < 200 ms, JS ≤ 30
KB gz por página (explorador ≤ 100 KB). Tres familias reducidas y un video: el LCP del Home lo pone el
póster (en celulares vertical, un recorte de 400 × 800 del tercio visible), el video no se precarga y las fuentes no
bloquean el pintado. Fuera del Home se precargan Poppins 700 y Open Sans (H1 y entradilla: el LCP de texto esperaba al
cambio de fuente); el Home no, porque le quitaban ancho de banda al póster (2-dic).

## 13. Pendientes que completan esta guía

| Pendiente | Depende de |
|---|---|
| Video de obra para el Home | Comunicaciones / Operaciones |
| Fotos de obra recientes en alta resolución | Comunicaciones / Operaciones |
| Logotipo completo en vector y manual vigente | Comunicaciones |
| Sellos ISO oficiales y certificados en PDF | HSEQ |
| Arquitectura de marca y lema definitivos | Gerencia (acta, pendientes) |

## Registro de cambios

- **3.2 (2026-12-03):** Cómo lo hacemos es un plano navegable (maqueta `design/maquetas/como-lo-hacemos.html`): fondo
  `--paper` con la retícula, ejes con burbuja por etapa, carriles por óptica, piezas `--bg` con borde de acento, decisión con
  rombo y transversal punteada; filtro por óptica (chip naranja) y por etapa; panel con cabecera azul noche, Anterior/Siguiente
  dentro de la óptica y, sin JS, los detalles como lista. Solo roles de color: claro y oscuro salen de los tokens. Con quién lo
  hacemos queda en gente y noticias.
- **3.5 (2026-12-14):** hero en banda baja desde 1024 px (y más de 500 px de alto): lema a la izquierda a su ancho natural,
  subtítulo y botones a la derecha (hasta 32rem), alineados por abajo, para que el texto ocupe menos alto. `--fs-lema` baja a
  46 px (60 px desde 1600) para que los botones quepan en una fila; el velo cubre la banda a lo ancho, sin máscara
  (`--velo-alto` = `--s7` + máx(3,6 em, 210 px)). Alto máximo del hero: 860 → 960 px. Por debajo de 1024 px sigue la columna de la 3.4. Contraste sobre 4 cuadros
  del video en 1024-1920 px: blanco ≥ 12,3:1, frase azul ≥ 5,5:1, subtítulo ≥ 9,7:1.
- **3.4 (2026-12-14):** hero del Home con el texto abajo a la izquierda, para que el video se vea arriba y a la derecha: la
  columna de la 3.3 se ancla al pie (relleno inferior `--s7`). `--velo-hero` sube desde abajo, oscuro hasta el alto del texto
  (`--velo-alto`) y se disuelve en smoothstep de 6,4 em; `--velo-hero-mascara` lo apaga hacia la derecha desde `--velo-fin`
  (smoothstep en 14 em), y la franja del menú va aparte (`--velo-hero-menu`). Se probó una banda de dos columnas (lema a la
  izquierda, subtítulo y botones a la derecha): a 1440 px los botones no caben en una fila y el bloque derecho supera al lema.
- **3.3 (2026-12-11):** hero del Home con foco a la izquierda (maqueta `design/maquetas/hero-estructura.html`, opción A,
  tras probar la B centrada): lema, subtítulo y botones en una columna a la izquierda, centrada en el alto; sin cota ni
  divisor; la última frase en `--azul-300` y el botón principal en `--azul-600` (el hero ya no lleva naranja). `--velo-hero`
  oscuro hasta el final del texto (`--velo-fin`, en em del lema) y luego se disuelve en curva suave (smoothstep en 14 em, sin corte visible) hasta quedar transparente a la derecha, con sombra suave en el texto
  (excepción a "sin sombras"); medido sobre el video, la frase azul queda en ≥ 4,9:1. En el móvil, texto abajo y velo desde abajo.
- **3.1 (2026-12-02):** hero del Home anclado abajo (maqueta `design/maquetas/hero-proporciones.html`, opción B): cota a lo
  ancho, lema a la izquierda (7/12, Poppins 600, 76 → 52 px, última frase en naranja) y, tras una línea fina, subtítulo en
  Open Sans (30 → 18 px) y los dos botones (el segundo como enlace subrayado); pausa arriba a la derecha. En el móvil y en
  pantallas bajas, una columna. `--velo-hero` reemplaza a `--velo-video` en el Home (esta queda para la foto de noticia).
  Proporciones del sitio: H1 56 → 48, H2 40 → 34, cifras 56 → 48; una sola cabecera de página (rótulo + H1, entradilla arriba);
  logos de clientes recortados al borde y con el mismo peso óptico; "Hablar con HL" en minúsculas (blanco sobre el hero);
  etiquetas de campo y metadatos de vacantes en Open Sans (`.voz-etiqueta`).

- **2.0 (2026-11-12):** identidad del comité comercial (azul `#003399` + naranja `#FF6633`, Poppins /
  Open Sans / IBM Plex Mono, radios y sombras neutras); se retiran los acentos por sección y las tres
  voces de Archivo; contenido por página atado al acta; hero del Home solo con título y video.
- 1.0–1.5 (2026-10-13 a 10-19): "concreto, acero y plano" con Archivo; ver historial de git.
