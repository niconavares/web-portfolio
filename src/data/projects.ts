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
        es: 'Estudio a fondo de una muestra de 10.000 registros de Cowrie de dos días distintos: 85 entradas con contraseñas flojas, 780 órdenes de los atacantes y 39 sesiones que dejaron su propia llave SSH para volver. Una de ellas trajo el minero Redtail, y está contada paso a paso en la portada de esta web, con la regla que la detecta.',
        en: 'In-depth study of a sample of 10,000 Cowrie records from two different days: 85 logins with weak passwords, 780 attacker commands and 39 sessions that left their own SSH key to come back. One of them brought the Redtail miner, and it is told step by step on this site’s home page, with the rule that detects it.',
      },
      {
        es: 'Técnicas clasificadas con MITRE ATT&CK, reputación de las direcciones en AbuseIPDB y VirusTotal, y comparación del minero con un informe público de Joe Sandbox de la misma familia. Suricata marcó firmas de más de diez CVE: son intentos registrados, no explotaciones confirmadas.',
        en: 'Techniques classified with MITRE ATT&CK, address reputation in AbuseIPDB and VirusTotal, and a comparison of the miner with a public Joe Sandbox report on the same family. Suricata flagged signatures for more than ten CVEs: those are logged attempts, not confirmed exploitation.',
      },
    ],
    stack: ['T-Pot 24.04', 'Docker', 'Elasticsearch/Logstash/Kibana', 'Suricata', 'Cowrie', 'Dionaea', 'Heralding', 'GCP'],
    github: 'https://github.com/niconavares/Proyecto-Final-Bootcamp-KEEPCODING',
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
      es: 'Enseña lo que una web deja a la vista, y cómo se arregla',
      en: 'Shows what a website leaves in plain sight, and how to fix it',
    },
    meta: { es: 'Proyecto personal, abierto a cualquiera · 2026', en: 'Personal project, open to anyone · 2026' },
    bullets: [
      {
        es: 'Escribes un dominio y lo mira desde fuera, como haría cualquiera: correo, certificado, cabeceras, librerías, cookies y textos legales. Cada fallo sale con su prueba, la orden para comprobarlo tú mismo, el arreglo para copiar y sus referencias de OWASP, CWE y MITRE ATT&CK.',
        en: 'You type a domain and it looks at it from the outside, as anyone could: email, certificate, headers, libraries, cookies and legal texts. Every flaw comes with its proof, the command to check it yourself, the fix to copy and its OWASP, CWE and MITRE ATT&CK references.',
      },
      {
        es: 'Con esos fallos dibuja el camino que seguiría un atacante y dice, en cada paso, qué vería quien vigila. Si el paso deja rastro en los registros, trae la búsqueda de Splunk para encontrarlo. El resultado se descarga en PDF, CSV, JSON o como eventos en el formato de Elastic (ECS).',
        en: 'With those flaws it draws the path an attacker would follow and says, at every step, what a defender would see. If the step leaves a trace in the logs, it brings the Splunk search to find it. The result can be downloaded as PDF, CSV, JSON or as events in Elastic’s format (ECS).',
      },
      {
        es: 'Una página que visita la dirección que le digas es un blanco fácil, así que está escrita contando con que alguien intente abusar de ella: no puede conectarse a redes internas, cada análisis va aislado, con tiempo y memoria limitados, y hay un tope de usos. Antes de publicar un cambio pasa 112 pruebas automáticas; si falla una, no sale.',
        en: 'A page that visits whatever address you give it is an easy target, so it is written expecting someone to abuse it: it cannot connect to internal networks, each analysis runs isolated with limited time and memory, and usage is capped. Before a change goes live it runs 112 automated tests; if one fails, it does not ship.',
      },
      {
        es: 'La versión completa, que también mira puertos, ficheros olvidados y OSINT del dominio, corre solo en mi servidor de casa. La uso en webs mías o con permiso de su dueño.',
        en: 'The full version, which also looks at ports, forgotten files and domain OSINT, runs only on my home server. I use it on my own websites or with the owner’s permission.',
      },
    ],
    stack: ['Node.js', 'Express', 'Docker', 'WebGL', 'MITRE ATT&CK', 'OWASP Top 10', 'OSV', 'EPSS', 'CISA KEV', 'Splunk SPL', 'ECS'],
    link: { href: services.freeCheck.url, label: { es: 'Probarla con cualquier web', en: 'Try it on any website' } },
    more: [
      { href: '/informe-ejemplo.pdf', label: { es: 'Ver un informe de ejemplo en PDF', en: 'See a sample report as a PDF (in Spanish)' } },
      { href: `${services.freeCheck.url}por-dentro/`, label: { es: 'Cómo está protegida por dentro', en: 'How it is protected inside (in Spanish)' } },
    ],
    shots: [
      { src: 'auditpro-1', w: 1800, h: 1125, caption: { es: 'La versión completa: la huella de una tienda inventada, con una marca por cada comprobación', en: 'The full version: the fingerprint of a made-up shop, with one mark per check' } },
      { src: 'auditpro-2', w: 1800, h: 1125, caption: { es: 'Un paso del ataque, con lo que vería quien vigila y su búsqueda de Splunk', en: 'One step of the attack, with what a defender would see and its Splunk search' } },
      { src: 'auditpro-3', w: 1800, h: 1125, caption: { es: 'Un fallo abierto: qué se ha visto, cómo comprobarlo y el arreglo para copiar', en: 'One flaw, open: what was seen, how to check it and the fix to copy' } },
      { src: 'auditpro-4', w: 1800, h: 1125, caption: { es: 'La versión abierta, para mirar cualquier web', en: 'The open version, to look at any website' } },
      { src: 'auditpro-5', w: 1100, h: 1556, caption: { es: 'El resumen del informe en PDF (tienda inventada)', en: 'The PDF report’s summary page (made-up shop)' } },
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
    name: { es: 'Infraestructura SIEM Empresarial', en: 'Enterprise SIEM Infrastructure' },
    tagline: {
      es: 'Blue Team',
      en: 'Blue Team',
    },
    meta: {
      es: 'Proyecto KeepCoding · Enero 2026',
      en: 'KeepCoding Project · January 2026',
    },
    bullets: [
      {
        es: 'Red corporativa segmentada en 3 zonas sobre pfSense 2.7.2 (LAN, DMZ, DMZ2). Elastic Stack con Elastic Agent en endpoints Windows, honeypot Cowrie capturando intrusiones SSH reales y Suricata IDS/IPS. Dashboards en Kibana con correlación multifuente.',
        en: 'Corporate network segmented into 3 zones on pfSense 2.7.2 (LAN, DMZ, DMZ2). Elastic Stack with Elastic Agent on Windows endpoints, Cowrie honeypot capturing real SSH intrusions and Suricata IDS/IPS. Kibana dashboards with multi-source correlation.',
      },
    ],
    stack: ['pfSense', 'Elastic Stack', 'Elastic Agent', 'Cowrie', 'Suricata', 'Kibana'],
    github: 'https://github.com/niconavares/Blue-Team',
    shots: [
      { src: 'siem-cowrie', w: 1364, h: 898, caption: { es: 'Intrusión SSH real capturada por Cowrie en Kibana', en: 'Real SSH intrusion captured by Cowrie in Kibana' } },
      { src: 'siem-suricata', w: 1597, h: 872, caption: { es: 'Eventos de Suricata IDS/IPS ingeridos en el SIEM (4.642 docs)', en: 'Suricata IDS/IPS events ingested into the SIEM (4,642 docs)' } },
      { src: 'siem-3', w: 1390, h: 404, caption: { es: 'Logs de endpoint Windows (Elastic Agent) correlacionados en el SIEM', en: 'Windows endpoint logs (Elastic Agent) correlated in the SIEM' } },
    ],
  },
  {
    slug: 'analisis-forense',
    kind: 'investigacion',
    name: { es: 'Análisis Forense · DFIR', en: 'Forensic Analysis · DFIR' },
    tagline: {
      es: 'Forense de disco y memoria + respuesta a incidentes',
      en: 'Disk & memory forensics + incident response',
    },
    meta: {
      es: 'Proyecto KeepCoding · Mayo 2026',
      en: 'KeepCoding Project · May 2026',
    },
    bullets: [
      {
        es: 'Investigación forense de un incidente sobre una imagen de disco Windows (Win10_PC001.vmdk): identificación del equipo comprometido vía registro (hive SYSTEM), herramientas del atacante (nbtscan, xCmd, WMIBackdoor.ps1), recuperación de ficheros de la papelera y extracción/crackeo de credenciales de los hives SAM/SYSTEM con Mimikatz. Línea temporal del ataque con Prefetch y verificación de hash SHA-256. CTF de 28 retos completado.',
        en: 'Forensic investigation of an incident on a Windows disk image (Win10_PC001.vmdk): identifying the compromised host via the registry (SYSTEM hive), attacker tools (nbtscan, xCmd, WMIBackdoor.ps1), recovering files from the Recycle Bin and extracting/cracking credentials from the SAM/SYSTEM hives with Mimikatz. Attack timeline via Prefetch and SHA-256 hash verification. 28-challenge CTF completed.',
      },
      {
        es: 'Adquisición y análisis de memoria RAM con winpmem y Volatility 3: procesos (pslist/pstree), conexiones de red (netscan) y código inyectado (malfind). Detección de un proceso malicioso (svchost.exe lanzado desde explorer.exe) y su conexión C2, con extracción del binario (dumpfiles) y su hash. Análisis de metadatos EXIF de la evidencia.',
        en: 'RAM acquisition and analysis with winpmem and Volatility 3: processes (pslist/pstree), network connections (netscan) and injected code (malfind). Detection of a malicious process (svchost.exe spawned from explorer.exe) and its C2 connection, extracting the binary (dumpfiles) and its hash. EXIF metadata analysis of the evidence.',
      },
    ],
    stack: ['FTK Imager', 'Volatility 3', 'Mimikatz', 'winpmem', 'exiftool', 'Windows Registry', 'Prefetch'],
    github: 'https://github.com/niconavares/DFIR',
    shots: [
      { src: 'dfir-1', w: 1284, h: 924, caption: { es: 'Análisis del disco Win10_PC001.vmdk en FTK Imager (herramientas del atacante)', en: 'Analysis of the Win10_PC001.vmdk disk in FTK Imager (attacker tools)' } },
      { src: 'dfir-2', w: 1576, h: 2894, caption: { es: 'Análisis de metadatos EXIF de la evidencia (exiftool)', en: 'EXIF metadata analysis of the evidence (exiftool)' } },
    ],
  },
  {
    slug: 'malware-yara',
    kind: 'investigacion',
    name: { es: 'Análisis de Malware · Detección YARA', en: 'Malware Analysis · YARA Detection' },
    tagline: {
      es: 'Detección estática + análisis de ransomware en sandbox',
      en: 'Static detection + ransomware sandbox analysis',
    },
    meta: {
      es: 'Proyecto KeepCoding · Mayo 2026',
      en: 'KeepCoding Project · May 2026',
    },
    bullets: [
      {
        es: 'Sistema de detección estática que compila 1.641 reglas YARA de 5 fuentes de inteligencia (CAPEv2, Reversing Labs, Yara-Rules Project, BartBlaze, Elastic Security) mediante un script en Python, y las ejecuta sobre 101 muestras reales de MalwareBazaar. Resultado: 98/101 detectadas (97,03%), clasificando familias concretas — WannaCry, AsyncRAT, NjRAT, RedLine, IcedID, XWorm, DCRat, Stealc y Cobalt Strike.',
        en: 'Static detection system that compiles 1,641 YARA rules from 5 threat-intel sources (CAPEv2, Reversing Labs, Yara-Rules Project, BartBlaze, Elastic Security) via a Python script, and runs them against 101 real MalwareBazaar samples. Result: 98/101 detected (97.03%), classifying specific families — WannaCry, AsyncRAT, NjRAT, RedLine, IcedID, XWorm, DCRat, Stealc and Cobalt Strike.',
      },
      {
        es: 'Complementado con análisis dinámico de una muestra de ransomware en sandbox profesional (CAPEv2), documentando comportamiento e IOCs.',
        en: 'Complemented with dynamic analysis of a ransomware sample in a professional sandbox (CAPEv2), documenting behavior and IOCs.',
      },
    ],
    stack: ['YARA', 'Python', 'MalwareBazaar', 'CAPEv2', 'MISP', 'Threat Intel', 'IOCs'],
    github: 'https://github.com/niconavares/Analisis-de-Malware',
    shots: [
      { src: 'malware-1', w: 1686, h: 1546, caption: { es: '1.641 reglas YARA compiladas y 97,03% de detección sobre 101 muestras reales de MalwareBazaar', en: '1,641 YARA rules compiled, 97.03% detection over 101 real MalwareBazaar samples' } },
      { src: 'malware-2', w: 1750, h: 1364, caption: { es: 'Cadena de ataque de BadRabbit mapeada a MITRE ATT&CK (análisis dinámico en sandbox CAPEv2)', en: 'BadRabbit attack chain mapped to MITRE ATT&CK (dynamic analysis in CAPEv2 sandbox)' } },
      { src: 'malware-3', w: 1718, h: 1520, caption: { es: 'IOCs exportados a MISP y stack de análisis (CAPEv2, KVM, VirusTotal, MITRE ATT&CK)', en: 'IOCs exported to MISP and analysis stack (CAPEv2, KVM, VirusTotal, MITRE ATT&CK)' } },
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
      es: 'Auditoría caja negra — 13 vulnerabilidades, acceso root',
      en: 'Black-box audit — 13 vulnerabilities, root access',
    },
    meta: {
      es: 'Proyecto KeepCoding · Febrero 2026',
      en: 'KeepCoding Project · February 2026',
    },
    bullets: [
      {
        es: 'Auditoría de seguridad de caja negra sobre Metasploitable 2 siguiendo OWASP, PTES y OSSTMM. Se identificaron y explotaron 13 vulnerabilidades (8 críticas, CVSS 9.0–10.0), obteniendo acceso root por 6 vectores distintos (vsFTPd 2.3.4 backdoor, Samba, Java-RMI 1099, NFS, entre otros).',
        en: 'Black-box security audit of Metasploitable 2 following OWASP, PTES and OSSTMM. 13 vulnerabilities identified and exploited (8 critical, CVSS 9.0–10.0), obtaining root access through 6 different vectors (vsFTPd 2.3.4 backdoor, Samba, Java-RMI 1099, NFS, and more).',
      },
      {
        es: 'Reconocimiento con Nmap y Nikto, explotación con Metasploit y sesiones meterpreter, y documentación del impacto en el negocio y la remediación en un informe profesional.',
        en: 'Reconnaissance with Nmap and Nikto, exploitation with Metasploit and meterpreter sessions, and documentation of business impact and remediation in a professional report.',
      },
    ],
    stack: ['Nmap', 'Metasploit', 'Nikto', 'Hydra', 'enum4linux', 'Meterpreter', 'OWASP/PTES'],
    github: 'https://github.com/niconavares/Pentesting',
    shots: [
      { src: 'pentesting-1', w: 654, h: 775, caption: { es: 'Escaneo de puertos y servicios con Nmap', en: 'Port and service scanning with Nmap' } },
      { src: 'pentesting-2', w: 1537, h: 909, caption: { es: 'Explotación con Metasploit (módulo mysql_login)', en: 'Exploitation with Metasploit (mysql_login module)' } },
      { src: 'pentesting-3', w: 988, h: 280, caption: { es: 'Acceso root conseguido (uid=0) vía backdoor de vsFTPd 2.3.4', en: 'Root access obtained (uid=0) via vsFTPd 2.3.4 backdoor' } },
    ],
  },
  {
    slug: 'bug-bounty',
    kind: 'ataque',
    name: { es: 'Auditoría Bug Bounty · UPS (HackerOne)', en: 'Bug Bounty Audit · UPS (HackerOne)' },
    tagline: {
      es: 'Reconocimiento y análisis de vulnerabilidades',
      en: 'Reconnaissance and vulnerability analysis',
    },
    meta: {
      es: 'Programa Bug Bounty · Feb – Mar 2026',
      en: 'Bug Bounty Program · Feb – Mar 2026',
    },
    bullets: [
      {
        es: 'Reconocimiento dentro del alcance del programa público de UPS en HackerOne: 2.568 subdominios localizados, 76 activos y 730 hallazgos con Nuclei, ordenados por gravedad en un informe profesional de 25 páginas.',
        en: 'Reconnaissance within the scope of the public UPS programme on HackerOne: 2,568 subdomains found, 76 active and 730 Nuclei findings, ranked by severity in a professional 25-page report.',
      },
      {
        es: 'El detalle de los fallos no se publica aquí: en un programa así, eso le corresponde a la empresa afectada.',
        en: 'The specifics of the flaws are not published here: in a programme like this, that is up to the affected company.',
      },
    ],
    stack: ['ShuffleDNS', 'HTTPx', 'Nuclei', 'Masscan', 'Nmap', 'Subzy', 'Maltego', 'SpiderFoot'],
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
      es: 'Proyecto KeepCoding · Enero 2026',
      en: 'KeepCoding Project · January 2026',
    },
    bullets: [
      {
        es: '15 retos resueltos en Python cubriendo el espectro completo de criptografía aplicada: AES-CBC y AES-GCM (cifrado simétrico), ChaCha20-Poly1305 (AEAD), RSA-OAEP (asimétrico), firmas digitales (RSA y Ed25519), JWT (seguridad de tokens), HMAC, HKDF (derivación de claves), hashing (SHA-2/SHA-3, efecto avalancha), PGP/GPG y bloques TR-31 (entornos bancarios).',
        en: '15 challenges solved in Python covering the full applied cryptography spectrum: AES-CBC and AES-GCM (symmetric), ChaCha20-Poly1305 (AEAD), RSA-OAEP (asymmetric), digital signatures (RSA and Ed25519), JWT (token security), HMAC, HKDF (key derivation), hashing (SHA-2/SHA-3, avalanche effect), PGP/GPG and TR-31 key blocks (banking environments).',
      },
      {
        es: 'Incluye análisis de seguridad de contraseñas (Argon2 vs SHA-1), diseño de API REST segura con AES-GCM, y un escenario corporativo de correo cifrado y firmado con GPG.',
        en: 'Includes password security analysis (Argon2 vs SHA-1), secure REST API design with AES-GCM, and a corporate email scenario with encrypted and signed messages using GPG.',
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
      es: 'Clasificación supervisada sobre 40.000 incidencias de ciberataques',
      en: 'Supervised classification on 40,000 cyber-attack incidents',
    },
    meta: {
      es: 'Proyecto KeepCoding · Abril 2026',
      en: 'KeepCoding Project · April 2026',
    },
    bullets: [
      {
        es: 'Problema de clasificación supervisada sobre un dataset real de 40.000 incidencias y 25 columnas: predecir la acción tomada (Blocked, Ignored, Logged) ante un ciberataque. Exploración de datos, preprocesamiento (eliminación de columnas, nulos a binarios, LabelEncoder), análisis visual con histogramas y heatmaps de correlación.',
        en: 'Supervised classification on a real dataset of 40,000 incidents and 25 columns: predicting the action taken (Blocked, Ignored, Logged) against a cyber-attack. Data exploration, preprocessing (column removal, null-to-binary, LabelEncoder), visual analysis with histograms and correlation heatmaps.',
      },
      {
        es: '4 modelos entrenados: KNN, Regresión Logística, Árbol de Decisión y Random Forest. Se aplicó GridSearchCV, StandardScaler, Feature Importance y visualización del árbol. Conclusión documentada: las features del dataset no contenían información predictiva suficiente (~33% = azar con 3 clases), demostrando pensamiento crítico sobre los datos.',
        en: '4 models trained: KNN, Logistic Regression, Decision Tree and Random Forest. Applied GridSearchCV, StandardScaler, Feature Importance and tree visualization. Documented conclusion: the dataset features did not contain sufficient predictive information (~33% = chance with 3 classes), demonstrating critical thinking about data quality.',
      },
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    github: 'https://github.com/niconavares/Machine-Learning',
    shots: [
      { src: 'ml-1', w: 1632, h: 936, caption: { es: 'Dataset real de intrusiones de red: puertos, protocolo, anomaly scores y tipo de ataque', en: 'Real network-intrusion dataset: ports, protocol, anomaly scores and attack type' } },
      { src: 'ml-2', w: 1418, h: 930, caption: { es: 'Preprocesamiento: codificación de variables categóricas con LabelEncoder', en: 'Preprocessing: encoding categorical variables with LabelEncoder' } },
      { src: 'ml-3', w: 1800, h: 1265, caption: { es: 'Búsqueda de hiperparámetros de KNN con GridSearchCV (accuracy ~0,34: features sin poder predictivo)', en: 'KNN hyperparameter search with GridSearchCV (accuracy ~0.34: features without predictive power)' } },
    ],
  },
  {
    slug: 'recon-dashboard',
    kind: 'herramientas',
    name: 'Recon Dashboard',
    tagline: {
      es: 'Pipeline de reconocimiento automatizado + dashboard Streamlit',
      en: 'Automated recon pipeline + Streamlit dashboard',
    },
    meta: {
      es: 'Herramienta propia · 2026',
      en: 'Custom tool · 2026',
    },
    bullets: [
      {
        es: 'Pipeline de reconocimiento automatizado para Bug Bounty y Red Team: un solo comando lanza 20+ herramientas (subfinder, nuclei, ffuf, nmap, masscan, httpx…) y alimenta un dashboard Streamlit interactivo para gestionar campañas completas.',
        en: 'Automated recon pipeline for Bug Bounty and Red Team: a single command launches 20+ tools (subfinder, nuclei, ffuf, nmap, masscan, httpx…) and feeds an interactive Streamlit dashboard to manage full campaigns.',
      },
    ],
    stack: ['Bash', 'Python', 'Streamlit', 'Docker', 'Subfinder', 'Nuclei', 'FFuf', 'Nmap'],
    github: 'https://github.com/niconavares/recon-dashboard',
  },
  {
    slug: 'nanoclaw',
    kind: 'herramientas',
    name: 'NanoClaw',
    tagline: {
      es: 'Agente IA multi-plataforma con Anthropic Agents SDK',
      en: 'Multi-platform AI agent with Anthropic Agents SDK',
    },
    meta: {
      es: 'Proyecto personal · 2026',
      en: 'Personal project · 2026',
    },
    bullets: [
      {
        es: 'Alternativa ligera a OpenClaw que ejecuta agentes IA en contenedores aislados por seguridad. Se conecta a WhatsApp, Telegram, Slack, Discord y Gmail, con memoria persistente y tareas programadas. Construido sobre el SDK de Agentes de Anthropic.',
        en: 'Lightweight alternative to OpenClaw that runs AI agents in isolated containers for security. Connects to WhatsApp, Telegram, Slack, Discord and Gmail, with persistent memory and scheduled jobs. Built on Anthropic\'s Agents SDK.',
      },
    ],
    stack: ['Python', 'Anthropic SDK', 'Docker', 'WhatsApp', 'Telegram', 'Slack', 'Discord'],
    github: 'https://github.com/niconavares/nanoclaw',
  },
  {
    slug: 'infraestructura',
    kind: 'base',
    name: { es: 'Infraestructura y Servicios', en: 'Infrastructure and Services' },
    tagline: {
      es: '5 despliegues reales: VPN, cloud, monitorización, gestión y HTTPS',
      en: '5 real deployments: VPN, cloud, monitoring, management and HTTPS',
    },
    meta: {
      es: 'Proyectos KeepCoding · 2025–2026',
      en: 'KeepCoding Projects · 2025–2026',
    },
    bullets: [
      {
        es: 'Servidor OpenVPN completo con CA propia, certificados de servidor/cliente y pruebas de conexión. Nextcloud con MySQL en Docker Compose (almacenamiento cloud self-hosted). Zabbix 7.0 con MySQL 8 para monitorización de infraestructura. Redmine 6.1 instalación manual con Ruby/rbenv/MariaDB/Passenger. Apache con HTTPS, Let\'s Encrypt y dominio DuckDNS accesible desde Internet.',
        en: 'Full OpenVPN server with custom CA, server/client certificates and connection tests. Nextcloud with MySQL on Docker Compose (self-hosted cloud storage). Zabbix 7.0 with MySQL 8 for infrastructure monitoring. Redmine 6.1 manual installation with Ruby/rbenv/MariaDB/Passenger. Apache with HTTPS, Let\'s Encrypt and DuckDNS domain accessible from the Internet.',
      },
    ],
    stack: ['OpenVPN', 'Docker', 'Nextcloud', 'Zabbix', 'Redmine', 'Apache', 'Let\'s Encrypt'],
    github: 'https://github.com/niconavares/openvpn-server',
  },
];

export type OtherProject = { name: string | L10n; desc: L10n; github: string };

export const otherProjects: OtherProject[] = [
  {
    name: 'VULNES',
    desc: {
      es: 'Plataforma web de CVEs en español con IA local (Ollama + gemma2:2b) · Next.js + Supabase',
      en: 'Spanish-language CVE web platform with local AI (Ollama + gemma2:2b) · Next.js + Supabase',
    },
    github: 'https://github.com/niconavares/vulnes',
  },
  {
    name: 'VANTAGE',
    desc: {
      es: 'Plataforma full-stack de auditoría de redes con IA (Django + Vue.js + Claude API)',
      en: 'Full-stack network audit platform with AI (Django + Vue.js + Claude API)',
    },
    github: 'https://github.com/niconavares/vantage',
  },
  {
    name: { es: 'Auditoría WebGoat', en: 'WebGoat Audit' },
    desc: {
      es: 'Ejercicios de seguridad web sobre la plataforma OWASP WebGoat',
      en: 'Web security exercises on the OWASP WebGoat platform',
    },
    github: 'https://github.com/niconavares/Auditoria-WebGoat-KeepCoding',
  },
  {
    name: 'DevSecOps Lab',
    desc: {
      es: 'App Python para laboratorio de DevSecOps (CI/CD seguro)',
      en: 'Python app for DevSecOps lab (secure CI/CD)',
    },
    github: 'https://github.com/niconavares/python-app-devsecops-ed11-niconavares',
  },
  {
    name: 'Nextcloud Docker',
    desc: {
      es: 'Despliegue de Nextcloud + MySQL con Docker Compose',
      en: 'Nextcloud + MySQL deployment with Docker Compose',
    },
    github: 'https://github.com/niconavares/nextcloud-docker',
  },
  {
    name: 'Zabbix Docker',
    desc: {
      es: 'Zabbix 7.0 + MySQL 8 con Docker Compose (monitorización)',
      en: 'Zabbix 7.0 + MySQL 8 with Docker Compose (monitoring)',
    },
    github: 'https://github.com/niconavares/zabbix-docker',
  },
  {
    name: 'Redmine',
    desc: {
      es: 'Instalación manual de Redmine 6.1 con Ruby, rbenv, MariaDB y Passenger',
      en: 'Manual Redmine 6.1 install with Ruby, rbenv, MariaDB and Passenger',
    },
    github: 'https://github.com/niconavares/redmine-manual-install',
  },
  {
    name: 'Apache HTTPS',
    desc: {
      es: 'Servidor Apache con HTTPS, Let\'s Encrypt y dominio DuckDNS',
      en: 'Apache server with HTTPS, Let\'s Encrypt and DuckDNS domain',
    },
    github: 'https://github.com/niconavares/apache-https-duckdns',
  },
];
