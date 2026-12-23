// Single source of truth: every text of the site in both languages, the CV facts
// the assistant may use, and the technologies it knows how to classify.
// tools/build.js renders the pages from here; the assistant loads it on demand.
export const LINKS = { mail: 'ana.izaguirrematamoros@gmail.com', in: 'https://www.linkedin.com/in/ana-izaguirre/', gh: 'https://github.com/ana-izaguirre',
  cv: { es: '/Ana-Izaguirre-CV-ES.pdf', en: '/Ana-Izaguirre-CV-EN.pdf' } };

export const UI = {
 es: {
  title: 'Ana Izaguirre, ingeniera backend y full stack en Zaragoza', desc: 'Ingeniera backend y full stack con más de 8 años en producción: Node.js, TypeScript, GraphQL, AWS y React. En Zaragoza, híbrido o remoto. Disponible ya.', away: '👋 ¿Hablamos de tu vacante?', og_alt: 'Ana Izaguirre, ingeniera backend y full stack. Una mente curiosa.', job: 'Ingeniera backend y full stack',
  daily: 'En el día a día', dailyp: 'Desarrollo asistido por IA con Claude Code y OpenCode.', fail_mail: 'Escríbeme', fail_or: 'o búscame en', nf_t: 'Esta página no existe', nf_p: 'Puede que el enlace sea antiguo.', nf_a: 'Ir al inicio',
  edu_t: 'Formación', edu: 'Máster en Computación de Altas Prestaciones, Universidade da Coruña (terminado en septiembre de 2026). Licenciatura en Ciencias de la Computación, UNAH (2010–2015).', lng_t: 'Idiomas', lng: 'Español nativo. Inglés profesional: más de 6 años con equipos de ingeniería de Estados Unidos. Portugués básico.', cvd_t: 'CV en PDF', cvd: 'Puedes descargar mi CV en PDF. Si la descarga falla, escríbeme y te lo envío.', cvd_a: 'Descargar CV',
  h1a: 'Una mente curiosa.', h1b: 'Construyo sistemas.', h1c: 'Exploro lo que viene.',
  skip: 'Saltar al contenido principal', nav_exp: 'Trayectoria', nav_proj: 'Proyectos', nav_about: 'Sobre mí', nav_contact: 'Contacto', nav_main: 'Principal', nav_quick: 'Saltos rápidos',
  chip_exp: 'Experiencia', chip_skills: 'Skills', tldr: 'Resumen 30s', theme: 'Cambiar entre tema claro y oscuro', lang: 'ES / EN: switch to English', cv_label: 'CV: descargar en PDF', menu: 'Abrir menú', menu_t: 'Menú', close: 'Cerrar', theme_t: 'Tema claro u oscuro',
  eyebrow: 'BACKEND & FULL STACK ENGINEER', sub: 'Construyo la parte que no se ve: servicios que siguen funcionando cuando nadie los está mirando.',
  av_place: 'Zaragoza (remoto / híbrido)', av_now: 'Disponible ya', talk: 'Hablemos', see_proj: 'Ver proyectos',
  portrait: 'Retrato ilustrado de Ana Izaguirre: pelo largo oscuro, gafas redondas y chaqueta vaquera',
  sign_tip: 'De Honduras a Zaragoza: 8+ años construyendo sistemas en remoto y presencial. Disponible para mi próximo reto.', sign_link: 'Ver mi LinkedIn',
  exp_h: 'Trayectoria', exp_p: 'Sistemas en producción, de 2015 a 2025. Abre cada etapa para ver qué decidí y qué cambió.', ctx: 'Contexto', dec: 'Decisión', res: 'Resultado',
  proj_h: 'Proyectos', proj_p: 'Prototipos propios donde pruebo ideas. No tienen clientes ni tráfico real, y lo digo en cada uno.', lab: 'PoC / Lab', problem: 'Problema', learn: 'Aprendizaje', repo: 'Repositorio', demo: 'Demo',
  sk_h: 'Skills', sk_p: 'Con qué trabajo y hacia dónde voy.', tab_be: 'Backend', tab_cl: 'Cloud & DB', tab_fe: 'Frontend', tab_ai: 'IA & Tools',
  st1: 'Consolidado', st1p: 'Node.js, TypeScript, GraphQL, AWS y sistemas en producción.', st2: 'En camino, aprendiendo ahora', st2p: 'Python, APIs de LLMs e IA aplicada.', st3: 'Siguiente paso', st3p: 'Automatizaciones avanzadas, agentes y experimentos en el Lab.',
  ms: 'Del máster', msp: 'C++, CUDA, MPI y paralelismo. Nociones de Spark y MapReduce.', fit_m: 'Lo aprendí en el máster', home: 'Inicio', up: 'Volver arriba',
  ab_h: 'Sobre mí', ab_p: 'Me gusta entender cómo funcionan las cosas por dentro. Llevo más de 8 años en backend y full stack, dos de ellos guiando equipos. Sigo aportando desde esa base mientras crezco hacia Python e IA aplicada.',
  facts: ['De Honduras', 'Viviendo en Zaragoza', 'Karateka', 'Aprendiendo siempre'], ab_gap: 'Desde 2025: pausa por crianza, prototipos propios y el Máster en Computación de Altas Prestaciones, terminado en septiembre de 2026.', ab_gap_l: 'Ver los prototipos',
  ct_h: 'Hablemos', ct_p: 'Busco un puesto indefinido como ingeniera backend o full stack: híbrido en Zaragoza o remoto. Puedo incorporarme ya.', copy: 'Copiar email', copied: '¡Copiado!', copy_fail: 'No se pudo copiar. Selecciona el email y cópialo a mano.', newtab: '(se abre en otra pestaña)',
  foot: 'Hecha a mano, sin frameworks ni cookies.', analytics: 'Cloudflare mide las visitas de forma agregada: recibe la dirección IP con cada petición y declara que no la guarda.', analytics_a: 'Privacidad de Cloudflare', motion_off: 'Apagar luces', motion_on: 'Encender luces',
  t_role: 'Busca', t_role_v: 'Backend o full stack, indefinido', t_years: 'Experiencia', t_years_v: '8+ años en producción', t_stack: 'Stack', t_stack_v: 'Node.js, TypeScript, GraphQL, AWS, React', t_cos: 'Empresas', t_cos_v: 'Allergan Data Labs (AbbVie), Intel, AutoFi, Laureate Education', t_ops: 'Producción', t_ops_v: 'Guardias on-call y observabilidad con Datadog', t_av: 'Disponible', t_av_v: 'Ya. Zaragoza (híbrido) o remoto', t_lang: 'Idiomas', t_lang_v: 'Español nativo, inglés profesional', t_grow: 'Creciendo hacia', t_grow_v: 'Python e IA aplicada', dl: 'Descargar CV', dl_fail: '¿No se descarga?', 
  c_open: 'Preguntar al CV', c_t: 'Asistente de mi CV', c_note: 'Busca en mi CV dentro de tu navegador; no inventa texto. Es parte de mi camino con IA aplicada.', c_clear: 'Limpiar chat', c_hi: 'Hola. Pregúntame por mi experiencia, mis proyectos o mis skills. También puedes pegar una vacante y te digo con honestidad cuánto encajo.',
  c_ph: 'Escribe una pregunta', c_ph_fit: 'Pega la vacante', c_send: 'Enviar', c_mic: 'Dictar pregunta', c_mic_stop: 'Detener dictado', c_listen: 'Escuchar respuesta', c_stop: 'Detener lectura', c_filters: 'Buscar en', f_all: 'Todo el CV', f_exp: 'Experiencia', f_proj: 'Proyectos', f_skills: 'Skills', c_log: 'Conversación', c_you: 'Tú: ', c_cv: 'Asistente: ', c_sug: 'Preguntas sugeridas',
  none: 'No tengo ese dato en el CV, pero puedes preguntarle directamente a Ana.', absent: (x) => `${x} no aparece en mi CV, así que no voy a decir que lo domino. Puedes preguntarle directamente a Ana.`, go: 'Ver en la web', write: 'Escribir a Ana',
  fit_ask: 'Pega el texto de la vacante. El análisis se hace en tu navegador y la oferta no se envía a ningún sitio. Máximo 6.000 caracteres.', fit_long: (n) => `El texto tiene ${n} caracteres y el máximo es 6.000. Pega solo los requisitos.`, fit_none: 'No reconozco tecnologías concretas en ese texto. Pega la parte de requisitos o escríbele a Ana.',
  fit_hi: 'Encaje alto en lo que reconozco.', fit_mid: 'Encaje parcial en lo que reconozco.', fit_lo: 'Encaje bajo en lo que reconozco.', fit_s: 'Con experiencia en producción', fit_b: 'Lo he usado, no es mi nivel fuerte hoy', fit_l: 'Aprendiendo ahora', fit_n: 'No está en mi CV', fit_end: 'Solo comparo tecnologías. Lo demás, mejor hablarlo.',
  mic_priv: 'Al dictar, algunos navegadores envían el audio a su proveedor para transcribirlo.', mic_on: 'Escuchando…', mic_no: 'Este navegador no permite dictar. Escribe tu pregunta.', mic_denied: 'No hay permiso para usar el micrófono. Actívalo en el navegador o escribe tu pregunta.', mic_lang: 'Este dispositivo no puede dictar en español. Escribe tu pregunta.', mic_quiet: 'No se oyó nada. Vuelve a intentarlo.', mic_net: 'El dictado necesita conexión y ahora no responde. Escribe tu pregunta.', mic_busy: 'No se puede usar el micrófono ahora. Puede que otra aplicación lo tenga ocupado.', tts_no: 'Este dispositivo no tiene una voz disponible para leer la respuesta.',
 },
 en: {
  title: 'Ana Izaguirre, backend and full stack engineer in Zaragoza', desc: 'Backend and full stack engineer with 8+ years in production: Node.js, TypeScript, GraphQL, AWS and React. Based in Zaragoza, hybrid or remote. Available now.', away: '👋 Shall we talk about your role?', og_alt: 'Ana Izaguirre, backend and full stack engineer. A curious mind.', job: 'Backend and full stack engineer',
  daily: 'Day to day', dailyp: 'AI-assisted development with Claude Code and OpenCode.', fail_mail: 'Email me', fail_or: 'or find me on', nf_t: 'This page doesn’t exist', nf_p: 'The link may be old.', nf_a: 'Go to the home page',
  edu_t: 'Education', edu: 'Master’s in High Performance Computing, Universidade da Coruña (completed in September 2026). Bachelor’s in Computer Science, UNAH (2010–2015).', lng_t: 'Languages', lng: 'Native Spanish. Professional English: 6+ years with US engineering teams. Basic Portuguese.', cvd_t: 'CV as PDF', cvd: 'You can download my CV as a PDF. If the download fails, email me and I’ll send it.', cvd_a: 'Download CV',
  h1a: 'A curious mind.', h1b: 'Building systems.', h1c: 'Exploring what’s next.',
  skip: 'Skip to main content', nav_exp: 'Journey', nav_proj: 'Projects', nav_about: 'About me', nav_contact: 'Contact', nav_main: 'Main', nav_quick: 'Quick jumps',
  chip_exp: 'Experience', chip_skills: 'Skills', tldr: '30s summary', theme: 'Switch between light and dark theme', lang: 'ES / EN: cambiar a español', cv_label: 'CV: download as PDF', menu: 'Open menu', menu_t: 'Menu', close: 'Close', theme_t: 'Light or dark theme',
  eyebrow: 'BACKEND & FULL STACK ENGINEER', sub: 'I build the part you don’t see: services that keep working when nobody is watching.',
  av_place: 'Zaragoza (remote / hybrid)', av_now: 'Available now', talk: 'Let’s talk', see_proj: 'See projects',
  portrait: 'Illustrated portrait of Ana Izaguirre: long dark hair, round glasses and a denim jacket',
  sign_tip: 'From Honduras to Zaragoza: 8+ years building systems, remote and on site. Ready for my next challenge.', sign_link: 'See my LinkedIn',
  exp_h: 'Journey', exp_p: 'Production systems, 2015 to 2025. Open each stage to see what I decided and what changed.', ctx: 'Context', dec: 'Decision', res: 'Result',
  proj_h: 'Projects', proj_p: 'My own prototypes, where I try ideas out. They have no customers or real traffic, and each one says so.', lab: 'PoC / Lab', problem: 'Problem', learn: 'Learning', repo: 'Repository', demo: 'Demo',
  sk_h: 'Skills', sk_p: 'What I work with and where I’m heading.', tab_be: 'Backend', tab_cl: 'Cloud & DB', tab_fe: 'Frontend', tab_ai: 'AI & Tools',
  st1: 'Solid', st1p: 'Node.js, TypeScript, GraphQL, AWS and production systems.', st2: 'On the way, learning now', st2p: 'Python, LLM APIs and applied AI.', st3: 'Next step', st3p: 'Advanced automation, agents and Lab experiments.',
  ms: 'From my Master’s', msp: 'C++, CUDA, MPI and parallelism. Basics of Spark and MapReduce.', fit_m: 'Learned in my Master’s', home: 'Home', up: 'Back to top',
  ab_h: 'About me', ab_p: 'I like to understand how things work on the inside. I have 8+ years in backend and full stack, two of them guiding teams. I keep contributing from that base while I grow into Python and applied AI.',
  facts: ['From Honduras', 'Living in Zaragoza', 'Karateka', 'Always learning'], ab_gap: 'Since 2025: a parenting break, my own prototypes and a Master’s in High Performance Computing, completed in September 2026.', ab_gap_l: 'See the prototypes',
  ct_h: 'Let’s talk', ct_p: 'I’m looking for a permanent role as a backend or full stack engineer: hybrid in Zaragoza or remote. I can start now.', copy: 'Copy email', copied: 'Copied!', copy_fail: 'Couldn’t copy. Select the email and copy it by hand.', newtab: '(opens in a new tab)',
  foot: 'Made by hand, with no frameworks or cookies.', analytics: 'Cloudflare measures visits in aggregate: it receives the IP address with each request and states that it does not keep it.', analytics_a: 'Cloudflare privacy policy', motion_off: 'Lights off', motion_on: 'Lights on',
  t_role: 'Looking for', t_role_v: 'Backend or full stack, permanent', t_years: 'Experience', t_years_v: '8+ years in production', t_stack: 'Stack', t_stack_v: 'Node.js, TypeScript, GraphQL, AWS, React', t_cos: 'Companies', t_cos_v: 'Allergan Data Labs (AbbVie), Intel, AutoFi, Laureate Education', t_ops: 'Production', t_ops_v: 'On-call rotations and observability with Datadog', t_av: 'Available', t_av_v: 'Now. Zaragoza (hybrid) or remote', t_lang: 'Languages', t_lang_v: 'Native Spanish, professional English', t_grow: 'Growing into', t_grow_v: 'Python and applied AI', dl: 'Download CV', dl_fail: 'Download not working?',
  c_open: 'Ask my CV', c_t: 'My CV assistant', c_note: 'Searches my CV inside your browser; it never makes text up. Part of my path into applied AI.', c_clear: 'Clear chat', c_hi: 'Hi. Ask me about my experience, projects or skills. You can also paste a job post and I’ll tell you honestly how well I fit.',
  c_ph: 'Type a question', c_ph_fit: 'Paste the job post', c_send: 'Send', c_mic: 'Dictate question', c_mic_stop: 'Stop dictation', c_listen: 'Listen to answer', c_stop: 'Stop reading', c_filters: 'Search in', f_all: 'Whole CV', f_exp: 'Experience', f_proj: 'Projects', f_skills: 'Skills', c_log: 'Conversation', c_you: 'You: ', c_cv: 'Assistant: ', c_sug: 'Suggested questions',
  none: 'That isn’t in my CV, but you can ask Ana directly.', absent: (x) => `${x} isn’t in my CV, so I won’t claim it. You can ask Ana directly.`, go: 'See it on the page', write: 'Email Ana',
  fit_ask: 'Paste the job post. The analysis runs in your browser and the post isn’t sent anywhere. 6,000 characters at most.', fit_long: (n) => `That text has ${n} characters and the limit is 6,000. Paste only the requirements.`, fit_none: 'I don’t recognise specific technologies in that text. Paste the requirements or email Ana.',
  fit_hi: 'High fit on what I recognise.', fit_mid: 'Partial fit on what I recognise.', fit_lo: 'Low fit on what I recognise.', fit_s: 'Production experience', fit_b: 'I’ve used it, not a strength today', fit_l: 'Learning now', fit_n: 'Not in my CV', fit_end: 'I only compare technologies. The rest is better discussed.',
  mic_priv: 'When you dictate, some browsers send the audio to their provider for transcription.', mic_on: 'Listening…', mic_no: 'This browser doesn’t support dictation. Type your question.', mic_denied: 'Microphone permission is off. Turn it on in the browser or type your question.', mic_lang: 'This device can’t take dictation in English. Type your question.', mic_quiet: 'Nothing was heard. Try again.', mic_net: 'Dictation needs a connection and isn’t responding. Type your question.', mic_busy: 'The microphone can’t be used right now. Another app may be using it.', tts_no: 'This device has no voice available to read the answer.',
 } };

export const JOBS = [
 { id: 'allergan', y: '2024–2025', co: 'Allergan Data Labs (AbbVie)', role: 'Senior Backend Engineer', tags: ['Node.js', 'TypeScript', 'GraphQL', 'SNS, SQS, Lambda', 'Snowflake', 'Datadog'],
  es: ['Correo a gran volumen para clínicas, con colas y eventos en AWS.', [
   ['La plataforma de marketing de clínicas enviaba correo a gran volumen.', 'Arquitectura orientada a eventos con SNS, SQS y Lambda.', 'El envío quedó desacoplado, detrás de colas.'],
   ['Cada clínica nueva necesitaba una configuración inicial.', 'Endpoint batch con permisos por rol multi-tenant.', 'Configuración inicial automatizada.'],
   ['El servicio tenía que responder también fuera de horario.', 'Guardias on-call, con observabilidad y monitorización en Datadog.', 'Responsabilidad directa sobre la salud del sistema en producción.']]],
  en: ['High-volume email for clinics, with queues and events on AWS.', [
   ['The clinic marketing platform sent email at high volume.', 'Event-driven architecture with SNS, SQS and Lambda.', 'Sending was decoupled, behind queues.'],
   ['Every new clinic needed an initial setup.', 'Batch endpoint with multi-tenant, role-based permissions.', 'Initial setup automated.'],
   ['The service had to respond outside office hours too.', 'On-call rotations, with observability and monitoring in Datadog.', 'Direct responsibility for the health of the system in production.']]] },
 { id: 'intel', y: '2021–2024', co: 'Intel', role: 'Software Engineer', tags: ['Angular', 'Node.js', 'Docker', 'Kubernetes', 'GitHub Actions', 'Cypress', 'SonarQube'],
  es: ['CI/CD del equipo y mentoría en una plataforma interna de ingeniería.', [
   ['Plataforma interna full stack con Angular y Node.js.', 'CI/CD con Docker, GitHub Actions y Kubernetes.', 'Lideré el CI/CD del equipo.'],
   ['Se incorporaban ingenieros nuevos.', 'Mentoría, code review, SonarQube y pruebas con Cypress.', 'Incorporación acompañada y pruebas automatizadas.']]],
  en: ['Team CI/CD and mentoring on an internal engineering platform.', [
   ['Internal full stack platform with Angular and Node.js.', 'CI/CD with Docker, GitHub Actions and Kubernetes.', 'I led the team’s CI/CD.'],
   ['New engineers were joining.', 'Mentoring, code review, SonarQube and Cypress tests.', 'Guided onboarding and automated tests.']]] },
 { id: 'autofi', y: '2020–2021', co: 'AutoFi (Proximity)', role: 'Senior Software Engineer', tags: ['GraphQL', 'Apollo', 'TypeScript', 'RabbitMQ', 'Jest', 'SonarQube'],
  es: ['Servicios GraphQL para los flujos de financiación; ascenso a Senior.', [
   ['Los flujos de financiación dependían de varios servicios.', 'GraphQL con Apollo Server y mensajería asíncrona con RabbitMQ.', 'Rutas críticas cubiertas con Jest y calidad revisada con SonarQube.']]],
  en: ['GraphQL services for the financing flows; promoted to Senior.', [
   ['The financing flows relied on several services.', 'GraphQL with Apollo Server and asynchronous messaging with RabbitMQ.', 'Critical paths covered by Jest, with quality checked in SonarQube.']]] },
 { id: 'laureate', y: '2018–2020', co: 'Laureate Education', role: 'Web Software Engineer', tags: ['Lambda, S3, DynamoDB', 'Rekognition', 'Java EE', 'MongoDB'],
  es: ['Verificación de identidad para exámenes remotos.', [
   ['Había que comprobar quién hacía cada examen a distancia.', 'AWS Rekognition sobre arquitectura serverless: Lambda, S3 y DynamoDB.', 'Verificación de identidad integrada en la plataforma, además de integraciones con Blackboard.']]],
  en: ['Identity verification for remote exams.', [
   ['We had to check who was taking each remote exam.', 'AWS Rekognition on a serverless architecture: Lambda, S3 and DynamoDB.', 'Identity verification built into the platform, plus Blackboard integrations.']]] },
 { id: 'agile', y: '2015–2018', co: 'Agile Solutions', role: 'Software Engineer, QA, ABAP', tags: ['Node.js', 'SAP HANA', 'SAP UI5', 'Selenium', 'JMeter'],
  es: ['Servicios Node.js para la plataforma fiscal TIMP.', [
   ['TIMP trabajaba sobre datos en SAP HANA.', 'Servicios en Node.js y front ends en SAP UI5.', 'Antes, pruebas automatizadas en Java y Selenium, y escenarios de carga en JMeter.']]],
  en: ['Node.js services for the TIMP tax platform.', [
   ['TIMP worked on data held in SAP HANA.', 'Services in Node.js and front ends in SAP UI5.', 'Before that, automated tests in Java and Selenium, and JMeter load scenarios.']]] },
 { id: 'infop', y: '2015', co: 'INFOP', role: 'Software Developer', tags: ['C#', 'PHP', 'JSP', 'MySQL'],
  es: ['Plataformas de e-learning, incluida la videoconferencia.', [
   ['La formación se daba también en línea.', 'Desarrollo full stack con C#, PHP, JSP y MySQL sobre Linux.', 'Videoconferencia dentro de la plataforma.']]],
  en: ['E-learning platforms, including videoconferencing.', [
   ['Training was also delivered online.', 'Full stack development with C#, PHP, JSP and MySQL on Linux.', 'Videoconferencing inside the platform.']]] },
];

export const PROJECTS = [
 { id: 'trainer-flow', repo: LINKS.gh + '/trainer-flow', tags: ['TypeScript', 'Supabase', 'Gemini'],
  es: { p: 'Una rutina mal adaptada por la IA puede lesionar a alguien.', d: 'La IA propone; solo el entrenador aprueba. No existe otro camino al cliente.', l: 'El producto funciona sin IA, y una prueba E2E lo comprueba.', ev: '100 % de cobertura exigida en los módulos críticos', t: 'Con Telegram como única interfaz, toda la autorización vive en el core. Por eso se prueba al 100 %.' },
  en: { p: 'A badly adapted AI workout can injure someone.', d: 'AI proposes; only the trainer approves. There is no other path to the client.', l: 'The product works without AI, and an E2E test proves it.', ev: '100% coverage required on critical modules', t: 'With Telegram as the only interface, all authorization lives in the core. That is why it is tested to 100%.' } },
 { id: 'mcp-docs-search', repo: LINKS.gh + '/mcp-docs-search', tags: ['Python', 'SQLite FTS5', 'MCP'],
  es: { p: 'Un agente de código no conoce la documentación de tu sistema.', d: 'Búsqueda por palabras con SQLite, sin base vectorial ni infraestructura.', l: 'Medir con preguntas honestas: recall@3 de 0,44, publicado tal cual.', ev: '50 preguntas de evaluación', t: 'Falla cuando la pregunta usa palabras distintas a las del documento. El límite está publicado.' },
  en: { p: 'A coding agent doesn’t know your system’s documentation.', d: 'Keyword search with SQLite, no vector database or infrastructure.', l: 'Measuring with honest questions: recall@3 of 0.44, published as is.', ev: '50 evaluation questions', t: 'It misses when the question uses different words from the document. The limit is published.' } },
 { id: 'latino-migra', repo: LINKS.gh + '/latino-migra', demo: 'https://latino-migra.vercel.app', tags: ['React', 'TypeScript', 'Firestore'],
  es: { p: 'Quien migra necesita becas y guías con su fuente oficial, en español.', d: 'Un proxy mínimo guarda la clave de la IA fuera del navegador.', l: 'Ningún fallo silencioso: un respaldo escondió una función rota.', ev: '65 % de cobertura, que solo puede subir', t: 'Sin validación en servidor, las reglas de Firestore cargan con toda la seguridad.' },
  en: { p: 'People who migrate need scholarships and guides with official sources, in Spanish.', d: 'A minimal proxy keeps the AI key out of the browser.', l: 'No silent failures: a fallback once hid a broken feature.', ev: '65% coverage that can only go up', t: 'With no server-side validation, Firestore rules carry all the security.' } },
];

export const SKILLS = { be: ['Node.js', 'TypeScript', 'Express', 'REST', 'GraphQL (Apollo)', 'SNS, SQS', 'RabbitMQ', 'SonarQube'], cl: ['AWS Lambda', 'S3', 'DynamoDB', 'Docker', 'Kubernetes', 'GitHub Actions', 'Datadog', 'PostgreSQL', 'MongoDB', 'Snowflake'], fe: ['React', 'Angular', 'Jest', 'Cypress'] };

export const CHIPS = [
 { k: 'fit', es: '¿Encajo en tu vacante?', en: 'Do I fit your role?' },
 { k: 'learn', es: '¿Qué estás aprendiendo ahora?', en: 'What are you learning now?', to: 'skills',
   a: { es: 'Python, APIs de LLMs e IA aplicada, sobre mi base de Node.js, TypeScript y AWS. Lo practico en proyectos Lab como mcp-docs-search. Todavía no es experiencia de producción.', en: 'Python, LLM APIs and applied AI, on top of my Node.js, TypeScript and AWS base. I practise in Lab projects such as mcp-docs-search. It isn’t production experience yet.' } },
 { k: 'oncall', es: '¿Has hecho guardias on-call?', en: 'Have you been on call?', to: 'allergan',
   a: { es: 'Sí. En Allergan Data Labs hice guardias on-call, con observabilidad y monitorización en Datadog.', en: 'Yes. At Allergan Data Labs I was on call, with observability and monitoring in Datadog.' } },
 { k: 'lead', es: '¿Has guiado equipos?', en: 'Have you led teams?', to: 'intel',
   a: { es: 'Sí, dos años. En Intel lideré el CI/CD del equipo, con mentoría e incorporación de ingenieros nuevos.', en: 'Yes, for two years. At Intel I led the team’s CI/CD, with mentoring and onboarding of new engineers.' } },
];

// What recruiters ask most, answered directly: a word search cannot tell
// "where do you live" from any other "live". Checked before searching.
export const FACTS = [
 { ask: /d[oó]nde (vives|est[aá]s|resides)|ubicaci[oó]n|where (do you live|are you)|your location/i, to: 'about', es: 'Vivo en Zaragoza. Busco trabajo híbrido aquí o en remoto.', en: 'I live in Zaragoza, Spain. I’m looking for hybrid work here, or remote.' },
 { ask: /cu[aá]ndo (puedes|podr[ií]as)|incorporar(te|se)|incorporaci[oó]n|disponib|when (can|could) you|start date|notice period|availab/i, to: 'contact', es: 'Estoy disponible ya: puedo incorporarme de inmediato.', en: 'I’m available now and can start immediately.' },
 { ask: /(tu|your) (e-?mail|correo|contacto|linkedin)|contactar|contact(arte| you)|reach you/i, to: 'contact', es: `Mi email es ${LINKS.mail}. También estoy en LinkedIn y GitHub.`, en: `My email is ${LINKS.mail}. I’m also on LinkedIn and GitHub.` },
 { ask: /certific|certified/i, to: 'about', es: 'En mi CV no figura ninguna certificación. Mi formación es un máster y una licenciatura en computación.', en: 'My CV lists no certifications. My education is a master’s and a bachelor’s in computing.' },
 { ask: /\bpython\b/i, to: 'skills', es: 'Estoy aprendiendo Python ahora, con proyectos Lab como mcp-docs-search. No es experiencia de producción ni nivel senior.', en: 'I’m learning Python now, through Lab projects such as mcp-docs-search. It isn’t production experience or a senior skill.' },
 { ask: /bases? de datos|databases?|\b(no)?sql\b/i, to: 'skills', es: 'He trabajado con PostgreSQL, MongoDB y DynamoDB, y con Snowflake para reportes.', en: 'I’ve worked with PostgreSQL, MongoDB and DynamoDB, and with Snowflake for reporting.' },
];

// s: production, b: used in the past or lightly, l: learning now, m: Master's, n: not in the CV.
export const TERMS = [
 [/\bnode(\.?js)?\b/i, 'Node.js', 's'], [/\btypescript\b/i, 'TypeScript', 's'], [/\bjavascript\b/i, 'JavaScript', 's'], [/\bgraphql\b/i, 'GraphQL', 's'], [/\brest(ful)?\b(?= *(api|\/|,|y|and|\.|$))/im, 'REST', 's'], [/\bexpress\b/i, 'Express', 's'],
 [/\baws\b/i, 'AWS', 's'], [/\blambda\b/i, 'Lambda', 's'], [/\b(sqs|sns)\b/i, 'SNS/SQS', 's'], [/\brabbitmq\b/i, 'RabbitMQ', 's'], [/\bdynamodb\b/i, 'DynamoDB', 's'], [/\bmongo(db)?\b/i, 'MongoDB', 's'], [/\bpostgres(ql)?\b/i, 'PostgreSQL', 's'],
 [/\breact\b(?! native)/i, 'React', 's'], [/\bangular\b/i, 'Angular', 's'], [/\bdocker\b/i, 'Docker', 's'], [/\b(kubernetes|k8s)\b/i, 'Kubernetes', 's'], [/\bgithub actions\b/i, 'GitHub Actions', 's'], [/\bci ?\/ ?cd\b/i, 'CI/CD', 's'], [/\bdatadog\b/i, 'Datadog', 's'], [/\bjest\b/i, 'Jest', 's'], [/\bcypress\b/i, 'Cypress', 's'],
 [/\bjava\b/i, 'Java', 'b'], [/\bphp\b/i, 'PHP', 'b'], [/\bc#/i, 'C#', 'b'], [/\bsnowflake\b/i, 'Snowflake', 'b'], [/\bselenium\b/i, 'Selenium', 'b'], [/\bsap\b/i, 'SAP HANA/UI5', 'b'], [/\bmysql\b/i, 'MySQL', 'b'],
 [/\bc\+\+/i, 'C++', 'm'], [/\bcuda\b/i, 'CUDA', 'm'], [/\bmpi\b/i, 'MPI', 'm'], [/\bspark\b/i, 'Spark (nociones / basics)', 'm'], [/\bmap ?reduce\b/i, 'MapReduce (nociones / basics)', 'm'],
 [/\bpython\b/i, 'Python', 'l'], [/\b(llms?|gemini|openai|generative ai|ia generativa)\b/i, 'LLMs', 'l'], [/\bmcp\b/i, 'MCP', 'l'],
 [/\bGo\b(?= *(,|\/|\.|\)|$))|\bgolang\b/m, 'Go', 'n'], [/\brust\b/i, 'Rust', 'n'], [/\bruby\b/i, 'Ruby', 'n'], [/\bvue(\.?js)?\b/i, 'Vue', 'n'], [/\bkafka\b/i, 'Kafka', 'n'], [/\bterraform\b/i, 'Terraform', 'n'], [/\bazure\b/i, 'Azure', 'n'], [/\b(gcp|google cloud)\b/i, 'GCP', 'n'], [/\bsalesforce\b/i, 'Salesforce', 'n'], [/\bcrm\b/i, 'CRM', 'n'], [/\berp\b/i, 'ERP', 'n'], [/\bfirebird\b/i, 'Firebird', 'n'], [/\bodoo\b/i, 'Odoo', 'n'], [/\.net\b/i, '.NET', 'n'], [/\bspring\b/i, 'Spring', 'n'], [/\bdjango\b/i, 'Django', 'n'], [/\bfastapi\b/i, 'FastAPI', 'n'], [/\blaravel\b/i, 'Laravel', 'n'], [/\bkotlin\b/i, 'Kotlin', 'n'], [/\breact native\b/i, 'React Native', 'n'], [/\b(machine learning|pytorch|tensorflow)\b/i, 'Machine learning', 'n'], [/\brag\b/i, 'RAG', 'n'], [/\bcertificaci[oó]n(es)?\b|\bcertifi(ed|cations?)\b/i, 'Certificación / Certification', 'n'],
 [/\bsonarqube\b/i, 'SonarQube', 's'],
];
