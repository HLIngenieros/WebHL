# Video de presentación de Web HL: diseño

**Fecha:** 2026-12-10 · **Estado:** entregado el 2026-12-11 (guion aprobado el 10-dic; cierre aprobado el 11-dic)

## Resultado

- **Archivos:**
  - `web-hl-presentacion.mp4`: 40,07 s, 1920×1080, 30 fps, H.264 yuv420p (bt709) y AAC, −13,9 LUFS, 23,4 MB. La insignia de Grupo HL se desvanece desde 37,4 s (`--insignia-hasta`), para que el cierre muestre un solo logo.
  - `web-hl-presentacion-liviano.mp4`: para el sitio y la intranet, CRF 26 y `+faststart`, 6,7 MB.
  - `web-hl-poster.jpg`.
- **Cómo se rearma:** `bash construir.sh` (Opuscar en `~/lemo-opuscar`; render de 1.202 cuadros en ~80 s). Estilo propio guardado en `~/lemo-my-styles/web-hl/`.
- **Copia en la maqueta del sitio:** `media/web-hl.mp4` y `media/web-hl.jpg`. Línea que hay que agregar a la entrada de `PROJECTS`: `v: 'media/web-hl.mp4'`.

### Rondas de ajustes

| Fecha | Pedido | Qué cambió |
|---|---|---|
| 2026-12-11 | «La transición luego de la primera escena queda extraña»; marca HL Ingenieros con el logo oficial | El calco sale en 0,7 s, recto (giro −0,1) y el encabezado de la escena 2 se escribe durante la salida (burbujas 4,55 s, título 5,15 s): sin el segundo de hoja vacía. Subtítulos «El nuevo sitio de HL Ingenieros», rótulo «HL INGENIEROS» y cierre con el logo oficial en negativo dentro del marco trazado (sin placa blanca) |
| 2026-12-11 | «En la última escena quedan dos logos de HL»; «el contexto del 2019, decirlo diferente, poner fotos del actual y no decir que se quedó en el tiempo, sino que necesitaba ser potenciado» | La insignia se desvanece al empezar el cierre (opción nueva `--insignia-hasta` de `entregar.sh`). Escena 1: «Nuestro sitio actual» / «Era momento de potenciarlo» con tres capturas del sitio público actual (`assets/sitio-actual-1..3.jpg`, tomadas el 11-dic; recortada la miniatura con el nombre de una persona) en lugar del alambre y las marcas; rótulo «0 · ACTUAL» |
| 2026-12-11 | (Al aprobar el cierre) Arreglar el cruce de la barra naranja con el título de atrás y la sombra del logo | El velo del cierre tapa de verdad el centro (el degradado radial dejaba sin pintar su círculo interior), la barra sube 12 px y el logo va aplanado sobre blanco (`assets/logo-placa.png`, sin sombra) |
| 2026-12-10 | (En la pausa) «La última escena me parece super plana; de resto me gusta; preservar el dinamismo» | Cierre sin modo claro: plano completo en azul, «Web HL» escrito y placa blanca trazada con cotas para el logo |
| 2026-12-10 | (Antes de la pausa) «Que el video no muestre pantallazos del sistema, sino una forma de anunciar que renovamos el sitio, y dejar clara la identidad» | Se descartaron las capturas y HyperFrames; el motor pasa a Opuscar con Blueprint adaptado a la identidad del sitio |

## Para qué es

Anunciar que HL Ingenieros renovó su sitio web y dejar clara la identidad del sitio nuevo, sin mostrar pantallazos. Debe coincidir con la entrada del portafolio: «El nuevo sitio bilingüe del Grupo HL, con un agente propio para atender consultas.»

Ideas que deben quedar:
1. El sitio actual cumplió su papel y era momento de potenciarlo («Renovamos nuestro sitio»), sin hablar de 2019 ni ridiculizarlo.
2. La identidad: monograma HL, azul #003399 y naranja #FF6633, Poppins, Open Sans y Plex Mono, y el lenguaje de plano (retícula, ejes con burbuja, cotas, rótulo).
3. Lo que trae: seis secciones, obras en mapa, español e inglés, un agente que responde citando la fuente y una puerta para cada visitante.

## Restricciones

- **Formato:** 16:9, 1920×1080 y 30 fps, 40,07 s, sin voz.
- **Motor:** Lemo-Opuscar. Por qué: sin pantallazos, lo que se cuenta es la idea y la identidad, y el lenguaje del sitio ya es el de un plano técnico.
- **Estilo base:** Blueprint (`blueprint`), cambiado como estilo propio «Web HL» (borrador en `proyecto/estilo/CHANGES.md`; al aprobarse, en `~/lemo-my-styles/web-hl/`).
- **Música:** «Technology Corporate» de PaulYudin (`musica/technology-corporate` de la skill), Pixabay Content License. Tramo de 12,964 a 53,0 s (18 compases a 112 BPM y 1,5 s de cierre), con fundido al final. Entrada fuerte en +4,286 s y fin de frase en +38,571 s. Horas Hombre usa la misma pista, pero en otro tramo (98,7 a 140,7 s).
- **Identidad visual del proyecto** (archivo de origen: `design/tokens.css` v2.0, `public/fonts/`, `src/assets/marca/monograma-hl.svg`, `src/lib/mapa-presencia.ts`):
  - Fondo: azul noche (`--azul-900` #071A40 a `--azul-800` #00226A) con la retícula de las bandas oscuras; mesa `--azul-950` #040F26. En el cierre, el logo va sobre una placa blanca (como los logos del sitio en modo oscuro).
  - Colores: líneas `--hl-blanco` y `--hl-trazo` #8FB0F0, texto secundario `--noche-tenue` #A7B4CB, acento `--hl-naranja` #FF6633 (cotas, marcas, sello y la última frase del lema) y `--azul-600` #003399.
  - Tipografía: Poppins 500/600/700 (títulos), Open Sans (texto) e IBM Plex Mono 500 (datos y cotas, en mayúsculas), en `proyecto/fonts/`, copiadas del sitio.
  - Logo: monograma HL (calado) dibujado en la escena 3 y en el rótulo; en el cierre, el logo oficial de HL Ingenieros en negativo (`assets/logo-hl-ingenieros.png`, de `logoof.png` sin sombra) dentro de un marco trazado con cotas.
- **Marca común:** el logo de Grupo HL en la esquina inferior derecha sobre una placa blanca (lo pone `entregar.sh`) y en el cierre. Esa esquina queda libre en todos los encuadres.
- **Texto:** en español, máximo cuatro palabras por título y un subtítulo corto. Una acción visual por escena.
- **Pantallas:** ninguna. Sin capturas del sitio nuevo ni del anterior.
- **Sitio público:** sin datos privados; solo contenido que el sitio publica (Planta Columbus, 7 países, desde 1968).

## Guion

El boceto con los cuadros de estilo es `guion-grafico.html`, en esta carpeta.

| # | Tiempo | Título | Subtítulo | Acción | Puente a la siguiente |
|---|---|---|---|---|---|
| 1 | 0–4,29 s | Nuestro sitio actual | Era momento de potenciarlo | Papel de calco con tres copias a color del sitio actual (portada, Sectores y Proyectos en ejecución), una por compás, y la etiqueta «HLINGENIEROS.COM · VERSIÓN ACTUAL» | El calco se levanta en la entrada fuerte |
| 2 | 4,29–8,57 s | Renovamos nuestro sitio | El nuevo sitio de HL Ingenieros | Línea de centro, burbujas de eje, encabezado, cota «DESDE 1968» y rótulo con «REV. 0 · ACTUAL» tachada y «1 · NUEVO» | La cámara baja a la figura 1 |
| 3 | 8,57–15,0 s | Una identidad clara | Azul, naranja y lenguaje de plano | El monograma se dibuja en orden de dibujante; muestras de color y las tres fuentes | Travelín hasta el plano del sitio |
| 4 | 15,0–19,29 s | Seis secciones, un recorrido | Del inicio al contacto | Seis módulos, uno por tiempo, y la línea estructural naranja | Grúa al mapa |
| 5 | 19,29–23,57 s | Nuestras obras, en mapa | Siete países con obra | Tierra en punteado sin fronteras; 7 puntos naranjas que laten | Acercamiento al lema |
| 6 | 23,57–27,86 s | En español e inglés | Cada página con su par | El lema ES se tacha y se reescribe en EN; el selector pasa a EN | Paneo a las notas |
| 7 | 27,86–32,14 s | Un agente que responde | Cita la fuente, a toda hora | Pregunta y respuesta en notas de plano, con la llamada a la fuente | Cruce de la hoja a la izquierda |
| 8 | 32,14–36,43 s | Para cada visitante | Una puerta para cada intención | Cuatro guías a Cotizar, Proveedor, Trabajar con HL y Buzón ético | Llegada al rótulo |
| 9 | 36,43–40,07 s | Web HL | El nuevo sitio de HL Ingenieros | Sello «RENOVADO» con golpe de cámara; la cámara se aleja a todo el plano azul; velo, «Web HL» escrito, placa blanca trazada con cotas y logo grande con fundido; quieto desde 38,57 s | — |

## Fuera de alcance

- Voz y narración.
- Versión vertical.
- Pantallazos o réplicas de pantallas del sitio.

## Lo que sería un fracaso aunque el video funcione

- Que no se entienda sin alguien que lo explique.
- Que muestre datos reales o algo que el sitio público no puede publicar.
- Que use colores, fuentes o pantallas que no sean los del proyecto.
- Que se sienta quieto, saturado de texto, o con cortes secos en lugar de transformaciones.
- Que la música vaya desfasada de los golpes visuales.
- Que no se vea de la misma familia que los otros videos del portafolio: duración, cierre y calidad.
- *(Propios de este proyecto:)* que parezca un tutorial del sitio en vez de un anuncio; que la identidad quede en segundo plano detrás de las funciones; que el sitio anterior se vea ridiculizado (se muestra como esquema neutro, sin capturas).
