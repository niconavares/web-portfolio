// Textos de la portada. No inventar datos: cada cifra tiene su origen.
//  · Totales del servidor trampa: informe de SOCEmpire (github.com/niconavares/Proyecto-Final-Bootcamp-KEEPCODING).
//  · Muestra de 10.000 registros y sesión be56ade6a502: contadas en cowrie.json, el fichero en bruto del mismo repositorio.
//  · Técnicas: MITRE ATT&CK Enterprise v20.2 (diciembre de 2026).
import type { L10n } from './site';

const t = (es: string, en: string): L10n => ({ es, en });

/** Un punto en pantalla = 100 ataques. La suma de `bars` es el total que se enseña. */
export const bars: { n: number; label: L10n; tech: string }[] = [
  { n: 465000, label: t('Entrar adivinando la contraseña', 'Guessing the password'), tech: 'Cowrie · SSH/Telnet' },
  { n: 457000, label: t('Probar puertas al azar', 'Trying doors at random'), tech: 'Honeytrap' },
  { n: 123000, label: t('Carpetas compartidas y bases de datos', 'Shared folders and databases'), tech: 'Dionaea · SMB, MySQL' },
  { n: 75000, label: t('Manejar el ordenador a distancia', 'Taking remote control'), tech: 'Heralding · VNC' },
  { n: 12000, label: t('Fallos en páginas web', 'Flaws in websites'), tech: 'H0neytr4p · HTTP' },
];
export const totalAttacks = bars.reduce((s, b) => s + b.n, 0);

export const stage = {
  hero: {
    title: [t('Dejé que me atacaran', 'I let them attack me'), t('para aprender a defender.', 'to learn how to defend.')],
    lead: t(
      'Soy Nicolás Navares, analista de ciberseguridad junior. Mi servidor trampa recibió más de un millón de ataques y estudié a quien consiguió entrar. Busco mi primer puesto en un SOC o en un Blue Team.',
      'I’m Nicolás Navares, a junior cybersecurity analyst. My decoy server took more than a million attacks, and I studied the ones who got in. I’m looking for my first job in a SOC or on a Blue Team.',
    ),
    cta: t('Ver cómo trabajo', 'See how I work'),
    brief: t('Solo tengo 30 segundos', 'I only have 30 seconds'),
    hint: t('Baja: cada punto son 100 de esos ataques', 'Scroll: each dot is 100 of those attacks'),
    alt: t('Retrato de Nicolás Navares', 'Portrait of Nicolás Navares'),
  },
  alone: {
    title: t('Dejé un servidor solo en Internet.', 'I left a server alone on the Internet.'),
    text: t(
      'Recién creado, sin anunciarlo y sin nada que robar. El primer ataque tardó menos de 5 minutos.',
      'Brand new, unannounced, nothing worth stealing. The first attack took less than 5 minutes.',
    ),
    note: t(
      'Proyecto final del bootcamp, hecho entre dos. Mi parte: el despliegue, los datos y el malware.',
      'Bootcamp final project, done by two people. My part: the deployment, the data and the malware.',
    ),
  },
  million: {
    title: t('ataques en 16 días.', 'attacks in 16 days.'),
    text: t('En esta pantalla hay 11.320 puntos. Cada uno son 100 ataques.', 'There are 11,320 dots on this screen. Each one is 100 attacks.'),
  },
  world: {
    title: t('Llegaban de más de 30 países.', 'They came from more than 30 countries.'),
    text: t(
      '13.659 direcciones distintas. Casi todo eran programas automáticos: no miran si eres un banco o una peluquería.',
      '13,659 different addresses. Nearly all of it was automated: these programs don’t check whether you’re a bank or a hair salon.',
    ),
    note: t('Las líneas salen de los diez países con más ataques.', 'The lines start from the ten countries with the most attacks.'),
  },
  tried: { title: t('Esto es lo que probaban.', 'This is what they tried.') },
  password: {
    key: '123456',
    text: t('La contraseña que más probaron para entrar a distancia. Seis teclas seguidas.', 'The password they tried most to get in remotely. Six keys in a row.'),
  },
  sample: {
    title: t('Me quedé con 10.000 registros.', 'I kept 10,000 records.'),
    text: t(
      'De dos días distintos, para estudiarlos a fondo. Ahora cada punto es un registro. En naranja, las 85 veces que alguien acertó la contraseña.',
      'From two different days, to study them closely. Now each dot is one record. In orange, the 85 times someone got the password right.',
    ),
  },
  /** Sesiones de la muestra. El número baja a la vez que caen los puntos. */
  funnel: [
    { n: 85, label: t('veces acertaron la contraseña.', 'times they got the password right.') },
    { n: 47, label: t('escribieron alguna orden.', 'typed a command.') },
    { n: 39, label: t('se dejaron una llave para volver.', 'left themselves a key to come back.') },
    { n: 1, label: t('trajo un minero de criptomonedas.', 'brought a cryptocurrency miner.') },
  ],
  skip: t('Saltar la historia', 'Skip the story'),
};

/* ---------------------------------------------------------------------
   El caso: una sesión real del servidor trampa, con las horas del registro (UTC).
   `at` son los milisegundos desde que se conecta.
   --------------------------------------------------------------------- */
export type CaseLine = { at: number; time: string; step: number; kind: 'net' | 'cmd' | 'file' | 'end'; text: L10n; hash?: string };

const same = (s: string) => t(s, s);
export const intrusion = {
  session: 'be56ade6a502',
  length: 7821,
  /** Desde que manda la orden hasta que se desconecta. */
  burst: 70,
  title: t('segundos', 'seconds'),
  lead: t(
    'Domingo 28 de junio de 2026, de madrugada. Alguien entra en mi servidor trampa, se lo queda y se va. Míralo a velocidad real.',
    'Sunday 28 June 2026, in the small hours. Someone gets into my decoy server, takes it over and leaves. Watch it at real speed.',
  ),
  busy: t('mientras, sube sus ficheros', 'uploading its files meanwhile'),
  again: t('Verlo otra vez', 'Watch it again'),
  lines: [
    { at: 0, time: '02:16:28.994', step: 0, kind: 'net', text: t('conexión desde 130.12.180[.]51, Países Bajos', 'connection from 130.12.180[.]51, the Netherlands') },
    { at: 1, time: '02:16:28.995', step: 0, kind: 'net', text: t('programa: SSH-2.0-Go', 'client: SSH-2.0-Go') },
    { at: 148, time: '02:16:29.143', step: 0, kind: 'net', text: t('root / password: correcto', 'root / password: accepted') },
    { at: 7750, time: '02:16:36.744', step: 2, kind: 'cmd', text: same('chmod +x clean.sh; sh clean.sh; rm -rf clean.sh') },
    { at: 7750, time: '', step: 2, kind: 'cmd', text: same('chmod +x setup.sh; sh setup.sh; rm -rf setup.sh') },
    { at: 7750, time: '', step: 3, kind: 'cmd', text: same('mkdir -p ~/.ssh; chattr -ia ~/.ssh/authorized_keys') },
    { at: 7750, time: '', step: 3, kind: 'cmd', text: same('echo "ssh-rsa AAAAB3Nz…kUMRr rsa-key-20230629" > ~/.ssh/authorized_keys') },
    { at: 7750, time: '', step: 3, kind: 'cmd', text: same('chattr +ai ~/.ssh/authorized_keys') },
    { at: 7750, time: '', step: 4, kind: 'cmd', text: same('uname -a; echo -e "\\x61\\x75\\x74\\x68\\x5F\\x6F\\x6B\\x0A"') },
    { at: 7790, time: '02:16:36.784', step: 2, kind: 'file', text: same('clean.sh'), hash: '197c74408e15bd1168105f564f96aace4fd4819961b724630bf5a6be4878daf8' },
    { at: 7796, time: '02:16:36.790', step: 1, kind: 'file', text: same('redtail.arm7'), hash: '3625d068896953595e75df328676a08bc071977ac1ff95d44b745bbcb7018c6f' },
    { at: 7803, time: '02:16:36.797', step: 1, kind: 'file', text: same('redtail.arm8'), hash: 'dbb7ebb960dc0d5a480f97ddde3a227a2d83fcaca7d37ae672e6a0a6785631e9' },
    { at: 7811, time: '02:16:36.805', step: 1, kind: 'file', text: same('redtail.i686'), hash: '048e374baac36d8cf68dd32e48313ef8eb517d647548b1bf5f26d2d0e2e3cdc7' },
    { at: 7819, time: '02:16:36.813', step: 1, kind: 'file', text: same('redtail.x86_64'), hash: '59c29436755b0778e968d49feeae20ed65f5fa5e35f9f7965b8ed93420db91e5' },
    { at: 7820, time: '02:16:36.814', step: 2, kind: 'file', text: same('setup.sh'), hash: '783adb7ad6b16fe9818f3e6d48b937c3ca1994ef24e50865282eeedeab7e0d59' },
    { at: 7821, time: '02:16:36.815', step: 5, kind: 'end', text: t('se desconecta', 'disconnects') },
  ] as CaseLine[],

  slow: t('Ahora, despacio.', 'Now, slowly.'),
  steps: [
    {
      title: t('Entra a la primera', 'In at the first try'),
      text: t(
        'root / password, y dentro. En los registros no hay ni un fallo suyo antes: no estaba adivinando, venía con la clave aprendida.',
        'root / password, and it’s in. The records hold no failed try from that address before it: it wasn’t guessing, it came already knowing the password.',
      ),
      tags: ['T1078 Valid Accounts'],
    },
    {
      title: t('Trae el minero en cuatro tallas', 'It brings the miner in four sizes'),
      text: t(
        'Sube seis ficheros. Cuatro son el mismo programa, Redtail, preparado para cuatro procesadores distintos. No sabe en qué máquina ha caído, y le da igual.',
        'It uploads six files. Four of them are the same program, Redtail, built for four different processors. It doesn’t know what machine it has landed on, and it doesn’t care.',
      ),
      tags: ['T1105 Ingress Tool Transfer'],
    },
    {
      title: t('Lo lanza y borra el rastro', 'It runs them and wipes the trail'),
      text: t(
        'Ejecuta clean.sh y setup.sh y los elimina en la misma línea. Quien llegue después ya no los encuentra.',
        'It runs clean.sh and setup.sh and deletes them in the same line. Whoever comes later won’t find them.',
      ),
      tags: ['T1059.004 Unix Shell', 'T1070.004 File Deletion'],
    },
    {
      title: t('Se deja una llave', 'It leaves itself a key'),
      text: t(
        'Cambia las llaves SSH del servidor por la suya y la bloquea con chattr +ai para que nadie la borre. A partir de ahí, cambiar la contraseña ya no lo echa.',
        'It replaces the server’s SSH keys with its own and locks the file with chattr +ai so nobody can remove it. From then on, changing the password won’t throw it out.',
      ),
      tags: ['T1098.004 SSH Authorized Keys', 'T1222.002 Linux and Mac Permissions'],
    },
    {
      title: t('Avisa de que ha funcionado', 'It reports success'),
      text: t(
        'Eso último que escribe no es basura. En hexadecimal pone auth_ok: es la señal para que su programa se apunte un servidor más.',
        'That last thing it types isn’t garbage. In hexadecimal it reads auth_ok: the signal for its program to score one more server.',
      ),
      tags: ['T1082 System Information Discovery'],
      hex: ['61', '75', '74', '68', '5F', '6F', '6B'],
    },
    {
      title: t('Nadie llega a tiempo', 'Nobody is that fast'),
      text: t(
        'Desde esa orden hasta que se desconecta pasan 70 milésimas de segundo. Mirando una pantalla no se llega. Con una regla, sí.',
        'From that command to the disconnection, 70 thousandths of a second go by. Watching a screen, you’re too late. With a rule, you aren’t.',
      ),
      tags: [],
    },
  ] as { title: L10n; text: L10n; tags: string[]; hex?: string[] }[],

  rule: {
    title: t('La regla que lo caza', 'The rule that catches it'),
    lead: t(
      'En esos registros hay 780 órdenes. Cada punto es una.',
      'There are 780 commands in those records. Each dot is one.',
    ),
    code: [
      { text: 'index=cowrie eventid="cowrie.command.input"', left: 780, note: t('órdenes', 'commands') },
      { text: 'input="*authorized_keys*"', left: 39, note: t('tocan las llaves del servidor', 'touch the server’s keys') },
      { text: 'input="*chattr*"', left: 1, note: t('además las bloquea: es esta', 'also locks them: it’s this one') },
    ],
    foot: t(
      'Búsqueda en Splunk (SPL), comprobada sobre los datos en bruto.',
      'Splunk search (SPL), checked against the raw data.',
    ),
  },

  ticket: {
    title: t('Lo que dejaría escrito', 'What I’d write down'),
    lead: t(
      'Para que quien entre en el turno siguiente no tenga que preguntarme nada.',
      'So that whoever starts the next shift doesn’t have to ask me anything.',
    ),
    verdict: t('Se escala', 'Escalate'),
    kind: t('Verdadero positivo. Gravedad alta.', 'True positive. High severity.'),
    what: {
      h: t('Qué ha pasado', 'What happened'),
      p: t(
        'Entrada por SSH como root con una contraseña débil. Sube el minero Redtail y deja una llave propia para volver.',
        'SSH login as root with a weak password. It uploads the Redtail miner and leaves its own key to come back.',
      ),
    },
    todo: {
      h: t('Qué hay que hacer', 'What needs doing'),
      items: [
        t('Aislar el equipo de la red, sin apagarlo: la memoria también es una prueba.', 'Take the machine off the network without switching it off: memory is evidence too.'),
        t('Quitar esa llave y revisar las de los demás usuarios. Primero chattr -ia; si no, no se deja borrar.', 'Remove that key and check every other user’s. chattr -ia first; otherwise it can’t be deleted.'),
        t('Buscar los seis ficheros y la misma llave en el resto de servidores.', 'Look for the six files and the same key on every other server.'),
        t('Reinstalar desde una copia limpia. Un equipo así no se limpia: se sustituye.', 'Rebuild from a clean copy. You don’t clean a machine like this: you replace it.'),
        t('Cerrar la puerta: SSH solo con llave y sin entrada directa como root.', 'Shut the door: SSH with keys only, and no direct root login.'),
      ],
    },
    unknown: {
      h: t('Lo que no sé', 'What I don’t know'),
      p: t(
        'Qué hacen clean.sh y setup.sh por dentro: el registro guarda su huella, no su contenido. El minero no llegó a arrancar, porque Cowrie se hace pasar por un servidor pero no ejecuta lo que le suben.',
        'What clean.sh and setup.sh do inside: the log keeps their fingerprint, not their contents. The miner never started, because Cowrie pretends to be a server but doesn’t run what gets uploaded.',
      ),
    },
    iocs: {
      h: t('Indicadores', 'Indicators'),
      more: t('Descargarlos en CSV', 'Download them as CSV'),
      source: t('Ver los datos en bruto', 'See the raw data'),
    },
  },
};

export const iocs: { type: string; value: string; note: L10n }[] = [
  { type: 'IP', value: '130.12.180.51', note: t('AS202412, Países Bajos. Dato de junio de 2026', 'AS202412, the Netherlands. As of June 2026') },
  { type: 'HASSH', value: '5f904648ee8964bef0e8834012e26003', note: t('Huella del programa con el que entra', 'Fingerprint of the client it uses') },
  { type: 'SSH key', value: 'rsa-key-20230629', note: t('Nombre de la llave que deja', 'Name of the key it leaves') },
  ...intrusion.lines.filter((l) => l.hash).map((l) => ({ type: 'SHA-256', value: l.hash!, note: l.text })),
];

/* --------------------------------------------------------------------- */
export const brief = {
  title: t('Si solo tienes 30 segundos', 'If you only have 30 seconds'),
  text: t(
    'Busco mi primer puesto de analista en un *SOC* o en un *Blue* *Team.* Llevo desde *2006* en tecnología: tuve mi propia tienda de informática, dirigí la sección de informática de un Worten y pasé al soporte de primera línea en un distribuidor oficial de Apple. En 2026 terminé el bootcamp de ciberseguridad de KeepCoding y aprobé el *BTJA.* Ahora preparo el *BTL1.* En casa tengo un SOC montado con *Splunk.*',
    'I’m looking for my first analyst job in a *SOC* or on a *Blue* *Team.* I’ve been in tech since *2006:* I had my own computer shop, ran the IT section of a Worten store and moved to first-line support at an official Apple reseller. In 2026 I finished KeepCoding’s cybersecurity bootcamp and passed the *BTJA.* I’m now preparing for the *BTL1.* At home I run a SOC built on *Splunk.*',
  ),
  facts: [
    { k: t('Puesto', 'Role'), v: t('Analista SOC N1, Blue Team junior', 'SOC L1 analyst, junior Blue Team') },
    { k: t('Dónde', 'Where'), v: t('En remoto, desde Tenerife', 'Remote, from Tenerife') },
    { k: t('Horario', 'Hours'), v: t('Turnos 24/7', '24/7 shifts') },
    { k: t('Cuándo', 'When'), v: t('Ya', 'Now') },
  ],
  cv: t('Ver el CV completo', 'See the full CV'),
  write: t('Escribirme', 'Write to me'),
};

/* ---------------------------------------------------------------------
   El turno: cinco alertas inventadas. Direcciones reservadas para ejemplos (RFC 5737) y privadas.
   --------------------------------------------------------------------- */
export type Alert = { time: string; source: L10n; title: L10n; facts: L10n[]; close: boolean; why: L10n; first: L10n };
export const shift = {
  title: t('Ahora decide tú.', 'Now you decide.'),
  lead: t(
    'Cinco alertas de un turno de noche. Ciérralas o escálalas, y te cuento qué haría yo.',
    'Five alerts from a night shift. Close them or escalate them, and I’ll tell you what I’d do.',
  ),
  note: t('Las alertas son inventadas.', 'The alerts are made up.'),
  close: t('Cerrar', 'Close'),
  raise: t('Escalar', 'Escalate'),
  sameClose: t('Yo también la cerraría.', 'I’d close it too.'),
  sameRaise: t('Yo también la escalaría.', 'I’d escalate it too.'),
  otherClose: t('Yo la cerraría.', 'I’d close it.'),
  otherRaise: t('Yo la escalaría.', 'I’d escalate it.'),
  first: t('Lo primero que miraría', 'First thing I’d check'),
  next: t('Siguiente', 'Next'),
  finish: t('Ver el resultado', 'See the result'),
  of: t('de', 'of'),
  results: [
    { min: 5, text: t('Coincidimos en las cinco. Nos íbamos a entender.', 'We agree on all five. We’d get along.') },
    { min: 3, text: t('Coincidimos en {n} de 5. Las otras, mejor hablarlas.', 'We agree on {n} of 5. The others are worth a chat.') },
    { min: 0, text: t('Coincidimos en {n} de 5. Eso da para una buena entrevista.', 'We agree on {n} of 5. That would make a good interview.') },
  ],
  talk: t('Hablarlo', 'Talk about it'),
  again: t('Repetir el turno', 'Play the shift again'),
  alerts: [
    {
      time: '23:14',
      source: t('SSH', 'SSH'),
      title: t('Lluvia de contraseñas falladas', 'A storm of failed passwords'),
      facts: [
        t('412 intentos fallidos en 10 minutos', '412 failed attempts in 10 minutes'),
        t('Todos desde 203.0.113.24', 'All from 203.0.113.24'),
        t('El servidor solo admite llaves, no contraseñas', 'The server only accepts keys, not passwords'),
      ],
      close: true,
      why: t(
        'Si el servidor no acepta contraseñas, por ahí no se entra. Bloqueo la dirección, lo apunto y sigo.',
        'If the server doesn’t take passwords, there’s no way in there. I block the address, write it down and move on.',
      ),
      first: t('Que no haya ninguna entrada correcta en ese rato, venga de donde venga.', 'That there’s no successful login in that window, wherever it came from.'),
    },
    {
      time: '00:02',
      source: t('Cuentas', 'Accounts'),
      title: t('Marta está en dos sitios a la vez', 'Marta is in two places at once'),
      facts: [
        t('23:41, entra desde Santa Cruz de Tenerife', '23:41, logs in from Santa Cruz de Tenerife'),
        t('00:02, entra desde Toronto', '00:02, logs in from Toronto'),
        t('La segunda vez aceptó el aviso en su móvil', 'The second time she approved the prompt on her phone'),
      ],
      close: false,
      why: t(
        'Nadie cruza el Atlántico en 21 minutos. Que aceptara el aviso no me tranquiliza: a base de insistir, hay quien pulsa «sí». Pido que cierren sus sesiones y que alguien la llame por teléfono.',
        'Nobody crosses the Atlantic in 21 minutes. The approval doesn’t reassure me: keep insisting and some people will tap “yes”. I ask for her sessions to be closed and for someone to phone her.',
      ),
      first: t('Si usa una VPN con salida en Canadá. Es lo único que lo explicaría.', 'Whether she uses a VPN that exits in Canada. It’s the only thing that would explain it.'),
    },
    {
      time: '01:37',
      source: t('Equipo', 'Endpoint'),
      title: t('Word acaba de abrir PowerShell', 'Word has just opened PowerShell'),
      facts: [
        t('WINWORD.EXE lanza powershell.exe', 'WINWORD.EXE launches powershell.exe'),
        t('Ventana oculta y orden codificada en base64', 'Hidden window, command encoded in base64'),
        t('El documento llegó por correo hace 4 minutos', 'The document arrived by email 4 minutes ago'),
      ],
      close: false,
      why: t(
        'Word no necesita PowerShell para enseñar una factura. Lo escalo para aislar el equipo y busco a quién más le llegó ese correo.',
        'Word doesn’t need PowerShell to show an invoice. I escalate it to isolate the machine and look for who else got that email.',
      ),
      first: t('Qué dice la orden una vez descodificada, y si llegó a conectar con alguien.', 'What the command says once decoded, and whether it managed to connect to anyone.'),
    },
    {
      time: '03:00',
      source: t('Red', 'Network'),
      title: t('Alguien recorre los puertos de la red', 'Someone is sweeping the network’s ports'),
      facts: [
        t('1.000 puertos en 8 segundos', '1,000 ports in 8 seconds'),
        t('Desde 10.20.0.15, el escáner de la casa', 'From 10.20.0.15, the in-house scanner'),
        t('Tarea programada: martes, 03:00', 'Scheduled task: Tuesdays, 03:00'),
      ],
      close: true,
      why: t(
        'Es nuestro propio escáner haciendo su trabajo. La cierro y propongo una excepción para que no vuelva a gastar el tiempo de nadie.',
        'It’s our own scanner doing its job. I close it and suggest an exception so it doesn’t waste anyone’s time again.',
      ),
      first: t('Que hoy sea martes y que esa dirección siga siendo la suya.', 'That today is Tuesday and that the address still belongs to it.'),
    },
    {
      time: '04:26',
      source: t('Datos', 'Data'),
      title: t('El servidor de copias envía datos fuera', 'The backup server is sending data out'),
      facts: [
        t('14 GB hacia una dirección que no había salido nunca', '14 GB to an address never seen before'),
        t('A esa hora no hay ninguna copia programada', 'No backup is scheduled at that time'),
        t('Usa la cuenta de servicio de siempre', 'It uses the usual service account'),
      ],
      close: false,
      why: t(
        'No encajan ni la hora, ni el destino, ni la cantidad. Lo escalo para cortar esa conexión: una copia se puede repetir, pero los datos que salen no vuelven.',
        'The time, the destination and the amount are all wrong. I escalate it to cut the connection: a backup can be run again, but data that leaves doesn’t come back.',
      ),
      first: t('De quién es la dirección de destino y desde qué equipo se usó esa cuenta.', 'Who owns the destination address, and which machine used that account.'),
    },
  ] as Alert[],
};

/* ---------------------------------------------------------------------
   El mapa. `n` = técnicas de cada táctica en ATT&CK Enterprise v20.2, sin contar subtécnicas.
   --------------------------------------------------------------------- */
export const tactics: { id: string; name: L10n; n: number }[] = [
  { id: 'TA0043', name: t('Reconocer', 'Reconnaissance'), n: 12 },
  { id: 'TA0042', name: t('Preparar', 'Resource Development'), n: 9 },
  { id: 'TA0001', name: t('Entrar', 'Initial Access'), n: 11 },
  { id: 'TA0002', name: t('Ejecutar', 'Execution'), n: 22 },
  { id: 'TA0003', name: t('Quedarse', 'Persistence'), n: 22 },
  { id: 'TA0004', name: t('Ganar permisos', 'Privilege Escalation'), n: 13 },
  { id: 'TA0005', name: t('Esconderse', 'Stealth'), n: 31 },
  { id: 'TA0112', name: t('Anular defensas', 'Defense Impairment'), n: 18 },
  { id: 'TA0006', name: t('Robar claves', 'Credential Access'), n: 18 },
  { id: 'TA0007', name: t('Explorar', 'Discovery'), n: 34 },
  { id: 'TA0008', name: t('Moverse', 'Lateral Movement'), n: 9 },
  { id: 'TA0009', name: t('Recoger datos', 'Collection'), n: 17 },
  { id: 'TA0011', name: t('Dar órdenes', 'Command and Control'), n: 18 },
  { id: 'TA0010', name: t('Sacar datos', 'Exfiltration'), n: 10 },
  { id: 'TA0040', name: t('Hacer daño', 'Impact'), n: 15 },
];

/** `lab`: la he ejecutado yo, en laboratorio o con permiso. Si no, la he visto en un ataque o en una muestra. */
export type Technique = { id: string; name: string; in: string[]; proof: L10n; slug: string; lab?: boolean };
export const techniques: Technique[] = [
  { id: 'T1595', name: 'Active Scanning', in: ['TA0043'], lab: true, slug: 'bug-bounty', proof: t('Reconocimiento dentro del programa público de UPS en HackerOne: 76 subdominios activos revisados.', 'Reconnaissance within UPS’s public programme on HackerOne: 76 active subdomains checked.') },
  { id: 'T1590', name: 'Gather Victim Network Information', in: ['TA0043'], lab: true, slug: 'bug-bounty', proof: t('En el mismo programa: 2.568 subdominios localizados.', 'In the same programme: 2,568 subdomains found.') },
  { id: 'T1078', name: 'Valid Accounts', in: ['TA0001', 'TA0003', 'TA0004', 'TA0005'], slug: 'socempire', proof: t('85 entradas con contraseñas flojas en la muestra del servidor trampa.', '85 logins with weak passwords in the honeypot sample.') },
  { id: 'T1190', name: 'Exploit Public-Facing Application', in: ['TA0001'], lab: true, slug: 'metasploitable', proof: t('vsFTPd, Samba y Java RMI explotados en Metasploitable 2, hasta llegar a root.', 'vsFTPd, Samba and Java RMI exploited on Metasploitable 2, all the way to root.') },
  { id: 'T1059', name: 'Command and Scripting Interpreter', in: ['TA0002'], slug: 'socempire', proof: t('780 órdenes de atacantes registradas, desde un simple uname hasta scripts completos.', '780 attacker commands on record, from a plain uname to whole scripts.') },
  { id: 'T1053', name: 'Scheduled Task/Job', in: ['TA0002', 'TA0003', 'TA0004'], slug: 'malware-yara', proof: t('BadRabbit crea una tarea programada para sobrevivir al reinicio. Visto en CAPEv2.', 'BadRabbit creates a scheduled task to survive a reboot. Seen in CAPEv2.') },
  { id: 'T1569', name: 'System Services', in: ['TA0002'], lab: true, slug: 'shadow-surge', proof: t('Ejecución por servicio con smbexec contra un Windows 10 de mi laboratorio.', 'Service execution with smbexec against a Windows 10 in my lab.') },
  { id: 'T1098', name: 'Account Manipulation', in: ['TA0003', 'TA0004'], slug: 'socempire', proof: t('39 sesiones cambiaron las llaves SSH del servidor por las suyas.', '39 sessions replaced the server’s SSH keys with their own.') },
  { id: 'T1547', name: 'Boot or Logon Autostart Execution', in: ['TA0003', 'TA0004'], slug: 'malware-yara', proof: t('Arranque automático de BadRabbit, visto en CAPEv2.', 'BadRabbit’s automatic start, seen in CAPEv2.') },
  { id: 'T1543', name: 'Create or Modify System Process', in: ['TA0003', 'TA0004'], slug: 'malware-yara', proof: t('BadRabbit se instala como servicio de Windows. Visto en CAPEv2.', 'BadRabbit installs itself as a Windows service. Seen in CAPEv2.') },
  { id: 'T1055', name: 'Process Injection', in: ['TA0004', 'TA0005'], slug: 'malware-yara', proof: t('rundll32 inyecta código en otro proceso durante el ataque de BadRabbit.', 'rundll32 injects code into another process during the BadRabbit attack.') },
  { id: 'T1548', name: 'Abuse Elevation Control Mechanism', in: ['TA0004'], slug: 'malware-yara', proof: t('BadRabbit consigue permisos de SYSTEM en el sandbox.', 'BadRabbit gets SYSTEM privileges in the sandbox.') },
  { id: 'T1070', name: 'Indicator Removal', in: ['TA0005'], slug: 'socempire', proof: t('Redtail borra sus propios scripts; BadRabbit vacía los registros con wevtutil.', 'Redtail deletes its own scripts; BadRabbit clears the logs with wevtutil.') },
  { id: 'T1036', name: 'Masquerading', in: ['TA0005'], slug: 'analisis-forense', proof: t('Un svchost.exe colgando de explorer.exe: malware con nombre de confianza, encontrado en la memoria con Volatility.', 'A svchost.exe hanging from explorer.exe: malware under a trusted name, found in memory with Volatility.') },
  { id: 'T1222', name: 'File and Directory Permissions Modification', in: ['TA0112'], slug: 'socempire', proof: t('Redtail bloquea su llave con chattr +ai para que no se pueda borrar.', 'Redtail locks its key with chattr +ai so it can’t be deleted.') },
  { id: 'T1685', name: 'Disable or Modify Tools', in: ['TA0112'], slug: 'malware-yara', proof: t('BadRabbit estorba a las defensas del equipo. En mi informe sale con su código antiguo, T1562.', 'BadRabbit gets in the way of the machine’s defences. My report lists it under its old code, T1562.') },
  { id: 'T1110', name: 'Brute Force', in: ['TA0006'], slug: 'socempire', proof: t('1.873 contraseñas falladas en la muestra, 629 de ellas desde una sola dirección.', '1,873 failed passwords in the sample, 629 of them from a single address.') },
  { id: 'T1003', name: 'OS Credential Dumping', in: ['TA0006'], slug: 'analisis-forense', proof: t('Contraseñas sacadas de los ficheros SAM y SYSTEM de un disco Windows de prácticas.', 'Passwords recovered from the SAM and SYSTEM files of a practice Windows disk.') },
  { id: 'T1082', name: 'System Information Discovery', in: ['TA0007'], slug: 'socempire', proof: t('38 sesiones preguntan por el procesador y la memoria nada más entrar.', '38 sessions ask about the processor and memory as soon as they get in.') },
  { id: 'T1033', name: 'System Owner/User Discovery', in: ['TA0007'], slug: 'socempire', proof: t('whoami y w: las mismas 38 sesiones miran quién más hay conectado.', 'whoami and w: the same 38 sessions check who else is logged in.') },
  { id: 'T1057', name: 'Process Discovery', in: ['TA0007'], slug: 'socempire', proof: t('También con top, para ver qué hay en marcha.', 'With top too, to see what’s running.') },
  { id: 'T1046', name: 'Network Service Discovery', in: ['TA0007'], slug: 'homelab-soc', proof: t('Escaneos de Nmap que lanzo desde Kali y detecto en Splunk en tiempo real.', 'Nmap scans I launch from Kali and detect in Splunk in real time.') },
  { id: 'T1021', name: 'Remote Services', in: ['TA0008'], slug: 'malware-yara', proof: t('488 intentos de BadRabbit de saltar a otros equipos por SMB.', '488 attempts by BadRabbit to jump to other machines over SMB.') },
  { id: 'T1105', name: 'Ingress Tool Transfer', in: ['TA0011'], slug: 'socempire', proof: t('Seis ficheros subidos por SFTP en el caso de Redtail.', 'Six files uploaded over SFTP in the Redtail case.') },
  { id: 'T1071', name: 'Application Layer Protocol', in: ['TA0011'], lab: true, slug: 'shadow-surge', proof: t('Sesión de Havoc C2 por HTTPS en mi laboratorio.', 'Havoc C2 session over HTTPS in my lab.') },
  { id: 'T1496', name: 'Resource Hijacking', in: ['TA0040'], slug: 'socempire', proof: t('Lo que venía a hacer Redtail: minar con la luz de otro.', 'What Redtail came to do: mine on someone else’s electricity.') },
  { id: 'T1486', name: 'Data Encrypted for Impact', in: ['TA0040'], slug: 'malware-yara', proof: t('BadRabbit, un ransomware, analizado en CAPEv2.', 'BadRabbit, a ransomware, analysed in CAPEv2.') },
];

export const map = {
  title: t('Lo que ya he tocado.', 'What I’ve already handled.'),
  lead: t(
    'MITRE ATT&CK es el mapa de las técnicas que usan los atacantes. Cada punto es una, y las encendidas las he visto en un ataque o las he practicado.',
    'MITRE ATT&CK is the map of the techniques attackers use. Each dot is one, and the lit ones I’ve seen in an attack or practised.',
  ),
  seen: t('Vista en un ataque o en una muestra', 'Seen in an attack or a sample'),
  lab: t('Practicada en laboratorio o con permiso', 'Practised in a lab or with permission'),
  proof: t('Ver la prueba', 'See the proof'),
  path: t('Dibujar el ataque de los 7,8 segundos', 'Draw the 7.8-second attack'),
  unpath: t('Quitar el dibujo', 'Remove the drawing'),
  /** Recorrido del caso de arriba: táctica, técnica y a qué altura de la columna se pone, en el orden en que pasó. */
  route: [['TA0001', 'T1078', 3], ['TA0011', 'T1105', 1], ['TA0002', 'T1059', 8], ['TA0005', 'T1070', 12], ['TA0003', 'T1098', 19], ['TA0112', 'T1222', 15], ['TA0007', 'T1082', 27], ['TA0040', 'T1496', 8]] as [string, string, number][],
  foot: t('ATT&CK v20, diciembre de 2026. Los puntos apagados son lo que me queda por ver.', 'ATT&CK v20, December 2026. The dim dots are what I still have to see.'),
};

/* --------------------------------------------------------------------- */
export type Spot = { id: string; title: L10n; text: L10n };
export const lens = {
  title: t('Tú ves una tienda. Quien quiere entrar ve esto.', 'You see a shop. Someone breaking in sees this.'),
  lead: t(
    'Por eso hice AuditPro, mi proyecto personal: mira una web desde fuera, sin tocar nada, y enseña cada fallo con su prueba y su arreglo.',
    'That’s why I made AuditPro, my personal project: it looks at a website from the outside, without touching anything, and shows each flaw with its proof and its fix.',
  ),
  how: {
    mouse: t('Pasa la lupa por encima.', 'Move the lens over it.'),
    touch: t('Baja y la lupa te los va enseñando.', 'Scroll and the lens shows you each one.'),
  },
  made: t('La tienda es inventada. Los fallos son de los que AuditPro busca.', 'The shop is made up. The flaws are the kind AuditPro looks for.'),
  spots: [
    {
      id: 'version',
      title: t('El programa de la web es de 2021', 'The site software dates from 2021'),
      text: t('Los fallos de esa versión están publicados. Para entrar basta con buscarlos.', 'The flaws in that version are public. Getting in is a matter of looking them up.'),
    },
    {
      id: 'admin',
      title: t('La puerta del dueño, a la vista', 'The owner’s door, in plain sight'),
      text: t('La página para gestionar la web contesta a cualquiera. Ahí es donde se prueban contraseñas.', 'The admin page answers anyone. That is where passwords get tried.'),
    },
    {
      id: 'cookies',
      title: t('Rastrea antes de pedir permiso', 'Tracks before asking'),
      text: t('Google Analytics y el píxel de Meta arrancan solos. La ley permite multarlo con hasta 30.000 €.', 'Google Analytics and the Meta pixel start on their own. Spanish law allows fines of up to €30,000.'),
    },
    {
      id: 'correo',
      title: t('Cualquiera puede escribir en su nombre', 'Anyone can write in its name'),
      text: t('El dominio no frena los correos falsos. Sus clientes pueden recibir facturas que parecen suyas.', 'The domain doesn’t stop forged emails. Its customers can get invoices that look genuine.'),
    },
    {
      id: 'formulario',
      title: t('Pide datos y no dice para qué', 'Collects data without saying why'),
      text: t('El formulario recoge nombre y teléfono sin explicar qué se hará con ellos. El RGPD obliga a contarlo.', 'The form takes a name and phone number without saying what happens to them. GDPR requires it.'),
    },
    {
      id: 'datos',
      title: t('La base de datos contesta a Internet', 'The database answers the Internet'),
      text: t('En mi servidor trampa, esa fue una de las puertas más probadas.', 'On my honeypot, that was one of the doors they tried most.'),
    },
  ] as Spot[],
  try: {
    title: t('Pruébala con la web que quieras', 'Try it on any website'),
    label: t('Dirección de la web', 'Website address'),
    placeholder: t('unaweb.es', 'somewebsite.com'),
    button: t('Examinar', 'Examine'),
    self: t('Probar con esta misma web', 'Try it on this very website'),
    note: t('Gratis, sin registrarse y solo con lo que ya es público.', 'Free, no sign-up, and only what is already public. The tool is in Spanish.'),
    error: t('Escribe una dirección como unaweb.es', 'Type an address like somewebsite.com'),
    made: t('Cómo está hecha', 'How it’s built'),
  },
};

export const work = {
  title: t('Más trabajo que puedes ver', 'More work you can look at'),
  lead: t(
    'Defender, investigar lo que ha pasado y atacar donde me dejan, para saber cómo piensa quien está al otro lado.',
    'Defending, investigating what happened, and attacking where I’m allowed to, to know how the other side thinks.',
  ),
  all: t('Ver los 15 proyectos', 'See all 15 projects'),
  picks: ['siem-empresarial', 'analisis-forense', 'malware-yara', 'netrecon', 'socempire', 'shadow-surge'],
};

export const path = {
  title: t('Desde 2006 resolviendo problemas de otros.', 'Solving other people’s problems since 2006.'),
  lead: t(
    'Escuchar, diagnosticar, resolver o pasarlo al siguiente nivel. Lo he hecho en mi tienda, en Samsung, en Media Markt, en Worten y en un distribuidor oficial de Apple. Un analista de primer nivel hace lo mismo con otras herramientas.',
    'Listen, diagnose, solve it or pass it to the next level. I’ve done that in my own shop, at Samsung, at Media Markt, at Worten and at an official Apple reseller. A first-level analyst does the same with other tools.',
  ),
  /** Meses contados desde enero de 2006. Fechas del CV (src/data/site.ts). */
  span: 252,
  jobs: [
    { from: 0, to: 58, label: t('Mi tienda de informática', 'My own computer shop') },
    { from: 58, to: 70, label: t('Vodafone', 'Vodafone') },
    { from: 85, to: 97, label: t('Samsung y Media Markt', 'Samsung and Media Markt') },
    { from: 97, to: 145, label: t('Worten, responsable de tienda', 'Worten, store manager') },
    { from: 145, to: 252, label: t('Distribuidor oficial de Apple', 'Official Apple reseller') },
    { from: 238, to: 252, label: t('Ciberseguridad', 'Cybersecurity'), now: true },
  ] as { from: number; to: number; label: L10n; now?: boolean }[],
  study: {
    title: t('Y para dar el salto', 'And to make the jump'),
    boot: t('Nueve meses de bootcamp, doce horas a la semana en directo, sin dejar de trabajar.', 'Nine months of bootcamp, twelve hours a week live, while still working.'),
    modules: t('Módulos', 'Modules'),
    certs: t('Certificados', 'Certificates'),
  },
  verify: {
    title: t('No te fíes de mí. Compruébalo.', 'Don’t trust me. Check.'),
    rows: [
      { q: t('Que soy quien digo', 'That I am who I say'), a: t('Mi cara, mi nombre y mi trayectoria están en LinkedIn.', 'My face, my name and my career are on LinkedIn.'), link: t('Ver LinkedIn', 'See LinkedIn'), href: 'linkedin' },
      { q: t('Que me he formado', 'That I’m trained'), a: t('Las insignias de IBM, Google y Cisco las valida Credly, no yo.', 'My IBM, Google and Cisco badges are validated by Credly, not by me.'), link: t('Validar en Credly', 'Validate on Credly'), href: 'credly' },
      { q: t('Que el caso es real', 'That the case is real'), a: t('El informe y los datos en bruto del servidor trampa están publicados.', 'The honeypot’s report and raw data are public.'), link: t('Abrir el proyecto', 'Open the project'), href: 'honeypot' },
    ] as { q: L10n; a: L10n; link: L10n; href: 'linkedin' | 'credly' | 'honeypot' }[],
  },
};

export const finale = {
  title: t('Detrás de cada alerta hace falta alguien que la mire.', 'Behind every alert there has to be someone looking.'),
  text: t('Los mismos 11.320 puntos del principio.', 'The same 11,320 dots from the beginning.'),
};

export const contactForm = {
  title: t('¿Hablamos?', 'Shall we talk?'),
  legend: t('¿De qué va?', 'What’s it about?'),
  topics: [
    { id: 'empleo', label: t('Un puesto', 'A job'), subject: t('Oferta para analista SOC / Blue Team', 'SOC / Blue Team analyst position') },
    { id: 'entrevista', label: t('Una entrevista', 'An interview'), subject: t('Quedamos para una entrevista', 'Let’s set up an interview') },
    { id: 'proyecto', label: t('Un proyecto tuyo', 'One of your projects'), subject: t('Pregunta sobre uno de tus proyectos', 'Question about one of your projects') },
    { id: 'otro', label: t('Otra cosa', 'Something else'), subject: t('Contacto desde tu web', 'Contact from your website') },
  ],
  message: t('Tu mensaje', 'Your message'),
  placeholder: t('Buscamos un analista para el turno de noche. Usamos Splunk y somos ocho…', 'We need an analyst for the night shift. We use Splunk and there are eight of us…'),
  send: t('Preparar el correo', 'Prepare the email'),
  note: t(
    'Se abre en tu programa de correo, listo para enviar. Esta web no guarda nada de lo que escribes.',
    'It opens in your email app, ready to send. This website stores nothing you type.',
  ),
  privacy: t('Qué hago con tus datos', 'What I do with your data'),
  hint: t('¿No se ha abierto nada? Copia mi dirección y escríbeme desde tu correo de siempre.', 'Nothing opened? Copy my address and write from your usual email.'),
  or: t('O escríbeme directamente', 'Or write to me directly'),
  copy: t('Copiar', 'Copy'),
  copied: t('Copiado', 'Copied'),
};
