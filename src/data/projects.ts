// Fuente de verdad: CONTENIDO_WEB.md §4 y los README de cada repositorio. No inventar cifras.
// El orden de la lista es el de la web. `slug` es la dirección de la ficha: no cambiarlo una vez publicada.
import { both, services, type L10n } from './site';

export type Shot = { src: string; w: number; h: number; caption: L10n };
export type Kind = 'defensa' | 'investigacion' | 'ataque' | 'herramientas' | 'base';

export const kinds: Record<Kind, L10n> = {
  defensa: { es: 'Defensa', en: 'Defence' },
  investigacion: { es: 'Investigación', en: 'Investigation' },
  ataque: { es: 'Ataque autorizado', en: 'Authorized attack' },
  herramientas: { es: 'Herramientas propias', en: 'My own tools' },
  base: { es: 'Sistemas y datos', en: 'Systems and data' },
};

export type Project = {
  slug: string;
  kind: Kind;
  name: string | L10n;
  tagline: L10n;
  meta: L10n;          // fecha y contexto
  bullets: L10n[];
  stack: string[];
  github?: string;
  link?: { href: string; label: L10n };
  more?: { href: string; label: L10n }[]; // otras puertas, debajo del botón
  shots?: Shot[];      // la primera hace de portada
};

/** Nombre completo, o solo lo que va antes del punto medio. */
export const nameOf = (p: { name: string | L10n }, short = false): L10n => {
  const n = both(p.name), cut = (s: string) => (short ? s.split(' · ')[0] : s);
  return { es: cut(n.es), en: cut(n.en) };
};

export const projects: Project[] = [
  {
    slug: 'socempire',
    kind: 'defensa',
    name: 'SOCEmpire',
    tagline: {
      es: 'Honeypot T-Pot en GCP con +1M de ataques reales',
      en: 'T-Pot honeypot on GCP with 1M+ real attacks',
    },
    meta: {
      es: 'Proyecto final KeepCoding, en equipo de dos · Junio 2026',
      en: 'KeepCoding final project, team of two · June 2026',
    },
    bullets: [
      {
        es: 'Un honeypot T-Pot 24.04 en Google Cloud (Debian 12, 35 contenedores Docker) abierto a Internet durante 16 días: más de un millón de ataques desde 13.659 direcciones. Lo hicimos entre dos, con un informe de 34 páginas. Mi parte fue el despliegue en la nube, el análisis de los datos y el malware.',
        en: 'A T-Pot 24.04 honeypot on Google Cloud (Debian 12, 35 Docker containers) left open to the Internet for 16 days: more than a million attacks from 13,659 addresses. Two of us did it, with a 34-page report. My part was the cloud deployment, the data analysis and the malware.',
      },
      {
        es: 'Estudio a fondo de una muestra de 10.000 registros de Cowrie de dos días distintos: 85 entradas, 780 órdenes de los atacantes y 39 sesiones que dejaron una llave SSH para volver. Una trajo el minero Redtail y está contada paso a paso en la portada de esta web, con la regla que la detecta. Las otras 38 dejan todas la misma llave, la que SANS relaciona con la botnet Outlaw.',
        en: 'In-depth study of a sample of 10,000 Cowrie records from two different days: 85 logins, 780 attacker commands and 39 sessions that left an SSH key to come back. One brought the Redtail miner and is told step by step on this site’s home page, with the rule that detects it. The other 38 all leave the same key, the one SANS links to the Outlaw botnet.',
      },
      {
        es: 'Técnicas clasificadas con MITRE ATT&CK, reputación de las direcciones en AbuseIPDB y VirusTotal, y comparación del minero con un informe público de Joe Sandbox de la misma familia. Suricata marcó firmas de más de diez CVE. La más repetida, en los 99 registros que pude abrir, la provocaba mi propio señuelo: antes de contar una alerta hay que mirar quién la causa.',
        en: 'Techniques classified with MITRE ATT&CK, address reputation in AbuseIPDB and VirusTotal, and a comparison of the miner with a public Joe Sandbox report on the same family. Suricata flagged signatures for more than ten CVEs. The most frequent one, in the 99 records I could open, was triggered by my own decoy: before counting an alert, look at who causes it.',
      },
    ],
    stack: ['T-Pot 24.04', 'Docker', 'Elasticsearch/Logstash/Kibana', 'Suricata', 'Cowrie', 'Dionaea', 'Heralding', 'GCP'],
    github: 'https://github.com/niconavares/tpot-honeypot-analysis',
    shots: [
      { src: 'socempire-2', w: 1800, h: 874, caption: { es: 'Dashboard T-Pot: 1M+ ataques, países y reputación de IPs', en: 'T-Pot dashboard: 1M+ attacks, countries and IP reputation' } },
      { src: 'socempire-1', w: 1800, h: 507, caption: { es: 'Mapa de ataques mundial en tiempo real (T-Pot)', en: 'Real-time global attack map (T-Pot)' } },
      { src: 'socempire-3', w: 1800, h: 647, caption: { es: 'Con qué lo comparé: informe público de Joe Sandbox (2023) de otra muestra de Redtail, 76 sobre 100', en: 'What I compared it with: a public Joe Sandbox report (2023) on another Redtail sample, 76 out of 100' } },
      { src: 'socempire-4', w: 1800, h: 571, caption: { es: 'Credenciales probadas por los atacantes (tagclouds de usuario/contraseña)', en: 'Credentials tried by attackers (username/password tag clouds)' } },
      { src: 'socempire-5', w: 1800, h: 1083, caption: { es: 'Attack Map en tiempo real: live feed de ataques con IP, reputación, protocolo y honeypot', en: 'Real-time Attack Map: live feed with IP, reputation, protocol and honeypot' } },
    ],
  },
  {
    slug: 'auditpro',
    kind: 'herramientas',
    name: 'AuditPro',
    tagline: {
      es: 'Audita una web de arriba abajo, y dice cómo se arregla',
      en: 'Audits a website from top to bottom, and says how to fix it',
    },
    meta: { es: 'Proyecto personal, abierto a cualquiera · 2026', en: 'Personal project, open to anyone · 2026' },
    bullets: [
      {
        es: 'Escribes un dominio y recorre hasta 40 páginas de la web en trece áreas: seguridad, ley y negocio. Cada fallo sale con su prueba, cómo comprobarlo tú mismo, el arreglo para copiar y sus referencias de OWASP, CWE y MITRE ATT&CK.',
        en: 'You type a domain and it goes through up to 40 pages of the site in thirteen areas: security, law and business. Every flaw comes with its proof, how to check it yourself, the fix to copy and its OWASP, CWE and MITRE ATT&CK references.',
      },
      {
        es: 'Para saber si acierta tiene un laboratorio: una web con 107 fallos puestos a propósito, desde un puerto abierto hasta una copia de seguridad olvidada. Los encuentra todos, y el primer día sacó a la luz dos errores de la propia herramienta. Cualquiera puede lanzar esa auditoría y verla en directo.',
        en: 'To know whether it gets things right it has a lab: a website with 107 flaws planted on purpose, from an open port to a forgotten backup. It finds them all, and on day one it exposed two bugs in the tool itself. Anyone can launch that audit and watch it live.',
      },
      {
        es: 'Con esos fallos dibuja el camino que seguiría un atacante y dice, en cada paso, qué vería quien vigila. Si el paso deja rastro en los registros, trae la búsqueda de Splunk para encontrarlo. El resultado se descarga en PDF, CSV, JSON o como eventos en el formato de Elastic (ECS).',
        en: 'With those flaws it draws the path an attacker would follow and says, at every step, what a defender would see. If the step leaves a trace in the logs, it brings the Splunk search to find it. The result can be downloaded as PDF, CSV, JSON or as events in Elastic’s format (ECS).',
      },
      {
        es: 'Una página que visita la dirección que le digas es un blanco fácil, así que está escrita contando con que alguien intente abusar de ella: no puede conectarse a redes internas, cada análisis va aislado, con tiempo y memoria limitados, y hay un tope de usos. Antes de publicar un cambio pasa 132 pruebas automáticas; si falla una, no sale.',
        en: 'A page that visits whatever address you give it is an easy target, so it is written expecting someone to abuse it: it cannot connect to internal networks, each analysis runs isolated with limited time and memory, and usage is capped. Before a change goes live it runs 132 automated tests; if one fails, it does not ship.',
      },
      {
        es: 'En la web de otro solo lee lo público. Los puertos, los ficheros olvidados y los subdominios piden permiso: eso lo hace la versión completa, que corre en mi servidor de casa y uso en webs mías o con permiso de su dueño.',
        en: 'On someone else’s site it only reads what is public. Ports, forgotten files and subdomains need permission: that is for the full version, which runs on my home server and which I use on my own websites or with the owner’s permission.',
      },
    ],
    stack: ['Node.js', 'Express', 'Docker', 'WebGL', 'MITRE ATT&CK', 'OWASP Top 10', 'OSV', 'EPSS', 'CISA KEV', 'Splunk SPL', 'ECS'],
    link: { href: services.freeCheck.url, label: { es: 'Probarla con cualquier web', en: 'Try it on any website' } },
    more: [
      { href: `${services.freeCheck.url}#/laboratorio`, label: { es: 'Ver en directo cómo audita el laboratorio', en: 'Watch it audit the lab, live (in Spanish)' } },
      { href: '/informe-ejemplo.pdf', label: { es: 'El informe del laboratorio, en PDF', en: 'The lab’s report, as a PDF (in Spanish)' } },
      { href: `${services.freeCheck.url}por-dentro/`, label: { es: 'Cómo está protegida por dentro', en: 'How it is protected inside (in Spanish)' } },
    ],
    shots: [
      { src: 'auditpro-1', w: 1800, h: 1125, caption: { es: 'El informe del laboratorio: 107 de 107 fallos encontrados, con una marca por cada comprobación', en: 'The lab’s report: 107 of 107 flaws found, with one mark per check' } },
      { src: 'auditpro-2', w: 1800, h: 1125, caption: { es: 'La auditoría en directo: cada consulta sale en pantalla según se hace', en: 'The audit, live: every request shows on screen as it is made' } },
      { src: 'auditpro-3', w: 1800, h: 1125, caption: { es: 'Un fallo abierto: qué se ha visto, cómo comprobarlo y el arreglo para copiar', en: 'One flaw, open: what was seen, how to check it and the fix to copy' } },
      { src: 'auditpro-4', w: 1800, h: 1125, caption: { es: 'Un paso del ataque, con lo que vería quien vigila y su búsqueda de Splunk', en: 'One step of the attack, with what a defender would see and its Splunk search' } },
      { src: 'auditpro-5', w: 1100, h: 1556, caption: { es: 'El resumen del informe en PDF', en: 'The PDF report’s summary page' } },
    ],
  },
  {
    slug: 'netrecon',
    kind: 'herramientas',
    name: 'NetRecon',
    tagline: {
      es: 'App de Mac para inventariar y revisar una red',
      en: 'Mac app to inventory and check a network',
    },
    meta: { es: 'Herramienta propia · Diciembre 2026', en: 'My own tool · December 2026' },
    bullets: [
      {
        es: 'Descubre los equipos de una red, sus puertos y sus servicios, cruza las versiones con la base de datos de vulnerabilidades del NVD y ordena los hallazgos por riesgo, con su referencia a MITRE ATT&CK. Motor en Python sin dependencias y app nativa en SwiftUI.',
        en: 'Finds the machines on a network, their ports and services, checks versions against the NVD vulnerability database and ranks the findings by risk, with their MITRE ATT&CK reference. Dependency-free Python engine and native SwiftUI app.',
      },
      {
        es: 'Está pensada para trabajar con permiso: el objetivo siempre es explícito, rechaza cualquier dirección fuera del alcance firmado y de sus fechas, y guarda un registro encadenado con SHA-256 que delata si alguien lo toca. Exporta a Elastic, Wazuh y Splunk.',
        en: 'It is built for authorized work: the target is always explicit, it rejects any address outside the signed scope and its dates, and it keeps a SHA-256 chained log that shows if anyone tampers with it. Exports to Elastic, Wazuh and Splunk.',
      },
    ],
    stack: ['Python', 'SwiftUI', 'NVD', 'EPSS', 'CISA KEV', 'MITRE ATT&CK', 'ECS'],
    shots: [
      { src: 'netrecon-1', w: 1165, h: 666, caption: { es: 'Hallazgos ordenados por riesgo en un laboratorio local', en: 'Findings ranked by risk in a local lab' } },
      { src: 'netrecon-3', w: 1165, h: 666, caption: { es: 'Escaneo en vivo del laboratorio', en: 'Live scan of the lab' } },
      { src: 'netrecon-2', w: 1165, h: 666, caption: { es: 'Mapa de la red del laboratorio', en: 'Map of the lab network' } },
    ],
  },
  {
    slug: 'homelab-soc',
    kind: 'defensa',
    name: 'Homelab SOC',
    tagline: {
      es: 'Splunk Enterprise + Zero Trust',
      en: 'Splunk Enterprise + Zero Trust',
    },
    meta: {
      es: 'Proyecto personal · 2026 – Actualidad',
      en: 'Personal project · 2026 – Present',
    },
    bullets: [
      {
        es: 'SOC personal con Splunk Enterprise (Docker) como SIEM, Universal Forwarder en endpoints, Tailscale como VPN cifrada y UFW como sensor de detección. Arquitectura Zero Trust sin exposición pública.',
        en: 'Personal SOC with Splunk Enterprise (Docker) as SIEM, Universal Forwarder on endpoints, Tailscale as an encrypted VPN and UFW as a detection sensor. Zero Trust architecture with no public exposure.',
      },
      {
        es: 'Pipeline validado con ejercicios Purple Team: escaneos Nmap desde Kali detectados en tiempo real. Alertas SPL operativas (escaneo de puertos, fuerza bruta SSH) y dashboard SOC con métricas por IP, puertos y timeline.',
        en: 'Pipeline validated with Purple Team exercises: Nmap scans from Kali detected in real time. Operational SPL alerts (port scanning, SSH brute force) and a SOC dashboard with metrics by IP, ports and timeline.',
      },
    ],
    stack: ['Splunk Enterprise', 'SPL', 'Splunk UF', 'Tailscale', 'UFW', 'Docker'],
  },
  {
    slug: 'siem-empresarial',
    kind: 'defensa',
    name: { es: 'Laboratorio SIEM · pfSense y Elastic', en: 'SIEM lab · pfSense and Elastic' },
    tagline: {
      es: 'Una red en cuatro zonas, vigilada desde Elastic',
      en: 'A network in four zones, watched from Elastic',
    },
    meta: {
      es: 'Proyecto KeepCoding · Enero 2026',
      en: 'KeepCoding Project · January 2026',
    },
    bullets: [
      {
        es: 'Una red separada en cuatro con pfSense: un señuelo SSH (Cowrie) en una zona, un detector de intrusos (Suricata) en otra y un Windows 10 en la tercera, los tres mandando sus registros a Elastic. Es un laboratorio cerrado: las conexiones al señuelo las hice yo para comprobar que todo llegaba.',
        en: 'A network split into four with pfSense: an SSH decoy (Cowrie) in one zone, an intrusion detector (Suricata) in another and a Windows 10 in the third, all three sending their logs to Elastic. It is a closed lab: I made the connections to the decoy myself, to check that everything arrived.',
      },
      {
        es: 'Meses después repasé las reglas del cortafuegos y encontré dos caminos abiertos que creía cerrados. En el repositorio explico por qué pasó y cómo lo cerraría hoy.',
        en: 'Months later I went over the firewall rules and found two open paths I thought were closed. The repository explains why it happened and how I would close them today.',
      },
    ],
    stack: ['pfSense', 'Elastic Stack', 'Elastic Agent', 'Cowrie', 'Suricata', 'Kibana'],
    github: 'https://github.com/niconavares/Blue-Team',
    shots: [
      { src: 'siem-cowrie', w: 1364, h: 898, caption: { es: 'Mi sesión de prueba en el señuelo, orden a orden, en Elastic', en: 'My test session on the decoy, command by command, in Elastic' } },
      { src: 'siem-suricata', w: 1597, h: 872, caption: { es: 'Los eventos de Suricata entrando en el SIEM, 4.642 documentos', en: 'Suricata events reaching the SIEM, 4,642 documents' } },
      { src: 'siem-3', w: 1390, h: 404, caption: { es: 'Los registros del Windows, con Elastic Agent', en: 'The Windows logs, through Elastic Agent' } },
    ],
  },
  {
    slug: 'analisis-forense',
    kind: 'investigacion',
    name: { es: 'Análisis Forense · DFIR', en: 'Forensic Analysis · DFIR' },
    tagline: {
      es: 'Un disco y una memoria: qué está probado y qué no',
      en: 'A disk and a memory dump: what is proven and what is not',
    },
    meta: {
      es: 'Proyecto KeepCoding · Junio 2026',
      en: 'KeepCoding Project · June 2026',
    },
    bullets: [
      {
        es: 'Dos casos de práctica. En el disco de un Windows 10 reconstruí 61 segundos con el registro, Prefetch y los ficheros de TeamViewer: el instalador llega, se ejecuta y arranca su servicio, y en su registro hay una conexión entrante. También había herramientas de ataque (nbtscan, xCmd, WMIBackdoor.ps1), pero no encontré que se ejecutaran, y así lo cuento.',
        en: 'Two training cases. On a Windows 10 disk I rebuilt 61 seconds from the registry, Prefetch and TeamViewer’s own files: the installer lands, runs and starts its service, and its log shows an incoming connection. There were attack tools too (nbtscan, xCmd, WMIBackdoor.ps1), but I found no sign that they were run, and I say so.',
      },
      {
        es: 'En un volcado de memoria, con Volatility 3, encontré un svchost.exe que no lo era: colgaba de explorer.exe, estaba en Descargas, tenía una consola debajo y una conexión abierta al puerto 8888. De ahí sale una regla de detección en Sigma, aún sin probar en un equipo real.',
        en: 'In a memory dump, with Volatility 3, I found an svchost.exe that was not one: it hung from explorer.exe, sat in Downloads, had a console below it and an open connection to port 8888. A Sigma detection rule comes out of it, not yet tested on a real machine.',
      },
    ],
    stack: ['FTK Imager', 'Volatility 3', 'Mimikatz', 'winpmem', 'exiftool', 'Windows Registry', 'Prefetch'],
    github: 'https://github.com/niconavares/DFIR',
    shots: [
      { src: 'dfir-1', w: 1284, h: 924, caption: { es: 'El disco en FTK Imager, con las herramientas que había en C:\\TMP', en: 'The disk in FTK Imager, with the tools found in C:\\TMP' } },
      { src: 'dfir-2', w: 1576, h: 2894, caption: { es: 'Los datos que esconde una foto, con exiftool', en: 'The data hidden inside a photo, with exiftool' } },
    ],
  },
  {
    slug: 'malware-yara',
    kind: 'investigacion',
    name: { es: 'Análisis de Malware · Detección YARA', en: 'Malware Analysis · YARA Detection' },
    tagline: {
      es: 'BadRabbit paso a paso, y 101 muestras contra reglas YARA',
      en: 'BadRabbit step by step, and 101 samples against YARA rules',
    },
    meta: {
      es: 'Proyecto KeepCoding · Mayo 2026',
      en: 'KeepCoding Project · May 2026',
    },
    bullets: [
      {
        es: 'BadRabbit, un programa de rescate de 2017, ejecutado en el laboratorio del curso con CAPEv2: qué hace paso a paso y tres reglas Sigma probadas contra las órdenes que quedaron registradas. Al repasarlo encontré dos huellas que no valían y seis direcciones y dominios de Microsoft, Akamai y DigiCert que había marcado como malos.',
        en: 'BadRabbit, a 2017 ransomware, run in the course’s CAPEv2 lab: what it does step by step, and three Sigma rules tested against the commands it left on record. Going over it again I found two hashes that were useless and six addresses and domains of Microsoft, Akamai and DigiCert that I had marked as malicious.',
      },
      {
        es: '1.641 ficheros de reglas YARA públicas contra 101 muestras reales de MalwareBazaar. En 98 saltó alguna regla, y en la práctica lo conté como un 97 %. Al mirar qué decía cada una, solo 33 nombran una familia: una de cada tres.',
        en: '1,641 public YARA rule files against 101 real samples from MalwareBazaar. Some rule fired on 98 of them, and in the assignment I counted that as 97%. When I looked at what each rule said, only 33 name a family: one in three.',
      },
    ],
    stack: ['YARA', 'CAPEv2', 'Sigma', 'MISP', 'Python', 'MalwareBazaar'],
    github: 'https://github.com/niconavares/Analisis-de-Malware',
    shots: [
      { src: 'malware-arbol', w: 1000, h: 600, caption: { es: 'El árbol de procesos de BadRabbit, en CAPE', en: 'BadRabbit’s process tree, in CAPE' } },
      { src: 'malware-huella', w: 1221, h: 561, caption: { es: 'La pista: un programa que CAPE llama «data». La huella era la de un fichero lleno de ceros', en: 'The clue: a program CAPE calls “data”. The hash was that of a file full of zeros' } },
      { src: 'malware-dns', w: 1708, h: 666, caption: { es: 'Las consultas de red eran del propio Windows: OneNote y certificados', en: 'The network lookups were Windows itself: OneNote and certificates' } },
    ],
  },
  {
    slug: 'shadow-surge',
    kind: 'ataque',
    name: { es: 'Operación Shadow Surge', en: 'Operation Shadow Surge' },
    tagline: {
      es: 'Red Team con evasión de EDR',
      en: 'Red Team with EDR evasion',
    },
    meta: {
      es: 'Proyecto KeepCoding · Abril 2026',
      en: 'KeepCoding Project · April 2026',
    },
    bullets: [
      {
        es: 'Simulación de intrusión contra Windows 10 con Microsoft Defender activo (Proxmox VE). Havoc C2 v0.7 compilado desde fuente, inyección de shellcode en app Electron (Discord) reempaquetando app.asar. Resultado: sesión interactiva con privilegios Admin y cero alertas.',
        en: 'Intrusion simulation against Windows 10 with Microsoft Defender active (Proxmox VE). Havoc C2 v0.7 compiled from source, shellcode injection into an Electron app (Discord) by repackaging app.asar. Result: interactive session with Admin privileges and zero alerts.',
      },
    ],
    stack: ['Havoc C2', 'Proxmox VE', 'shellcode injection', 'Impacket', 'Proxychains'],
    shots: [
      { src: 'shadowsurge-1', w: 1497, h: 946, caption: { es: 'GUI de Havoc C2 v0.7: agente activo (healthy) sobre Discord.exe en Windows 10', en: 'Havoc C2 v0.7 GUI: active agent (healthy) on Discord.exe, Windows 10' } },
      { src: 'shadowsurge-2', w: 1307, h: 681, caption: { es: 'Shellcode de la sesión inspeccionado en HxD (víctima Windows 10)', en: 'Session shellcode inspected in HxD (Windows 10 victim)' } },
      { src: 'shadowsurge-3', w: 1294, h: 850, caption: { es: 'Reempaquetado de app.asar: inyección en la app Electron (Discord)', en: 'Repackaging app.asar: injection into the Electron app (Discord)' } },
    ],
  },
  {
    slug: 'metasploitable',
    kind: 'ataque',
    name: 'Pentesting · Metasploitable 2',
    tagline: {
      es: '13 formas de entrar, y qué habría visto un SOC',
      en: '13 ways in, and what a SOC would have seen',
    },
    meta: {
      es: 'Proyecto KeepCoding · Febrero 2026',
      en: 'KeepCoding Project · February 2026',
    },
    bullets: [
      {
        es: 'Metasploitable 2 es una máquina que se hace vulnerable a propósito para aprender. En mi propia red encontré 30 puertos abiertos, entré de 13 maneras y en 5 acabé siendo administrador: vsFTPd, Samba, Java RMI, UnrealIRCd y una consola abierta sin contraseña.',
        en: 'Metasploitable 2 is a machine made vulnerable on purpose, for learning. On my own network I found 30 open ports, got in 13 ways and ended up as administrator in 5 of them: vsFTPd, Samba, Java RMI, UnrealIRCd and an open shell with no password.',
      },
      {
        es: 'El repositorio mira esos mismos ataques desde el otro lado: qué rastro deja cada uno y dos reglas de detección, para Suricata y en Sigma, todavía sin probar en marcha. También corregí las gravedades del informe con las de NVD.',
        en: 'The repository looks at those same attacks from the other side: the trace each one leaves, and two detection rules, for Suricata and in Sigma, not yet tried on live traffic. I also corrected the report’s severities against NVD.',
      },
    ],
    stack: ['Nmap', 'Metasploit', 'Nikto', 'enum4linux', 'Suricata', 'Sigma'],
    github: 'https://github.com/niconavares/Pentesting',
    shots: [
      { src: 'pentesting-1', w: 654, h: 775, caption: { es: 'Los 30 puertos abiertos, con Nmap', en: 'The 30 open ports, with Nmap' } },
      { src: 'pentesting-samba', w: 989, h: 652, caption: { es: 'Samba: el servidor llama a mi puerto 4444 y me da una consola de administrador', en: 'Samba: the server calls my port 4444 and hands me an administrator shell' } },
      { src: 'pentesting-3', w: 988, h: 280, caption: { es: 'Acceso root conseguido (uid=0) vía backdoor de vsFTPd 2.3.4', en: 'Root access obtained (uid=0) via vsFTPd 2.3.4 backdoor' } },
    ],
  },
  {
    slug: 'bug-bounty',
    kind: 'ataque',
    name: { es: 'Reconocimiento · Bug bounty', en: 'Reconnaissance · Bug bounty' },
    tagline: {
      es: 'Qué se averigua de una empresa sin entrar en ella',
      en: 'What you can learn about a company without going in',
    },
    meta: {
      es: 'Proyecto KeepCoding · Feb – Mar 2026',
      en: 'KeepCoding Project · Feb – Mar 2026',
    },
    bullets: [
      {
        es: 'Reconocimiento de una empresa que tiene un programa público para que le avisen de fallos: 2.567 nombres de máquinas, 117 que contestaron alguna vez y 729 avisos de Nuclei, 727 de ellos informativos. No digo cuál es ni publico los detalles: eso le corresponde a ella.',
        en: 'Reconnaissance of a company with a public programme for reporting flaws: 2,567 machine names, 117 that answered at least once and 729 Nuclei alerts, 727 of them informational. I don’t say which one it is or publish the details: that is up to them.',
      },
      {
        es: 'Meses después volví a contar los datos y encontré tres errores míos: 854 nombres perdidos al limpiar la lista, una sola vuelta que di por buena y avisos que llamé «críticos» sin haberlos comprobado.',
        en: 'Months later I counted the data again and found three mistakes of my own: 854 names lost while cleaning the list, a single pass I took as good, and alerts I called “critical” without checking them.',
      },
    ],
    stack: ['ShuffleDNS', 'HTTPx', 'Nuclei', 'Masscan', 'Nmap', 'Subzy', 'Maltego', 'SpiderFoot'],
    github: 'https://github.com/niconavares/Recopilacion-de-Informacion',
  },
  {
    slug: 'criptografia',
    kind: 'base',
    name: { es: 'Criptografía Aplicada', en: 'Applied Cryptography' },
    tagline: {
      es: '15 ejercicios prácticos — del cifrado simétrico a firmas digitales',
      en: '15 hands-on exercises — from symmetric encryption to digital signatures',
    },
    meta: {
      es: 'Proyecto KeepCoding · Diciembre 2025',
      en: 'KeepCoding Project · December 2025',
    },
    bullets: [
      {
        es: '15 ejercicios con Python y GPG: AES, ChaCha20-Poly1305, RSA-OAEP, firmas con RSA y Ed25519, JWT, HMAC, HKDF, huellas, correo firmado y cifrado, y los bloques de claves TR-31 que usan los bancos.',
        en: '15 exercises with Python and GPG: AES, ChaCha20-Poly1305, RSA-OAEP, signatures with RSA and Ed25519, JWT, HMAC, HKDF, hashes, signed and encrypted email, and the TR-31 key blocks that banks use.',
      },
      {
        es: 'Un año después volví a pasar los programas y a leer mis respuestas. Seis tenían errores: cada ficha explica el suyo, y un comprobador repite de una vez todo lo que se puede verificar.',
        en: 'A year later I ran the programs and read my answers again. Six had mistakes: each page explains its own, and a checker repeats everything that can be verified in one go.',
      },
    ],
    stack: ['Python', 'AES', 'RSA', 'ChaCha20', 'Ed25519', 'JWT', 'GPG', 'HMAC', 'HKDF'],
    github: 'https://github.com/niconavares/criptografia',
    shots: [
      { src: 'cripto-1', w: 707, h: 573, caption: { es: 'KeyStore JCEKS con claves EC, RSA-4096, AES-256, ChaCha20 y HMAC-SHA256/512', en: 'JCEKS keystore with EC, RSA-4096, AES-256, ChaCha20 and HMAC-SHA256/512 keys' } },
      { src: 'cripto-2', w: 1124, h: 767, caption: { es: 'Cifrado autenticado AES-GCM con datos asociados (AEAD), nonce y MAC', en: 'AES-GCM authenticated encryption with associated data (AEAD), nonce and MAC' } },
      { src: 'cripto-3', w: 1535, h: 1003, caption: { es: 'Importación y parseo de un Key Block TR-31 (gestión de claves en entornos bancarios)', en: 'Import and parse of a TR-31 key block (key management in banking environments)' } },
    ],
  },
  {
    slug: 'machine-learning',
    kind: 'base',
    name: { es: 'Machine Learning · Ciberseguridad', en: 'Machine Learning · Cybersecurity' },
    tagline: {
      es: 'Cuatro modelos, 40.000 incidencias y por qué no aprendieron nada',
      en: 'Four models, 40,000 incidents, and why they learned nothing',
    },
    meta: {
      es: 'Proyecto KeepCoding · Marzo 2026',
      en: 'KeepCoding Project · March 2026',
    },
    bullets: [
      {
        es: 'La pregunta del curso: ¿se puede adivinar si una incidencia acabó bloqueada, ignorada o solo registrada? Probé vecinos más cercanos, regresión logística, árbol de decisión y Random Forest con 40.000 incidencias y 14 de sus 25 columnas.',
        en: 'The course’s question: can you guess whether an incident ended up blocked, ignored or just logged? I tried nearest neighbours, logistic regression, a decision tree and a Random Forest on 40,000 incidents and 14 of their 25 columns.',
      },
      {
        es: 'La respuesta es que no. El Random Forest se aprende de memoria lo que estudió, y en lo que no ha visto acierta una de cada tres, igual que quien contesta siempre lo mismo. Los datos son sintéticos, y en el repositorio se comprueba con una orden.',
        en: 'The answer is no. The Random Forest memorises what it studied and, on what it has not seen, gets one in three right, the same as always giving the same answer. The data is synthetic, and the repository lets you check it with one command.',
      },
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    github: 'https://github.com/niconavares/Machine-Learning',
    shots: [
      { src: 'ml-1', w: 1632, h: 936, caption: { es: 'Los datos, sintéticos, de Incribo: puertos, protocolo, nivel de anomalía y tipo de ataque', en: 'The data, synthetic, by Incribo: ports, protocol, anomaly score and attack type' } },
      { src: 'ml-2', w: 1418, h: 930, caption: { es: 'Preprocesamiento: codificación de variables categóricas con LabelEncoder', en: 'Preprocessing: encoding categorical variables with LabelEncoder' } },
      { src: 'ml-3', w: 1800, h: 1265, caption: { es: 'Búsqueda de hiperparámetros de KNN con GridSearchCV (accuracy ~0,34: features sin poder predictivo)', en: 'KNN hyperparameter search with GridSearchCV (accuracy ~0.34: features without predictive power)' } },
    ],
  },
  {
    slug: 'recon-dashboard',
    kind: 'herramientas',
    name: 'Recon Dashboard',
    tagline: {
      es: 'Un panel de reconocimiento, y el fallo que encontré en mi código',
      en: 'A recon panel, and the flaw I found in my own code',
    },
    meta: {
      es: 'Herramienta propia · 2026',
      en: 'Custom tool · 2026',
    },
    bullets: [
      {
        es: 'Una orden encadena 21 herramientas conocidas (subfinder, httpx, nmap, nuclei…) y deja un resumen: qué nombres tiene un dominio, qué hay en cada uno y qué habría que arreglar. No empieza si no confirmas que tienes permiso.',
        en: 'One command chains 21 well-known tools (subfinder, httpx, nmap, nuclei…) and leaves a summary: what names a domain has, what is on each one and what needs fixing. It will not start unless you confirm you have permission.',
      },
      {
        es: 'En diciembre lo repasé como si fuera de otro. El fallo más serio: una orden escondida en el nombre del dominio se ejecutaba. Está arreglado, y nueve pruebas lo vigilan.',
        en: 'In December I went over it as if it were someone else’s. The most serious flaw: a command hidden in the domain name would run. It is fixed, and nine tests keep watch.',
      },
    ],
    stack: ['Bash', 'Python', 'Streamlit', 'Docker', 'Subfinder', 'Nuclei', 'FFuf', 'Nmap'],
    github: 'https://github.com/niconavares/recon-dashboard',
    shots: [
      { src: 'recon-panel', w: 1400, h: 840, caption: { es: 'El panel rechaza un dominio que lleva una orden dentro', en: 'The panel rejects a domain with a command inside it' } },
    ],
  },
  {
    slug: 'infraestructura',
    kind: 'base',
    name: { es: 'Infraestructura y Servicios', en: 'Infrastructure and Services' },
    tagline: {
      es: 'Cinco servidores paso a paso: VPN, nube propia, vigilancia, gestión y HTTPS',
      en: 'Five servers step by step: VPN, private cloud, monitoring, management and HTTPS',
    },
    meta: {
      es: 'Proyectos KeepCoding · Noviembre 2025',
      en: 'KeepCoding Projects · November 2025',
    },
    bullets: [
      {
        es: 'Una VPN con su propia autoridad de certificados (OpenVPN), una nube propia (Nextcloud) y un vigilante de equipos (Zabbix) con Docker Compose, un gestor de proyectos instalado a mano (Redmine) y un servidor Apache con HTTPS y dominio de DuckDNS.',
        en: 'A VPN with its own certificate authority (OpenVPN), a private cloud (Nextcloud) and a machine monitor (Zabbix) on Docker Compose, a project manager installed by hand (Redmine) and an Apache server with HTTPS and a DuckDNS domain.',
      },
      {
        es: 'Un año después repasé las cinco guías: faltaban pasos y había contraseñas escritas. Ahora cada una trae sus ficheros, inventa las claves al montarla y lleva una prueba que GitHub repite en cada cambio.',
        en: 'A year later I went over the five guides: steps were missing and passwords were written in them. Now each one brings its files, generates its keys when set up, and carries a test that GitHub repeats on every change.',
      },
    ],
    stack: ['OpenVPN', 'Docker', 'Nextcloud', 'Zabbix', 'Redmine', 'Apache', 'Let\'s Encrypt'],
    more: [
      { href: 'https://github.com/niconavares/openvpn-server', label: { es: 'OpenVPN', en: 'OpenVPN' } },
      { href: 'https://github.com/niconavares/nextcloud-docker', label: { es: 'Nextcloud', en: 'Nextcloud' } },
      { href: 'https://github.com/niconavares/zabbix-docker', label: { es: 'Zabbix', en: 'Zabbix' } },
      { href: 'https://github.com/niconavares/redmine-manual-install', label: { es: 'Redmine', en: 'Redmine' } },
      { href: 'https://github.com/niconavares/apache-https-duckdns', label: { es: 'Apache y HTTPS', en: 'Apache and HTTPS' } },
    ],
  },
];

export type OtherProject = { name: string | L10n; desc: L10n; github: string };

export const otherProjects: OtherProject[] = [
  {
    name: 'VulnES',
    desc: {
      es: 'Los fallos graves del día en español: primero los que ya se usan en ataques · Python y Next.js',
      en: 'The day’s serious flaws in Spanish: first those already used in attacks · Python and Next.js',
    },
    github: 'https://github.com/niconavares/vulnes',
  },
  {
    name: { es: 'Auditoría WebGoat', en: 'WebGoat Audit' },
    desc: {
      es: 'Cinco ataques web hechos a mano en la plataforma de prácticas de OWASP, y qué vería un SOC',
      en: 'Five web attacks done by hand on OWASP’s practice platform, and what a SOC would see',
    },
    github: 'https://github.com/niconavares/Auditoria-WebGoat-KeepCoding',
  },
  {
    name: 'DevSecOps Lab',
    desc: {
      es: 'La cadena de publicación de clase: qué rompí al ponerla en marcha y qué aprendí',
      en: 'The class’s release pipeline: what I broke when I got it running, and what I learned',
    },
    github: 'https://github.com/niconavares/python-app-devsecops-ed11-niconavares',
  },
  {
    name: 'Nova Linux',
    desc: {
      es: 'Un Ubuntu a mi manera, construido de principio a fin por un guion cada semana',
      en: 'An Ubuntu my own way, built from start to finish by a script every week',
    },
    github: 'https://github.com/niconavares/nova-linux',
  },
];
