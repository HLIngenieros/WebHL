# Plan V · Nueva estructura del sitio (flujograma v8)

Origen: `flujograma.pptx` (raíz del repo, v8 del 30-nov-2026, 71 láminas): estructura aprobada, recorridos por visitante,
flujo de cada página y 72 fichas de texto con tres opciones (A v7 · B técnica · C comercial). Diagnóstico y decisiones de
Juan David del 30-nov. Tamaño **L**: suite completa, presupuesto y Lighthouse solo al cierre (V8).

**Principio rector:** se conserva la **identidad visual v2.0** del Plan R (tokens, Poppins/Open Sans/Plex Mono, azul
`#003399` + naranja, radios, bandas, firmas de movimiento, modo oscuro). Cambian el contenido y su orden. **El flujograma manda
sobre el acta GHL-WEB-001 y el plan R en lo que los contradiga.** Cada página lleva lo que dice su lámina de flujo, nada más.
Componentes nuevos con `impeccable` dentro de la guía v2.0; `unslop` al cerrar cada página nueva (CLAUDE.md global).

Calendario del charter v3 (referencia, no lo controla este plan): fichas validadas del 4-dic al 5-feb, textos aprobados el
19-feb, aprobación final el 26-feb, **lanzamiento el 1-mar-2027**.

## Estructura (lámina 4)

| Pestaña (opción A) | Ruta ES | Ruta EN | Secciones, en orden |
|---|---|---|---|
| Inicio | `/` | `/en/` | Hero con video (título, subtítulo, 2 botones) · Cifras · Tipos de proyecto · Para quién lo hacemos |
| Quiénes somos | `/nosotros/` | `/en/about/` | Propuesta (slogan + propuesta de valor) · Línea del tiempo (6 hitos) · Misión y valores (6) · Presencia regional |
| Qué hacemos | `/proyectos/` | `/en/projects/` | Encabezado · A Industrias · B Tipos de proyecto · C Capacidades · Explorador (mapa + filtros) · Ficha |
| Cómo lo hacemos | `/gestion-integral/` | `/en/integrated-management/` | Modelo ready-to-build · Certificados · Indicadores · Política · Reglas de Oro · PIENSA® · Herramientas |
| Con quién lo hacemos | **`/red/`** | **`/en/network/`** | Encabezado · Clientes por industria + 3 testimonios · Empresas del grupo · Aliados y proveedores · Nuestra gente · Noticias |
| Contáctanos | `/contacto/` | `/en/contact/` | Encabezado · 4 pestañas (Cotizar · Ser proveedor · Buzón ético · Únete) · Confirmación con radicado · Agente HL |

- **Barra superior (nueva, todas las páginas):** Únete a nuestro equipo · Proveedores · Buzón ético · +57 601 518 5777 · ES/EN.
- **Pie:** Oficina principal · Navegación (6) · "Con HL" (7: Únete · Proveedores · Buzón ético · Información para acreedores ·
  Documentos públicos · Tratamiento de datos · Términos) · Sellos ISO · 4 redes.
- **Complementarias:** Únete a nuestro equipo (`/vacantes/`, EN `/en/jobs/`: filtro por área, vacantes desplegables, proceso
  de selección en 4 pasos, Postularme → Contáctanos); Términos; Tratamiento de datos; Acreedores y documentos públicos (2 pestañas).
- **Noticias** sale del menú: queda como sección de Con quién lo hacemos (3 últimas + enlace) y conserva `/noticias/` y
  `/noticias/[slug]` como blog con filtros.

## Decisiones (30-nov)

| # | Tema | Decisión |
|---|---|---|
| V-1 | Rutas | Direcciones estables, independientes del nombre del menú (la ficha G.2 sigue abierta entre A, B y C): se conservan `/nosotros`, `/proyectos` (Qué hacemos), `/gestion-integral` (Cómo lo hacemos) y `/contacto`; nueva **`/red`** (EN `/en/network`) para Con quién lo hacemos. Las etiquetas viven solo en `src/i18n/ui.ts`: cambiarlas no mueve URLs. El sitio no está lanzado: solo se actualizan los `destino` de `inventario.csv` |
| V-2 | Textos | Se carga la **opción A (v7)** de cada ficha como provisional mientras el comité llena la hoja de decisión. Un bloqueante único en `/pendientes/` ("Textos v8 por decidir") impide `build:lanzamiento` hasta que se confirmen. Cambiar a B o C es editar el YAML |
| V-3 | Servicios | **Sin páginas de servicio.** Las capacidades (Procura + Obra civil · Montaje mecánico y tubería · Montaje eléctrico · Instrumentación y control) son una sección de Qué hacemos que filtra el explorador. `/servicios/` y `/servicios/*` (y EN) → 301 a `/proyectos/#capacidades` |
| V-4 | Lo que vuelve | Testimonios (3) y empresas del grupo (HL Ingenieros · HL Infraestructura · ECOHL) vuelven en `/red` (revierte R-7); "Información para acreedores" vuelve al pie (revierte el ajuste A7 del 13-nov). Los testimonios siguen bloqueando el lanzamiento hasta tener autorización |
| V-5 | Lo que sale | **Visión** (no está en el flujograma; el dato se queda en el repo), Noticias como pestaña, páginas de servicio |
| V-6 | Tono y slogan | Abiertos en el comité: se usa "usted" en los textos (criterio de la v7) y las etiquetas de la opción A ("Contáctanos", "Únete") hasta que se decida. D2 queda **en revisión**: la opción A del H1 del Inicio es el slogan del equipo ("Integramos proyectos. Construimos confianza. Transformamos industrias.") |
| V-7 | Clientes | Se resuelve el pendiente de D6: logos con nombres actuales (Zijin-Continental Gold, OHLA, thyssenkrupp Polysius); Odebrecht y Minera Panamá fuera de logos (sus fichas siguen `discreta`) |
| V-8 | Inglés | Cada fase deja la página bilingüe con un inglés provisional (Claude); la traducción final es del traductor del charter. Bloqueante incluido en V-2 |

## Fases

| Fase | Tarea | Detalle | Estado |
|---|---|---|---|
| **V0 · Base** | V0.1 Rutas y menú | `rutas.ts`: clave `red` (`/red/`, `/en/network/`); `MENU` = nosotros · proyectos · hse · red · contacto; etiquetas de la opción A en `ui.ts` (ES/EN); fuera `servicios` y `noticias` del menú | **hecho** (30-nov): Inicio entra al menú; `seccionDe` marca Noticias como Con quién y Servicios como Qué hacemos; `losProyectos` para la leyenda del mapa; esqueleto de `/red` (encabezado 5.1 + 3 noticias) |
| | V0.2 Barra superior | Franja sobre la cabecera con 3 enlaces, teléfono (de `sitio.yaml`) e idioma; en móvil, dentro del `popover` | **hecho**: dentro de la cabecera, sticky con `top: -var(--top-h)` (se va al bajar; en el inicio sube con `transform`). El corte del menú completo pasa de **1100 a 1200 px** (las etiquetas nuevas no cabían) |
| | V0.3 Pie | Columna "Con HL" con los 7 enlaces (vuelve Acreedores); quitar el texto discreto de Documentos | **hecho**: columnas Navegación y Con HL; vuelven las pestañas Acreedores · Documentos públicos (se revierte A7) |
| | V0.4 Redirecciones | `inventario.csv` y `servidor.mjs`: `/servicios/*` → `/proyectos/#capacidades`; revisar destinos que apuntaban a servicios o a Noticias | **hecho**: 18 destinos; los de una especialidad van a `/proyectos/?capacidad=<slug>` (el explorador lo leerá en V1.5) |
| | V0.5 Pendientes | Bloqueante "Textos v8 por decidir" (bandera en `sitio.yaml`) y lista de fichas en `/pendientes/` | **hecho**: `textos: provisional` en `sitio.yaml` bloquea el lanzamiento hasta `aprobados` |
| **V1 · Datos** | V1.1 Tipo de proyecto | Campo `tipo: nueva · ampliacion · repotenciacion` en las 22 fichas (propuesta de Claude, marcada por validar con Operaciones) | **hecho** (30-nov): colección `tipos` (`src/content/tipos.yaml`, textos 1.6-1.8 y 3.5-3.7, ejemplo por tipo); 13 nuevas, 6 ampliaciones y 3 repotenciaciones; ficha sin tipo = bloqueante |
| | V1.2 Capacidades | Colección `servicios` → `capacidades` (5: procura, obras-civiles, montaje-mecanico, montaje-electrico, instrumentacion) con texto, normas y orden; fichas con `capacidades: [...]` en lugar de `servicios`; instrumentación asignada donde aplique (por validar) | **hecho**: `src/content/capacidades/` (5, con `normas`); fuera las páginas y plantillas de servicio (adelantado de V2.1) y la regla de 3 proyectos por especialidad; Chuchupa queda sin capacidad (es gerencia) |
| | V1.3 Industrias | `sectores` se rotula "Industria" (minería · cemento · otros), con texto de retos (fichas 3.2-3.4) | **hecho**: `resumen` en cada industria (3.2-3.4); "Otros proyectos" pasa a "Otros sectores" |
| | V1.4 Ficha | Campos `reto` y `resultado` (3.12), fotos hasta 5 con pie (3.14); `auditar()` actualizado | **hecho** en el esquema (`resultado` junto a `reto`); la ficha muestra tipo y capacidades enlazados al explorador; reto, resultado y 5 fotos se pintan en V2.2 |
| | V1.5 Explorador | Filtros industria · tipo · disciplina · país en la URL (`?industria=&tipo=&capacidad=&pais=`); fuera el filtro por servicio | **hecho**: filas Industria · Tipo de proyecto · Capacidad + país en el mapa; `inventario.csv` pasa de `?sector=` a `?industria=` |
| **Puerta** | Maqueta agrupada | `design/maquetas/plan-v.html` sobre fotos reales: Tipos de proyecto (Inicio), entradas A/B/C de Qué hacemos, Modelo ready-to-build y Con quién lo hacemos. **Se construye solo lo aprobado** | **1A y 4A aprobadas** (30-nov). Bloque 2 rehecho: tipo de proyecto = categorías grandes → industria (compacta) → procura y capacidades; los filtros del explorador en ese orden (las placas grandes pasan a los tipos). Bloque 3 rehecho: ruta crítica dinámica (marcador, avance %, pictogramas, indicadores y cronograma integrado). 2 y 3 en revisión |
| **V2 · Qué hacemos** | V2.1 Página | Encabezado (3.1) + A Industrias + B Tipos + C Capacidades (procura + 4 disciplinas con normas), cada tarjeta abre el explorador filtrado; luego explorador y ficha | **hecho** (30-nov): `Proyectos.astro` con encabezado (3.1), tipos en grande con foto, sello `DibujoTipo` y cifra; industrias compactas; procura + 4 disciplinas con normas y conteos; explorador con su H2 (3.10). Las tarjetas llevan `data-filtra`: con JS filtran sin recargar y bajan a `#explorador`. Filtros del explorador: tipo en placas grandes, luego industria y capacidad. Textos de sección en `paginas/proyectos.*.md` (`bloques`). Revisión `unslop`: sin señales |
| | V2.2 Ficha | Datos generales con tipo, reto y resultado, fotos, cantidades con cota; panel en el explorador y página propia | **hecho**: horas hombre en los datos y bloque Reto · Resultado cuando existe (Columbus con el reto de la 3.12); ficha sin reto y resultado = bloqueante (Comercial). Fotos: portada + galería, como estaba |
| **V3 · Inicio** | V3.1 Hero | Título + subtítulo + 2 botones (Qué hacemos · Cotizar) sobre el video/póster | **hecho** (30-nov): H1 = slogan en tres frases (la última subrayada en naranja), subtítulo 1.2 y botones 1.3 (naranja → Qué hacemos; borde blanco → Contáctanos). `--fs-lema` ajustado a clamp(38px, 5,6vw, 76px). Textos en `paginas/inicio.*.md` |
| | V3.2 Cifras | Título + 4 cifras de la ficha 1.5 (proyectos en cemento, minería, otros sectores y horas hombre; `[N]` en `sitio.yaml` como pendiente) | **hecho**: `sitio.cifras` (cemento 7 · minería 4 · otros 11 · 14.859.207 HH, provisionales = fichas publicadas) con `confirmar` bloqueante; la de horas va destacada; título «Más de 650…» por validar |
| | V3.3 Tipos de proyecto | Bloque nuevo: 3 tarjetas con foto → `/proyectos/?tipo=…` | **hecho**: `inicio/Tipos.astro`, tríptico 1A en banda azul noche (duotono → color, cota, texto `corto`); en móvil, los tres abiertos |
| | V3.4 Clientes | Cinta de logos agrupada por industria (cemento · minería · otros) → `/red/` | **hecho**: «Para quién lo hacemos» (1.9) con logos agrupados por industria en una cinta (rótulo por grupo), nombres actuales (OHLA, Zijin-Continental Gold) y enlace a `/red/`; logos faltantes (Diamante, thyssenkrupp, Aguas de Aburrá) en `/pendientes/` |
| **V4 · Quiénes somos** | V4.1 | H1 "Desarrollador regional…", propuesta de valor (2.2), hito "Hoy" (6 hitos), misión del tablero (2.7), 6 valores que se revelan al pasar el cursor, fuera Visión, presencia con texto 2.9 → Qué hacemos · mapa | **hecho** (30-nov): H1 2.1 en dos líneas que se izan, propuesta de valor 2.2 + «antes HL Ingenieros» (D1); banda «De 1968 a la región» (2.3) que nombra la tira; hitos 2.4-2.6 y «Hoy · Integrador especializado»; «Lo que nos mueve» con la misión 2.7; 6 valores (2 pictogramas nuevos: pulso y retorno); presencia 2.9 con enlace al mapa. Visión e indicadores quedan en el md sin publicarse |
| **V5 · Cómo lo hacemos** | V5.1 Modelo ready-to-build | Bloque inicial: H1 + texto (4.1) y diagrama animado de 4 etapas (planear · comprar · construir · entregar) | **hecho** (30-nov): `hse/Modelo.astro` = H1 de la página (4.1) + ruta crítica dinámica de la maqueta (marcador, avance %, pictogramas, indicadores, cronograma integrado; foco por etapa). Etapas en `hse.*.md` (`etapas`); sin JS o con movimiento reducido, todo encendido |
| | V5.2 Resto | Textos 4.3-4.9 sobre los bloques existentes; 4 indicadores con contador y fuente; política con 4 grupos | **hecho**: títulos de la lámina 39 («Tres normas, certificadas», «Misión crítica: seguridad que se mide», «valor para cuatro grupos», «que no se negocian», «aprender centrado en la persona», «obra, compras y clientes conectados»); anillos ISO pasan a Certificaciones y se trazan al entrar; indicadores 4.4, política 4.5-4.6, PIENSA® 4.8 y herramientas 4.9 con la opción A. Letras de PIENSA®, PDF de la política y [N] M horas en `/pendientes/` |
| **V6 · Con quién lo hacemos** | V6.1 Página `/red` | Encabezado (5.1) · Clientes por industria + 3 testimonios · Empresas del grupo (3 con logo) · Aliados y proveedores (categorías + "Ser proveedor") · Nuestra gente (foto + "Únete") · Noticias (3 últimas + "Ver todas") | **hecho** (30-nov): `Red.astro` según la maqueta 4A: accesos a las secciones; clientes en 3 columnas (hasta 4 logos, «otros» con los del flujograma primero) con un testimonio de cliente por industria (sin cita: espacio «por recibir» y bloqueante); matriz + 2 filiales con ramas; banda «Procura que suma» con 5 categorías → Proveedores; «Gente que cumple» → Únete; 3 noticias. Los testimonios del repo (personas de HL) no se usan: la 5.4 pide clientes |
| **V7 · Contáctanos y complementarias** | V7.1 Formularios | Cotizar: industria, tipo de proyecto, país; Proveedor: razón social, NIT, categoría, productos; Únete: área + hoja de vida PDF. Reglas en `formularios.ts` y validación en `enviar.php`; confirmación con radicado (6.7) y saludo del agente (6.8) | **hecho** (1-dic): campos de la lámina 54 (Cotizar: contacto, industria, tipo, país, adjunto; Proveedor: razón social, NIT, categoría de 5.6, productos, portafolio; Ético: tipo de reporte y anónimo; Únete: área y hoja de vida). Encabezado único 6.1 en las 4 pestañas y el texto de cada buzón sobre su formulario (garantías 6.4 en el ético); autorización 6.6 (remite a la política hasta tener el correo de datos), confirmación 6.7 (`PLAZO_DIAS`), saludo 6.8 con 3 sugerencias. El PHP no cambió (lee las reglas de `config.json`) |
| | V7.2 Únete a nuestro equipo | `/vacantes/`: encabezado (C.1), filtro por área, vacantes desplegables, proceso de selección en 4 pasos (C.3) | **hecho**: C.1, proceso de selección C.3 (eje que se traza al entrar en pantalla) y `funciones` opcional en la vacante (C.2; el contrato de Power Automate no cambia). Las vacantes de muestra corren sus fechas al día de compilación |
| | V7.3 Legales y acreedores | Sin cambios de estructura; Acreedores enlazado desde el pie | **hecho**: entradas C.7 (Acreedores) y C.8 (Documentos). C.6 no cambia: el cajetín de Datos ya muestra PDF, código y fecha |
| **V8 · Cierre** | V8.1 Inglés | Revisión del inglés provisional de V0-V7 | **hecho** (1-dic): revisado el inglés de V0-V7 (US); corregidos títulos literales («Since 1968, across the region», «Backed by more than 650…», «Who we work for»), coma de serie, pasos de selección, garantía «Case number» y sugerencias del agente. La traducción final sigue siendo del traductor del charter |
| | V8.2 Verificación | `npm run check`, suite completa (con `HL_PHP`), `npm run presupuesto`, Lighthouse móvil una vez (Inicio, Qué hacemos, Con quién, Contáctanos); `unslop` en las páginas nuevas | **hecho**: `check` sin errores, 427 pruebas (con `HL_PHP`), presupuesto OK (JS del inicio 9,7 KB gz, fuentes 52 KB). Lighthouse móvil: Inicio 98/100/100/100 (LCP 2,2 s), Qué hacemos 98 (2,1 s), Con quién 99 (1,8 s), Contáctanos 99 (1,8 s); CLS 0. LCP de Inicio y Qué hacemos pendiente para F6. `unslop` sin señales |
| | V8.3 Revisión enfocada | Formularios y `enviar.php` (campos nuevos) | **hecho**: campos nuevos sin riesgo en `enviar.php` (todo pasa por `linea()`, asunto codificado, campos retirados se ignoran). Ajuste: la confirmación sin JavaScript usa el texto 6.7 con el plazo de `config.json` (`plazo`) |
| | V8.4 Documentación | Guía visual y especificación v3.0 (estructura), CLAUDE.md (registro, D2/D6), memoria, commit | **hecho**: guía visual v3.0 (barra superior, menú, pie, pasos numerados, firmas y §10 según el flujograma) y especificación v3.0 (arquitectura, modelo de contenido, plantillas, D2 en revisión); CLAUDE.md, memoria y commit |

Orden: V0 → V1 → maqueta → V2 → V3-V7 (en ese orden; V4 y V5 son cortas) → V8. Cada tarea cierra con su commit.

## Insumos nuevos (van a `/pendientes/`)

Opción elegida de cada ficha (hoja de decisión) · tono usted/tú · nombres del menú (G.2) · "650 proyectos" y las `[N]` por
sector · tipo de proyecto, año, rol y 5 fotos de cada ficha · normas de instrumentación y validación NSR-10/RETIE · categorías
de compra · foto del equipo · logos de HL Infraestructura y ECOHL · 3 testimonios autorizados · lista de países · URL de
Instagram, Facebook y YouTube · sellos ISO de SGS en vector · traducción final.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Qué hacemos se vuelve larga y pesada (4 bloques + explorador) | Bloques en HTML estático; solo el explorador hidrata; LCP medido al cierre |
| Los textos cambian cuando el comité decida | Todo en YAML; cambiar opción no toca plantillas |
| El tipo y las capacidades de cada ficha son propuesta | Marcados por validar en `/pendientes/`; `auditar()` exige que cada ficha tenga tipo y al menos una capacidad |
| Pestaña nueva sin contenido real (Con quién) | Se construye con lo que hay; lo faltante queda marcado, como en F1 |
