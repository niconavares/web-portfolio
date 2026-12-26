// Textos de la portada. Las cifras del servidor trampa salen del informe de SOCEmpire
// (github.com/niconavares/Proyecto-Final-Bootcamp-KEEPCODING). No inventar datos.
import type { L10n } from './site';

/** Un punto en pantalla = 100 ataques. La suma de `bars` es el total que se enseña. */
export const DOT = 100;

export const bars: { n: number; label: L10n; tech: string }[] = [
  { n: 465000, label: { es: 'Entrar adivinando la contraseña', en: 'Guessing the password' }, tech: 'Cowrie · SSH/Telnet' },
  { n: 457000, label: { es: 'Probar puertas al azar', en: 'Trying doors at random' }, tech: 'Honeytrap' },
  { n: 123000, label: { es: 'Carpetas compartidas y bases de datos', en: 'Shared folders and databases' }, tech: 'Dionaea · SMB, MySQL' },
  { n: 75000, label: { es: 'Manejar el ordenador a distancia', en: 'Taking remote control' }, tech: 'Heralding · VNC' },
  { n: 12000, label: { es: 'Fallos en páginas web', en: 'Flaws in websites' }, tech: 'H0neytr4p · HTTP' },
];
export const totalAttacks = bars.reduce((s, b) => s + b.n, 0);

export const stage = {
  hero: {
    title: [
      { es: 'He visto un millón de ataques.', en: 'I’ve seen a million attacks.' },
      { es: 'Sé lo que buscan.', en: 'I know what they want.' },
    ] as L10n[],
    lead: {
      es: 'Soy Nicolás Navares, analista de ciberseguridad en Tenerife. Reviso la web, el correo y la red de tu empresa para cerrar las puertas antes de que alguien las pruebe.',
      en: 'I’m Nicolás Navares, a cybersecurity analyst in Tenerife. I check your company’s website, email and network to shut the doors before someone tries them.',
    } as L10n,
    ctaCheck: { es: 'Comprobar mi web gratis', en: 'Check my website for free' } as L10n,
    ctaHire: { es: 'Busco un analista SOC', en: 'I’m hiring a SOC analyst' } as L10n,
    hint: { es: 'Baja: cada punto son 100 de esos ataques', en: 'Scroll: each dot is 100 of those attacks' } as L10n,
    alt: { es: 'Retrato de Nicolás Navares', en: 'Portrait of Nicolás Navares' } as L10n,
  },
  alone: {
    title: { es: 'Dejé un servidor solo en Internet.', en: 'I left a server alone on the Internet.' } as L10n,
    text: {
      es: 'Recién creado, sin anunciarlo y sin nada que robar. El primer ataque tardó menos de 5 minutos.',
      en: 'Brand new, unannounced, nothing worth stealing. The first attack took less than 5 minutes.',
    } as L10n,
  },
  million: {
    title: { es: 'ataques en 16 días.', en: 'attacks in 16 days.' } as L10n,
    text: {
      es: 'En esta pantalla hay 11.320 puntos. Cada uno son 100 ataques.',
      en: 'There are 11,320 dots on this screen. Each one is 100 attacks.',
    } as L10n,
  },
  world: {
    title: { es: 'Llegaban de más de 30 países.', en: 'They came from more than 30 countries.' } as L10n,
    text: {
      es: '13.659 direcciones distintas. Casi todo eran programas automáticos: no miran si eres un banco o una peluquería.',
      en: '13,659 different addresses. Nearly all of it was automated: these programs don’t check whether you’re a bank or a hair salon.',
    } as L10n,
    note: { es: 'Las líneas salen de los diez países con más ataques.', en: 'The lines start from the ten countries with the most attacks.' } as L10n,
  },
  tried: {
    title: { es: 'Esto es lo que probaban.', en: 'This is what they tried.' } as L10n,
  },
  password: {
    key: '123456',
    text: {
      es: 'La contraseña que más probaron para entrar a distancia. Con claves así de simples entraron 85 veces.',
      en: 'The password they tried most to get in remotely. With passwords that simple, they got in 85 times.',
    } as L10n,
  },
  shield: {
    title: { es: 'Tu empresa está en ese mismo Internet.', en: 'Your company is on that same Internet.' } as L10n,
    text: {
      es: 'Mi trabajo es que, cuando lleguen a tu puerta, la encuentren cerrada.',
      en: 'My job is that when they reach your door, they find it shut.',
    } as L10n,
    cta: { es: 'Empezar por mi web', en: 'Start with my website' } as L10n,
  },
  skip: { es: 'Saltar la historia', en: 'Skip the story' } as L10n,
};

export const check = {
  title: { es: '¿Y la puerta de tu empresa?', en: 'What about your company’s door?' } as L10n,
  lead: {
    es: 'Escribe tu web. En menos de un minuto, AuditPro, la herramienta que he construido, te da una nota y te dice qué fallos se ven desde fuera.',
    en: 'Type in your website. In under a minute AuditPro, the tool I built, gives you a grade and tells you which flaws can be seen from outside (in Spanish).',
  } as L10n,
  label: { es: 'La dirección de tu web', en: 'Your website address' } as L10n,
  placeholder: { es: 'tuempresa.es', en: 'yourcompany.com' } as L10n,
  button: { es: 'Comprobar', en: 'Check it' } as L10n,
  error: {
    es: 'Escribe una dirección como tuempresa.es',
    en: 'Type an address like yourcompany.com',
  } as L10n,
  facts: [
    { es: 'Gratis y sin registrarte', en: 'Free, no sign-up' },
    { es: 'Solo mira lo que ya es público', en: 'Only looks at what is already public' },
    { es: 'No cambia nada en tu web', en: 'Changes nothing on your website' },
  ] as L10n[],
  card: {
    tag: { es: 'Ejemplo con una tienda inventada', en: 'Example with a made-up shop' } as L10n,
    domain: 'despensa-ejemplo.test',
    marks: [
      { grade: 'D', label: { es: 'Seguridad', en: 'Security' } as L10n },
      { grade: 'F', label: { es: 'Parte legal', en: 'Legal side' } as L10n },
    ],
    faults: [
      { es: 'Cookies antes de pedir permiso', en: 'Cookies before asking for consent' },
      { es: 'No frena los correos falsos', en: 'Doesn’t stop fake emails' },
      { es: 'Falta el NIF de la empresa', en: 'Company tax ID is missing' },
      { es: 'WordPress sin actualizar', en: 'Outdated WordPress' },
      { es: 'Base de datos abierta a Internet', en: 'Database open to the Internet' },
    ] as L10n[],
    full: {
      es: 'El informe completo añade dónde está cada fallo, por qué importa, qué multa puede caer y cómo se arregla.',
      en: 'The full report adds where each flaw is, why it matters, what fine it could bring and how to fix it.',
    } as L10n,
  },
};

export type Spot = { id: string; title: L10n; text: L10n; tag: string };

export const lens = {
  title: { es: 'Tú ves una tienda. Quien quiere entrar ve esto.', en: 'You see a shop. Someone breaking in sees this.' } as L10n,
  lead: {
    es: 'La tienda es inventada; los fallos son de los que AuditPro busca en cada web.',
    en: 'The shop is made up; the flaws are the ones AuditPro looks for on every website.',
  } as L10n,
  how: {
    mouse: { es: 'Pasa la lupa por encima.', en: 'Move the lens over it.' },
    touch: { es: 'Baja y la lupa te los va enseñando.', en: 'Scroll and the lens shows you each one.' },
  } as { mouse: L10n; touch: L10n },
  spots: [
    {
      id: 'version',
      title: { es: 'El programa de la web es de 2021', en: 'The site software dates from 2021' },
      text: {
        es: 'Los fallos de esa versión están publicados. Para entrar basta con buscarlos.',
        en: 'The flaws in that version are public. Getting in is a matter of looking them up.',
      },
      tag: 'WordPress 5.8',
    },
    {
      id: 'admin',
      title: { es: 'La puerta del dueño, a la vista', en: 'The owner’s door, in plain sight' },
      text: {
        es: 'La página para gestionar la web contesta a cualquiera. Ahí es donde se prueban contraseñas.',
        en: 'The admin page answers anyone. That is where passwords get tried.',
      },
      tag: '/wp-admin',
    },
    {
      id: 'cookies',
      title: { es: 'Rastrea antes de pedir permiso', en: 'Tracks before asking' },
      text: {
        es: 'Google Analytics y el píxel de Meta arrancan solos. La ley permite multarlo con hasta 30.000 €.',
        en: 'Google Analytics and the Meta pixel start on their own. Spanish law allows fines of up to €30,000.',
      },
      tag: '_ga · _fbp',
    },
    {
      id: 'correo',
      title: { es: 'Cualquiera puede escribir en tu nombre', en: 'Anyone can write as you' },
      text: {
        es: 'El dominio no frena los correos falsos. Tus clientes pueden recibir facturas que parecen tuyas.',
        en: 'The domain doesn’t stop forged emails. Your customers can get invoices that look like yours.',
      },
      tag: 'sin DMARC',
    },
    {
      id: 'formulario',
      title: { es: 'Pide datos y no dice para qué', en: 'Collects data without saying why' },
      text: {
        es: 'El formulario recoge nombre y teléfono sin explicar qué se hará con ellos. El RGPD obliga a contarlo.',
        en: 'The form takes a name and phone number without saying what happens to them. GDPR requires it.',
      },
      tag: 'RGPD, art. 13',
    },
    {
      id: 'datos',
      title: { es: 'La base de datos contesta a Internet', en: 'The database answers the Internet' },
      text: {
        es: 'En mi servidor trampa, esa fue una de las puertas más probadas.',
        en: 'On my honeypot, that was one of the doors they tried most.',
      },
      tag: '3306 abierto',
    },
  ] as Spot[],
};

export const services = {
  title: { es: 'Lo que hago por tu empresa', en: 'What I do for your company' } as L10n,
  lead: {
    es: 'Pensado para empresas pequeñas: sin jerga, con prioridades claras y siempre con tu autorización por escrito.',
    en: 'Built for small companies: no jargon, clear priorities, and always with your written authorization.',
  } as L10n,
  items: [
    {
      id: 'diagnostico',
      title: { es: 'Diagnóstico de seguridad', en: 'Security assessment' } as L10n,
      text: {
        es: 'Miro tu web, tu correo y tu red, y te pregunto por las copias de seguridad, las cuentas y los equipos.',
        en: 'I look at your website, email and network, and ask you about backups, accounts and devices.',
      } as L10n,
      gets: { es: 'Un informe en PDF con los riesgos por orden de prioridad.', en: 'A PDF report with the risks in order of priority.' } as L10n,
    },
    {
      id: 'plan',
      title: { es: 'Plan de corrección', en: 'Remediation plan' } as L10n,
      text: {
        es: 'Cada fallo explicado sin tecnicismos: qué pasa si lo dejas, qué va primero y los pasos para arreglarlo.',
        en: 'Every flaw in plain language: what happens if you leave it, what goes first, and the steps to fix it.',
      } as L10n,
      gets: { es: 'Una lista que puede seguir tu informático o tú mismo.', en: 'A list your IT person, or you, can follow.' } as L10n,
    },
    {
      id: 'formacion',
      title: { es: 'Formación antiphishing', en: 'Phishing training' } as L10n,
      text: {
        es: 'Una sesión práctica para tu equipo: cómo se reconoce un correo falso y qué hacer cuando llega uno.',
        en: 'A hands-on session for your team: how to spot a fake email and what to do when one arrives.',
      } as L10n,
      gets: { es: 'Pruébalo ahora: este correo tiene 4 pistas. ¿Las ves?', en: 'Try it now: this email has 4 giveaways. Can you spot them?' } as L10n,
    },
    {
      id: 'seguimiento',
      title: { es: 'Seguimiento', en: 'Follow-up' } as L10n,
      text: {
        es: 'Repito el análisis cada cierto tiempo para comprobar que lo arreglado sigue arreglado y cazar lo nuevo.',
        en: 'I repeat the analysis periodically to confirm that what was fixed stays fixed, and to catch anything new.',
      } as L10n,
      gets: { es: 'Una comparación con la revisión anterior.', en: 'A comparison with the previous check.' } as L10n,
    },
  ],
  getsLabel: { es: 'Lo que te llevas', en: 'What you take away' } as L10n,
  doors: [
    { label: { es: 'Web', en: 'Website' }, open: true },
    { label: { es: 'Correo', en: 'Email' }, open: true },
    { label: { es: 'Red', en: 'Network' }, open: false },
    { label: { es: 'Copias', en: 'Backups' }, open: false },
    { label: { es: 'Cuentas', en: 'Accounts' }, open: true },
    { label: { es: 'Equipos', en: 'Devices' }, open: false },
  ] as { label: L10n; open: boolean }[],
  /** Ejemplo de seguimiento: a = abierto, c = cerrado, n = nuevo, '' = aún no existía. */
  rounds: {
    head: [
      { es: 'Primera', en: 'First' },
      { es: 'Segunda', en: 'Second' },
      { es: 'Tercera', en: 'Third' },
    ] as L10n[],
    rows: [
      { label: { es: 'Base de datos a la vista', en: 'Exposed database' }, cells: ['a', 'c', 'c'] },
      { label: { es: 'WordPress antiguo', en: 'Outdated WordPress' }, cells: ['a', 'c', 'c'] },
      { label: { es: 'Correos falsos', en: 'Forged emails' }, cells: ['a', 'a', 'c'] },
      { label: { es: 'Cookies sin permiso', en: 'Cookies without consent' }, cells: ['a', 'c', 'c'] },
      { label: { es: 'Certificado caducado', en: 'Expired certificate' }, cells: ['', '', 'n'] },
    ] as { label: L10n; cells: string[] }[],
    key: {
      a: { es: 'Abierto', en: 'Open' },
      c: { es: 'Cerrado', en: 'Closed' },
      n: { es: 'Nuevo', en: 'New' },
      '': { es: 'Aún no existía', en: 'Not there yet' },
    } as Record<string, L10n>,
  },
  plan: {
    head: [
      { es: 'Primero', en: 'First' },
      { es: 'Después', en: 'Next' },
      { es: 'Luego', en: 'Later' },
    ] as L10n[],
    rows: [
      { es: 'Cerrar la base de datos a Internet', en: 'Close the database to the Internet' },
      { es: 'Actualizar WordPress', en: 'Update WordPress' },
      { es: 'Frenar los correos falsos (DMARC)', en: 'Stop forged emails (DMARC)' },
      { es: 'Bloquear las cookies hasta que acepten', en: 'Hold cookies until they accept' },
      { es: 'Publicar los datos de la empresa', en: 'Publish the company details' },
      { es: 'Probar la copia de seguridad', en: 'Test the backup' },
    ] as L10n[],
  },
};

export const phishing = {
  from: { es: 'De', en: 'From' } as L10n,
  subject: { es: 'Asunto', en: 'Subject' } as L10n,
  sender: 'Envíos Veloz',
  address: 'avisos@envios-ve1oz.test',
  subjectText: { es: 'Tu paquete se devuelve HOY', en: 'Your parcel is being returned TODAY' } as L10n,
  parts: {
    hello: { es: 'Estimado cliente:', en: 'Dear customer,' } as L10n,
    body: {
      es: 'No hemos podido entregar tu paquete porque falta un pago de 1,99 €.',
      en: 'We could not deliver your parcel because a €1.99 payment is missing.',
    } as L10n,
    rush: { es: 'Tienes 2 horas antes de que lo devolvamos.', en: 'You have 2 hours before we send it back.' } as L10n,
    button: { es: 'Pagar 1,99 €', en: 'Pay €1.99' } as L10n,
    link: 'http://pago-seguro.ejemplo-raro.test/tarjeta',
    bye: { es: 'Gracias por tu confianza.', en: 'Thank you for your trust.' } as L10n,
  },
  clues: [
    { id: 'address', text: { es: 'En «ve1oz» hay un uno en lugar de una ele.', en: 'In “ve1oz” there is a number one instead of an L.' } as L10n },
    { id: 'hello', text: { es: 'No sabe cómo te llamas. Quien te envía algo, sí.', en: 'It doesn’t know your name. Whoever ships to you does.' } as L10n },
    { id: 'rush', text: { es: 'Mete prisa para que no pienses.', en: 'It rushes you so you don’t think.' } as L10n },
    { id: 'button', text: { es: 'El botón lleva a otra web y pide la tarjeta.', en: 'The button goes to another site and asks for your card.' } as L10n },
  ],
  count: { es: 'pistas encontradas', en: 'clues found' } as L10n,
  done: { es: 'Las cuatro. Ahora imagina a todo tu equipo haciendo esto.', en: 'All four. Now picture your whole team doing this.' } as L10n,
  show: { es: 'Enséñamelas', en: 'Show me' } as L10n,
};

export const method = {
  title: { es: 'Sin tu firma no toco nada.', en: 'Without your signature, I touch nothing.' } as L10n,
  lead: {
    es: 'Revisar un sistema sin permiso es delito. Por eso todo empieza con un papel que dice qué miro, qué no y hasta dónde.',
    en: 'Testing a system without permission is a crime. That’s why it all starts with a document that says what I check, what I don’t, and how far I go.',
  } as L10n,
  steps: [
    { title: { es: 'Me escribes', en: 'You write to me' }, text: { es: 'Me cuentas qué tienes: web, correo, red y equipos.', en: 'You tell me what you have: website, email, network and devices.' } },
    { title: { es: 'Firmamos', en: 'We sign' }, text: { es: 'Contrato, alcance y tu autorización. Lo que vea es confidencial.', en: 'Contract, scope and your authorization. What I see stays confidential.' } },
    { title: { es: 'Reviso', en: 'I check' }, text: { es: 'Solo lo acordado, con mis herramientas y las guías de CIS e INCIBE.', en: 'Only what we agreed, with my own tools and the CIS and INCIBE guidelines.' } },
    { title: { es: 'Te lo explico', en: 'I explain it' }, text: { es: 'Un informe que se entiende y una lista de qué va primero.', en: 'A report you can understand and a list of what goes first.' } },
    { title: { es: 'Se comprueba', en: 'We verify' }, text: { es: 'Cuando esté arreglado, vuelvo a mirar para confirmarlo.', en: 'Once it’s fixed, I look again to confirm it.' } },
  ] as { title: L10n; text: L10n }[],
  doc: {
    head: { es: 'Autorización de la revisión', en: 'Authorization to test' } as L10n,
    yes: { es: 'Se revisa', en: 'In scope' } as L10n,
    no: { es: 'No se toca', en: 'Off limits' } as L10n,
    sign: { es: 'Firma de la empresa', en: 'Company signature' } as L10n,
    inScope: [
      { es: 'La web y la tienda online', en: 'The website and online shop' },
      { es: 'El correo de la empresa', en: 'The company’s email' },
      { es: 'La red de la oficina', en: 'The office network' },
    ] as L10n[],
    out: [
      { es: 'El programa de facturación', en: 'The invoicing software' },
      { es: 'Los móviles personales', en: 'Personal phones' },
    ] as L10n[],
    stamp: { es: 'Autorizado', en: 'Authorized' } as L10n,
    tag: { es: 'Ejemplo', en: 'Example' } as L10n,
  },
};

export const report = {
  title: { es: 'Esto es lo que recibes.', en: 'This is what you get.' } as L10n,
  lead: {
    es: 'Un informe que entiende quien lleva la empresa y que puede seguir quien lleva la web. Este es el de la tienda inventada de antes: 19 páginas.',
    en: 'A report the owner can understand and the web person can follow. This is the one for the made-up shop above: 19 pages, in Spanish.',
  } as L10n,
  points: [
    { title: { es: 'Qué está mal', en: 'What’s wrong' }, text: { es: 'Cada fallo con la prueba de dónde se ve.', en: 'Every flaw, with proof of where it shows.' } },
    { title: { es: 'Qué te puede costar', en: 'What it could cost' }, text: { es: 'Multas reales puestas a empresas por lo mismo, con su expediente.', en: 'Real fines issued to companies for the same thing, with the case number.' } },
    { title: { es: 'Cómo se arregla', en: 'How to fix it' }, text: { es: 'Tareas en orden, con el tiempo que llevan y quién puede hacerlas.', en: 'Tasks in order, with how long they take and who can do them.' } },
  ] as { title: L10n; text: L10n }[],
  cta: { es: 'Abrir el informe de ejemplo', en: 'Open the sample report' } as L10n,
  file: '/informe-ejemplo.pdf',
  pages: [
    { n: 9, alt: { es: 'Página del plan de arreglo por orden', en: 'Page with the ordered fix plan' } },
    { n: 7, alt: { es: 'Página de fallos de seguridad', en: 'Page with the security flaws' } },
    { n: 4, alt: { es: 'Página con multas reales por fallos parecidos', en: 'Page with real fines for similar flaws' } },
    { n: 3, alt: { es: 'Página de resumen con las notas', en: 'Summary page with the grades' } },
    { n: 1, alt: { es: 'Portada del informe de ejemplo', en: 'Cover of the sample report' } },
  ] as { n: number; alt: L10n }[],
  other: { es: '¿También la oficina? Mira el ejemplo de una red (30 páginas)', en: 'The office too? See the network example (30 pages)' } as L10n,
  otherFile: '/informe-ejemplo-pyme.pdf',
};

export const trust = {
  title: { es: 'No te fíes de mí. Compruébalo.', en: 'Don’t trust me. Check.' } as L10n,
  lead: {
    es: 'En ciberseguridad nadie se cree nada sin comprobarlo. Haz lo mismo conmigo.',
    en: 'In cybersecurity nobody takes anything on faith. Do the same with me.',
  } as L10n,
  rows: [
    {
      q: { es: 'Que soy quien digo', en: 'That I am who I say' },
      a: { es: 'Mi cara, mi nombre y mi trayectoria están en LinkedIn.', en: 'My face, my name and my career are on LinkedIn.' },
      link: { es: 'Ver LinkedIn', en: 'See LinkedIn' },
      href: 'linkedin',
    },
    {
      q: { es: 'Que me he formado', en: 'That I’m trained' },
      a: { es: 'Las insignias de IBM, Google y Cisco las valida Credly, no yo.', en: 'My IBM, Google and Cisco badges are validated by Credly, not by me.' },
      link: { es: 'Validar en Credly', en: 'Validate on Credly' },
      href: 'credly',
    },
    {
      q: { es: 'Que el servidor existió', en: 'That the server was real' },
      a: { es: 'El informe y los datos en crudo están publicados.', en: 'The report and the raw data are public.' },
      link: { es: 'Abrir el proyecto', en: 'Open the project' },
      href: 'honeypot',
    },
  ] as { q: L10n; a: L10n; link: L10n; href: 'linkedin' | 'credly' | 'honeypot' }[],
  story: {
    title: { es: 'Llevo desde 2006 explicando tecnología a quien no es técnico.', en: 'I’ve been explaining technology to non-technical people since 2006.' } as L10n,
    text: {
      es: 'Primero en mi propia tienda de informática, montando equipos y redes para particulares y pymes. Después en Samsung, Media Markt, Worten y un distribuidor oficial de Apple. Ahora me dedico a la ciberseguridad, y sigo explicándolo igual de claro.',
      en: 'First in my own computer shop, building machines and networks for people and small companies. Then at Samsung, Media Markt, Worten and an official Apple reseller. Now I work in cybersecurity, and I still explain it just as plainly.',
    } as L10n,
    /** Meses contados desde enero de 2006. Fechas del CV (src/data/site.ts). */
    span: 252,
    jobs: [
      { from: 0, to: 58, label: { es: 'Mi tienda de informática', en: 'My own computer shop' } },
      { from: 58, to: 70, label: { es: 'Vodafone', en: 'Vodafone' } },
      { from: 85, to: 97, label: { es: 'Samsung y Media Markt', en: 'Samsung and Media Markt' } },
      { from: 97, to: 145, label: { es: 'Worten, responsable de tienda', en: 'Worten, store manager' } },
      { from: 145, to: 252, label: { es: 'Distribuidor oficial de Apple', en: 'Official Apple reseller' } },
      { from: 238, to: 252, label: { es: 'Ciberseguridad', en: 'Cybersecurity' }, now: true },
    ] as { from: number; to: number; label: L10n; now?: boolean }[],
  },
};

export const work = {
  title: { es: 'Trabajo que puedes ver', en: 'Work you can look at' } as L10n,
  lead: {
    es: 'Entrar donde está permitido, investigar cuando ya han entrado y construir herramientas para no hacerlo a mano.',
    en: 'Breaking in where it’s allowed, investigating once someone has, and building tools so it isn’t done by hand.',
  } as L10n,
  all: { es: 'Ver los 15 proyectos', en: 'See all 15 projects' } as L10n,
  picks: ['socempire', 'auditpro', 'netrecon', 'analisis-forense', 'malware-yara', 'shadow-surge'],
};

export const hire = {
  title: { es: '¿Buscas un analista SOC?', en: 'Hiring a SOC analyst?' } as L10n,
  text: {
    es: 'Disponible para SOC L1 y Blue Team. En remoto desde Tenerife, con turnos 24/7 e incorporación inmediata.',
    en: 'Available for SOC L1 and Blue Team. Remote from Tenerife, 24/7 shifts, immediate start.',
  } as L10n,
  cta: { es: 'Ver mi perfil completo', en: 'See my full profile' } as L10n,
};

export const faq = {
  title: { es: 'Dudas normales', en: 'Fair questions' } as L10n,
  items: [
    {
      q: { es: 'Mi empresa es pequeña. ¿Quién va a querer atacarme?', en: 'My company is small. Who would want to attack me?' },
      a: {
        es: 'Nadie en concreto, y ese es el problema. Casi todo lo que recibió mi servidor trampa eran programas que prueban una dirección detrás de otra. Aquel servidor no era de nadie ni tenía nada dentro, y recibió más de un millón de ataques en 16 días.',
        en: 'Nobody in particular, and that’s the problem. Almost everything my honeypot received came from programs trying one address after another. That server belonged to nobody and held nothing, and it still took more than a million attacks in 16 days.',
      },
    },
    {
      q: { es: '¿Puedes romper algo al revisarlo?', en: 'Could you break something while checking?' },
      a: {
        es: 'La comprobación gratis solo lee lo que tu web ya enseña a cualquier visitante. Para ir más allá acordamos antes, por escrito, qué se mira, cuándo y hasta dónde.',
        en: 'The free check only reads what your website already shows to any visitor. To go further, we first agree in writing what gets checked, when, and how far.',
      },
    },
    {
      q: { es: '¿Qué diferencia hay entre la comprobación gratis y el informe completo?', en: 'What’s the difference between the free check and the full report?' },
      a: {
        es: 'La gratis te da la nota y el nombre de cada fallo. El informe completo te dice dónde está, por qué importa, qué multa puede caer y cómo se arregla, paso a paso y en orden.',
        en: 'The free one gives you the grade and the name of each flaw. The full report tells you where it is, why it matters, what fine it could bring and how to fix it, step by step and in order.',
      },
    },
    {
      q: { es: 'Ya tengo informático. ¿Me sirve?', en: 'I already have an IT person. Is it still useful?' },
      a: {
        es: 'Sí. El informe le dice qué tocar y en qué orden. Yo reviso desde fuera, y lo puede arreglar tu gente.',
        en: 'Yes. The report tells them what to change and in what order. I check from the outside, and your own people can do the fixing.',
      },
    },
    {
      q: { es: '¿Qué haces con lo que veas de mi empresa?', en: 'What do you do with what you see?' },
      a: {
        es: 'Es confidencial y así consta en el contrato. Sirve para tu informe y para nada más.',
        en: 'It’s confidential, and the contract says so. It’s used for your report and nothing else.',
      },
    },
    {
      q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?' },
      a: {
        es: 'Depende de lo que haya que mirar: no es lo mismo una web que una oficina con su red. El precio va por escrito antes de empezar.',
        en: 'It depends on what needs checking: a website isn’t the same as an office with its own network. You get the price in writing before we start.',
      },
    },
  ] as { q: L10n; a: L10n }[],
};

export const contactForm = {
  title: { es: 'Cuéntame qué tienes.', en: 'Tell me what you’ve got.' } as L10n,
  legend: { es: '¿Qué necesitas?', en: 'What do you need?' } as L10n,
  topics: [
    { id: 'revision', label: { es: 'Revisar mi empresa', en: 'Check my company' }, subject: { es: 'Quiero revisar la seguridad de mi empresa', en: 'I want my company’s security checked' } },
    { id: 'formacion', label: { es: 'Formar a mi equipo', en: 'Train my team' }, subject: { es: 'Formación antiphishing para mi equipo', en: 'Phishing training for my team' } },
    { id: 'empleo', label: { es: 'Contratarte', en: 'Hire you' }, subject: { es: 'Oferta para analista SOC / Blue Team', en: 'SOC / Blue Team analyst position' } },
    { id: 'otro', label: { es: 'Otra cosa', en: 'Something else' }, subject: { es: 'Contacto desde tu web', en: 'Contact from your website' } },
  ] as { id: string; label: L10n; subject: L10n }[],
  message: { es: 'Tu mensaje', en: 'Your message' } as L10n,
  placeholder: {
    es: 'Tenemos una web, seis ordenadores y nadie que se ocupe de esto…',
    en: 'We have a website, six computers and nobody looking after this…',
  } as L10n,
  send: { es: 'Preparar el correo', en: 'Prepare the email' } as L10n,
  note: {
    es: 'Se abre en tu programa de correo, listo para enviar. Esta web no guarda nada de lo que escribes.',
    en: 'It opens in your email app, ready to send. This website stores nothing you type.',
  } as L10n,
  privacy: { es: 'Qué hago con tus datos', en: 'What I do with your data' } as L10n,
  hint: {
    es: '¿No se ha abierto nada? Copia mi dirección y escríbeme desde tu correo de siempre.',
    en: 'Nothing opened? Copy my address and write from your usual email.',
  } as L10n,
  or: { es: 'O escríbeme directamente', en: 'Or write to me directly' } as L10n,
  copy: { es: 'Copiar', en: 'Copy' } as L10n,
  copied: { es: 'Copiado', en: 'Copied' } as L10n,
};
