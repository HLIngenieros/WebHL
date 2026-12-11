---
pagina: hse
lang: en
titulo: How we work
descripcion: "Procurement and construction integrated under a single point of responsibility: ready-to-build model, ISO 9001, 14001 and 45001 certifications, safety indicators, policy, HSE Golden Rules, PIENSA® and management tools."
# Traducción de hse.es.md (F5). Las dudas de contenido se registran solo en la versión en español.
indicadores:
  - { valor: 64, signo: "−", unidad: "%", etiqueta: "Frequency: fewer lost-time injuries over eight years of the safety culture program", fuente: ECOHL }
  - { valor: 72, signo: "−", unidad: "%", etiqueta: "Severity: lower injury severity over the same period", fuente: ECOHL }
  - { valor: 1, signo: "+", unidad: M, etiqueta: "Incident-free hours, recognized by Chevron with its excellence category award", fuente: Client }
  - { valor: 0, unidad: "", etiqueta: "Offshore incidents on Chevron's Chuchupa A and B platforms", fuente: ECOHL }
politica:
  intro: "At HL Ingenieros we manage construction projects creating value for four groups: we exceed our clients' expectations in technical support, risk management and schedules; we offer our people fair conditions, development and safe work; we improve conditions in neighboring communities and minimize our environmental impact; and we ensure the company's continuity. We meet legal requirements, choose partners aligned with this policy and improve continuously."
  compromisos:
    - { titulo: Clients, corto: Clients, texto: "Exceed their expectations with technical support, risk management and delivery on schedule, cost and quality." }
    - { titulo: Our people, corto: People, texto: "Ensure safe work, fair conditions, participation and real opportunities for professional growth." }
    - { titulo: Communities, corto: Communities, texto: "Create local jobs and well-being, and minimize the environmental impact of every project." }
    - { titulo: The Group, corto: Group, texto: "Ensure its continuity and sustainable growth, with profitability, good governance and transparency." }
  cimiento: "Our values (excellence, development, commitment, transparency, innovation and trust) and compliance with legal and other requirements."
  cubierta: "The integrated management system: set and monitored objectives, business partners aligned with the policy, adequate resources to fulfill it, and continuous improvement."
reglas:
  - { titulo: Plan, texto: "Plan every job with the right equipment and tools, identifying hazards and controls." }
  - { titulo: Zero alcohol and drugs, texto: "Zero tolerance for alcohol and psychoactive substances." }
  - { titulo: Competence, texto: "Train every worker and make sure they are competent for their job." }
  - { titulo: Lockout/tagout, texto: "Apply lockout/tagout (LOTO) whenever there is hazardous energy." }
  - { titulo: High risk with a permit, texto: "Carry out high-risk tasks with a procedure and a work permit." }
  - { titulo: Certified operators, texto: "Only certified, authorized personnel operate vehicles and heavy equipment." }
  - { titulo: Report, texto: "Report every unsafe condition or behavior." }
  - { titulo: Housekeeping, texto: "Keep every work front clean and orderly." }
  - { titulo: Personal protection, texto: "Wear the personal protective equipment each task requires." }
  - { titulo: Emergencies, texto: "Know the emergency plan before starting any work." }
piensa:
  texto: "PIENSA® is our person-centered knowledge-transfer methodology. Led by the HSE team, it turns good safety practices into habits: it plans every topic, picks the right tool and humanizes learning so every worker does the job with quality, safety and effectiveness."
  pasos:
    - { titulo: Planning, texto: Always start by planning. }
    - { titulo: Topic, texto: Define the topic to address. }
    - { titulo: Tool, texto: Select the most suitable tool. }
herramientas:
  - { nombre: Procore, categoria: Construction management, uso: "Drawings, RFIs, daily reports and progress on every work front, shared with the client.", etapas: [D, E] }
  - { nombre: Libra, categoria: ERP, uso: "Procurement, inventory, costs and finance integrated to control each project's budget.", etapas: [C, D] }
  - { nombre: Zoho CRM, categoria: Sales management, uso: "Tracking of opportunities, quotes and the relationship with every client.", etapas: [A] }
  - { nombre: Opus, categoria: Cost estimating, uso: "Budgets, unit price analysis and site cost control.", etapas: [A, B, D] }
  - { nombre: Microsoft 365, categoria: Collaboration, transversal: true, apps: [Outlook, Teams, SharePoint, OneDrive], uso: "Email, documents and meetings that connect the office with every site.", etapas: [A, B, C, D, E] }
plano:
  etapas:
    - { letra: A, nombre: Opportunity, texto: "We understand the client's project and decide whether we can deliver it." }
    - { letra: B, nombre: Plan, texto: "We review the engineering from an execution standpoint and define the construction strategy." }
    - { letra: C, nombre: Procure, texto: "Procurement of critical equipment and materials, synchronized with the site." }
    - { letra: D, nombre: Build, texto: "Integrated work fronts, real-time progress and non-negotiable safety." }
    - { letra: E, nombre: Deliver ready to operate, texto: "Testing, commissioning and a clean start-up." }
  opticas:
    - { id: comercial, nombre: Business, texto: "The client, from bid to close-out" }
    - { id: procura, nombre: Procurement, texto: "What we buy and when it arrives" }
    - { id: hse, nombre: HSE and quality, texto: "Safety, environment and quality" }
    - { id: tic, nombre: IT, texto: "The tools that connect it all" }
  piezas:
    - { id: oferta, optica: comercial, etapa: A, titulo: Prequalification and bid, usa: [Zoho CRM, Opus], boton: { texto: Request a quote, ruta: contacto }, texto: "We handle the client's prequalification, visit the site and prepare the technical and commercial bid with the team that will execute the work." }
    - { id: go-no-go, optica: comercial, etapa: B, tipo: decision, titulo: Go/No-Go committee, texto: "Before we commit, Management, Operations, Procurement and HSE review risk, schedule and capacity. Every project is decided in committee: if we cannot deliver it, we do not bid." }
    - { id: responsable, optica: comercial, etapa: D, titulo: A single point of responsibility, usa: [Procore, Microsoft 365], texto: "One project manager is accountable for procurement and construction. The client sees progress, drawings and reports on the same platform the site uses." }
    - { id: cierre, optica: comercial, etapa: E, titulo: Close-out and lessons learned, texto: "We hand over the dossier, close out the contract and carry the lessons learned into the next bid. Many clients choose us again." }
    - { id: presupuesto, optica: procura, etapa: A, titulo: Cost estimate, usa: [Opus], texto: "We estimate cost with unit price analysis and real supplier quotes, so we bid only what can actually be delivered." }
    - { id: plan-compras, optica: procura, etapa: B, titulo: Procurement plan, texto: "We manage the procurement of critical equipment and materials, synchronized with the construction schedule: long-lead items are bought first." }
    - { id: compras, optica: procura, etapa: C, titulo: Purchasing and expediting, contenido: compras, usa: [Libra], boton: { texto: Register your company, ruta: proveedores }, texto: "Our suppliers and subcontractors are part of every clean start-up. We buy in five categories and track every order until it reaches the site." }
    - { id: logistica, optica: procura, etapa: D, titulo: Site logistics, usa: [Libra], texto: "Transport, receiving and storage on site, so every work front has what it needs on the day it needs it." }
    - { id: politica, optica: hse, etapa: B, titulo: IMS policy, contenido: politica }
    - { id: socios, optica: hse, etapa: C, titulo: Aligned suppliers, texto: "We choose business partners aligned with our policy: the same quality, safety and environmental standard we require on site, with long-term relationships and clear rules." }
    - { id: reglas, optica: hse, etapa: D, titulo: Golden Rules, contenido: reglas, texto: "Ten mandatory rules on every work front." }
    - { id: piensa, optica: hse, etapa: D, titulo: PIENSA®, contenido: piensa }
    - { id: indicadores, optica: hse, etapa: E, titulo: Safety indicators, contenido: indicadores, texto: "Safety is measured. These are the results of our safety culture program." }
    - { id: zoho, optica: tic, etapa: A, titulo: Zoho CRM, contenido: herramienta, herramienta: Zoho CRM }
    - { id: opus, optica: tic, etapa: B, titulo: Opus, contenido: herramienta, herramienta: Opus }
    - { id: libra, optica: tic, etapa: C, titulo: Libra ERP, contenido: herramienta, herramienta: Libra }
    - { id: procore, optica: tic, etapa: D, hasta: E, titulo: Procore, contenido: herramienta, herramienta: Procore }
    - { id: m365, optica: tic, etapa: A, hasta: E, tipo: transversal, titulo: "Microsoft 365 · Outlook, Teams, SharePoint and OneDrive", contenido: herramienta, herramienta: Microsoft 365 }
  certificaciones: { titulo: ISO certifications, texto: "A single integrated management system, certified by SGS for quality, environment and occupational health and safety.", rotulo: Certified by SGS }
bloques:
  modelo: { titulo: "Procurement and construction, integrated", linea: and ready to operate, lead: "This is how a project moves at HL, from bid to start-up. Choose a view to follow its path, or tap any piece to see how we do it." }
---

<!-- Traducción de hse.es.md. Las certificaciones salen de su colección. -->
