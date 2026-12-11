---
pagina: hse
lang: es
titulo: Cómo lo hacemos
descripcion: "Procura y construcción integradas bajo un solo responsable: modelo ready-to-build, certificaciones ISO 9001, 14001 y 45001, indicadores de seguridad, política, Reglas de Oro HSE, PIENSA® y herramientas de gestión."
# Indicadores (guía §12.1-4 y §12.5). Fuente: PDF de ECOHL, casos 1 a 5. `donde` dice en qué página va cada uno.
# Indicadores de seguridad (flujograma v8, ficha 4.4; fuente: PDF de ECOHL y reconocimiento del cliente).
indicadores:
  - { valor: 64, signo: "−", unidad: "%", etiqueta: "Frecuencia: menos accidentes incapacitantes en ocho años de programa de cultura de seguridad", fuente: ECOHL }
  - { valor: 72, signo: "−", unidad: "%", etiqueta: "Severidad: menor severidad de los accidentes en el mismo periodo", fuente: ECOHL }
  - { valor: 1, signo: "+", unidad: M, etiqueta: "Horas sin incidentes, reconocidas por Chevron con su premio en la categoría de excelencia", fuente: Cliente }
  - { valor: 0, unidad: "", etiqueta: "Incidentes costa afuera en las plataformas Chuchupa A y B de Chevron", fuente: ECOHL }
politica:
  # Texto de la política (4.5) y compromisos con los 4 grupos (4.6), opción A provisional.
  intro: "En HL Ingenieros gestionamos proyectos de construcción generando valor para cuatro grupos: superamos las expectativas de nuestros clientes en acompañamiento técnico, gestión de riesgos y plazos; ofrecemos a nuestra gente condiciones justas, desarrollo y un trabajo seguro; mejoramos las condiciones de las comunidades vecinas y minimizamos nuestro impacto ambiental; y aseguramos la permanencia de la empresa. Cumplimos los requisitos legales, elegimos socios alineados con esta política y mejoramos de forma continua."
  compromisos:
    - { titulo: Clientes, corto: Clientes, texto: "Superar sus expectativas con acompañamiento técnico, gestión de riesgos y cumplimiento de plazo, costo y calidad." }
    - { titulo: Nuestra gente, corto: Gente, texto: "Garantizar un trabajo seguro, condiciones justas, participación y oportunidades reales de desarrollo profesional." }
    - { titulo: Comunidades, corto: Comunidades, texto: "Generar empleo y bienestar local, y minimizar el impacto ambiental de cada obra." }
    - { titulo: El Grupo, corto: Grupo, texto: "Asegurar su permanencia y crecimiento sostenible, con rentabilidad, buen gobierno y transparencia." }
  cimiento: "Los valores (excelencia, desarrollo, compromiso, transparencia, innovación y confianza) y el cumplimiento de los requisitos legales y otros."
  cubierta: "El sistema de gestión integral: objetivos establecidos y controlados, socios comerciales alineados con la política, recursos adecuados para cumplirla y mejora continua."
# Reglas de Oro (4.7, texto único v7: redacción unificada, todas inician con verbo); títulos cortos aprobados el 2026-10-19.
reglas:
  - { titulo: Planificar, texto: "Planificar cada trabajo con equipos y herramientas adecuados, identificando peligros y controles." }
  - { titulo: Cero alcohol y drogas, texto: "Tolerancia cero al alcohol y a las sustancias psicoactivas." }
  - { titulo: Competencia, texto: "Capacitar a cada trabajador y asegurar que sea competente para su labor." }
  - { titulo: Bloqueo y etiquetado, texto: "Aplicar el bloqueo y etiquetado (LOTO) ante energías peligrosas." }
  - { titulo: Alto riesgo con permiso, texto: "Ejecutar las tareas de alto riesgo con procedimiento y permiso de trabajo." }
  - { titulo: Equipos certificados, texto: "Solo personal certificado y autorizado opera vehículos y equipo mayor." }
  - { titulo: Reportar, texto: "Reportar toda condición o comportamiento inseguro." }
  - { titulo: Orden y aseo, texto: "Mantener orden y aseo en cada frente de trabajo." }
  - { titulo: Protección personal, texto: "Usar los elementos de protección personal que exige cada tarea." }
  - { titulo: Emergencias, texto: "Conocer el plan de emergencias antes de iniciar cualquier labor." }
piensa:
  # Descripción (4.8, opción A); el significado de las 6 letras está por confirmar con HSE.
  texto: "PIENSA® es nuestra metodología de transmisión de conocimiento centrada en la persona. Liderada por el equipo HSE, convierte las buenas prácticas de seguridad en hábitos: planifica cada tema, elige la herramienta adecuada y humaniza el aprendizaje para que cada trabajador haga su labor con calidad, seguridad y efectividad."
  pasos:
    - { titulo: Planificación, texto: Siempre empieza por planificar. }
    - { titulo: Tema, texto: Se define el tema que se quiere tratar. }
    - { titulo: Herramienta, texto: Se selecciona la herramienta más adecuada. }
# Herramientas tecnológicas de gestión (acta, bloque 6): lista del anexo del área comercial; nombres en texto.
herramientas:
  - { nombre: Procore, categoria: Gestión de obra, uso: "Planos, RFI, reportes diarios y avance de cada frente, compartidos con el cliente.", etapas: [D, E] }
  - { nombre: Libra, categoria: ERP, uso: "Compras, inventarios, costos y finanzas integrados para controlar el presupuesto de cada proyecto.", etapas: [C, D] }
  - { nombre: Zoho CRM, categoria: Gestión comercial, uso: "Seguimiento de oportunidades, cotizaciones y relación con cada cliente.", etapas: [A] }
  - { nombre: Opus, categoria: Presupuestos, uso: "Presupuestos, análisis de precios unitarios y control de costos de obra.", etapas: [A, B, D] }
  - { nombre: Microsoft 365, categoria: Colaboración, transversal: true, apps: [Outlook, Teams, SharePoint, OneDrive], uso: "Correo, documentos y reuniones que conectan la oficina con cada obra.", etapas: [A, B, C, D, E] }
# Plano navegable (3-dic, maqueta como-lo-hacemos aprobada): columnas = etapas, filas = ópticas, piezas con su detalle.
# `propuesta: true` = texto nuevo, por validar con Comercial, Procura, HSE y TI (en /pendientes/). Las piezas con `contenido`
# toman su texto de los campos de arriba (política, reglas, piensa, indicadores, herramientas) o de red.*.md (categorías).
plano:
  etapas:
    - { letra: A, nombre: Oportunidad, texto: "Entendemos el proyecto del cliente y decidimos si podemos cumplirlo.", propuesta: true }
    - { letra: B, nombre: Planear, texto: "Revisamos la ingeniería desde la ejecución y definimos la estrategia constructiva." }
    - { letra: C, nombre: Comprar, texto: "Procura de equipos y materiales críticos, sincronizada con la obra." }
    - { letra: D, nombre: Construir, texto: "Frentes integrados, avance en tiempo real y seguridad innegociable." }
    - { letra: E, nombre: Entregar listo para operar, texto: "Pruebas, comisionamiento y un arranque limpio." }
  opticas:
    - { id: comercial, nombre: Comercial, texto: "El cliente, de la oferta al cierre", propuesta: true }
    - { id: procura, nombre: Procura, texto: "Lo que se compra y cuándo llega", propuesta: true }
    - { id: hse, nombre: HSE y calidad, texto: "Seguridad, ambiente y calidad", propuesta: true }
    - { id: tic, nombre: TIC, texto: "Las herramientas que lo conectan", propuesta: true }
  piezas:
    - { id: oferta, optica: comercial, etapa: A, titulo: Precalificación y oferta, propuesta: true, usa: [Zoho CRM, Opus], boton: { texto: Cotice su proyecto, ruta: contacto }, texto: "Atendemos la precalificación del cliente, visitamos el sitio y preparamos la oferta técnica y económica con el equipo que va a ejecutar la obra." }
    - { id: go-no-go, optica: comercial, etapa: B, tipo: decision, titulo: Comité Go/No-Go, propuesta: true, texto: "Antes de comprometernos, Gerencia, Operaciones, Procura y HSE revisan riesgos, plazo y capacidad. Decidimos cada proyecto en comité: si no podemos cumplirlo, no lo ofertamos." }
    - { id: responsable, optica: comercial, etapa: D, titulo: Un solo responsable ante el cliente, propuesta: true, usa: [Procore, Microsoft 365], texto: "Un gerente de proyecto responde por procura y construcción. El cliente ve el avance, los planos y los reportes en la misma plataforma que usa la obra." }
    - { id: cierre, optica: comercial, etapa: E, titulo: Cierre y lecciones aprendidas, propuesta: true, texto: "Entregamos el dossier, cerramos el contrato y llevamos las lecciones aprendidas a la siguiente oferta. Muchos clientes vuelven a elegirnos." }
    - { id: presupuesto, optica: procura, etapa: A, titulo: Presupuesto, propuesta: true, usa: [Opus], texto: "Calculamos el costo con análisis de precios unitarios y cotizaciones reales de proveedores, para ofertar lo que de verdad se puede cumplir." }
    - { id: plan-compras, optica: procura, etapa: B, titulo: Plan de compras, texto: "Gestionamos la procura de equipos y materiales críticos, sincronizada con el cronograma de obra: lo de mayor plazo de entrega se compra primero." }
    - { id: compras, optica: procura, etapa: C, titulo: Compra y seguimiento, contenido: compras, usa: [Libra], boton: { texto: Inscriba su empresa, ruta: proveedores }, texto: "Nuestros proveedores y subcontratistas son parte de cada arranque limpio. Compramos en cinco categorías y seguimos cada orden hasta que llega a obra." }
    - { id: logistica, optica: procura, etapa: D, titulo: Logística a obra, propuesta: true, usa: [Libra], texto: "Transporte, recepción y almacenamiento en obra, para que cada frente tenga lo que necesita el día que lo necesita." }
    - { id: politica, optica: hse, etapa: B, titulo: Política del SGI, contenido: politica }
    - { id: socios, optica: hse, etapa: C, titulo: Proveedores alineados, propuesta: true, texto: "Elegimos socios comerciales alineados con nuestra política: el mismo estándar de calidad, seguridad y ambiente que exigimos en la obra, con relaciones de largo plazo y reglas claras." }
    - { id: reglas, optica: hse, etapa: D, titulo: Reglas de Oro, contenido: reglas, texto: "Diez reglas de obligatorio cumplimiento en cada frente de trabajo." }
    - { id: piensa, optica: hse, etapa: D, titulo: PIENSA®, contenido: piensa }
    - { id: indicadores, optica: hse, etapa: E, titulo: Indicadores de seguridad, contenido: indicadores, texto: "La seguridad se mide. Estos son los resultados de nuestro programa de cultura de seguridad." }
    - { id: zoho, optica: tic, etapa: A, titulo: Zoho CRM, contenido: herramienta, herramienta: Zoho CRM }
    - { id: opus, optica: tic, etapa: B, titulo: Opus, contenido: herramienta, herramienta: Opus }
    - { id: libra, optica: tic, etapa: C, titulo: Libra ERP, contenido: herramienta, herramienta: Libra }
    - { id: procore, optica: tic, etapa: D, hasta: E, titulo: Procore, contenido: herramienta, herramienta: Procore }
    - { id: m365, optica: tic, etapa: A, hasta: E, tipo: transversal, titulo: "Microsoft 365 · Outlook, Teams, SharePoint y OneDrive", contenido: herramienta, herramienta: Microsoft 365 }
  certificaciones: { titulo: Certificaciones ISO, texto: "Un solo sistema de gestión integral, certificado por SGS en calidad, ambiente y seguridad y salud en el trabajo.", rotulo: Certificado por SGS }
bloques:
  modelo: { titulo: "Procura y construcción integradas,", linea: listas para operar, lead: "Así avanza un proyecto en HL, de la oferta al arranque. Elija una óptica para seguir su recorrido o toque cualquier pieza para ver cómo lo hacemos." }
confirmar:
  - "Plano del proceso (3-dic, propuesta): validar con Comercial, Procura, HSE y TI la etapa A «Oportunidad», las 4 ópticas y las piezas marcadas `propuesta` (precalificación, Go/No-Go como decisión entre A y B, un solo responsable, cierre, presupuesto, logística a obra, proveedores alineados). La entradilla 4.2 larga se reemplazó por una corta."
  - "Horas sin incidentes (4.4): el flujograma pide [N] M; hoy se muestra +1 M (premio de Chevron). Confirmar con HSEQ."
  - "PIENSA® (4.8): significado de las 6 letras y los 4 pasos, por confirmar con HSE."
  - "Política (4.5): PDF firmado para descargar."
  - "Indicadores HSE de los últimos 3 años (los publicados son del programa de 8 años del PDF de ECOHL, de 2020)."
  - "Herramientas tecnológicas de gestión (Procore, Libra, Zoho CRM, Opus y Microsoft 365, del anexo del acta): confirmar con TI que siguen vigentes y si se pueden mostrar sus logos."
  - "Certificados en PDF de ISO 9001, 14001 y 45001 para descargar desde la página."
---

<!-- Fuente: contenido/institucional.md §2.2, el PDF de ECOHL (casos 1 a 5) y el anexo del acta GHL-WEB-001
(herramientas). El texto de la página vive en los campos de arriba; las certificaciones salen de su colección. -->
