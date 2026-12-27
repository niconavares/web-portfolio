<p>
  <picture>
    <source media="(max-width: 860px)" srcset=".github/img/portada-movil.svg">
    <img src=".github/img/portada.svg" width="100%" alt="Mi web. Un ataque real contado paso a paso, un turno de alertas para jugar, 14 proyectos y mi CV. En español y en inglés. Al abrirla pide 25 ficheros, ninguno de fuera, y no deja cookies.">
  </picture>
</p>

**[Abrirla](https://nicolasnavares.es)** &nbsp;·&nbsp; [Qué hay dentro](#qué-hay-dentro) &nbsp;·&nbsp; [Compruébalo](#compruébalo) &nbsp;·&nbsp; [Cómo está hecha](#cómo-está-hecha) &nbsp;·&nbsp; [English](#in-english)

Es mi portfolio de ciberseguridad y mi CV. Busco mi primer puesto en un SOC, y aquí enseño cómo miro un ataque, con uno de verdad.

## Qué hay dentro

<table>
<tr>
<td width="50%"><img src=".github/img/captura-globo.png" width="100%" alt="Un globo terráqueo hecho de puntos, con el texto: llegaban de más de 30 países"><br><sub>16 días de ataques, sobre un globo de puntos</sub></td>
<td width="50%"><img src=".github/img/captura-ataque.png" width="100%" alt="La sesión de un atacante, línea a línea, con el contador en 7,8 segundos"><br><sub>Uno de ellos, a velocidad real</sub></td>
</tr>
<tr>
<td width="50%"><img src=".github/img/captura-turno.png" width="100%" alt="Una alerta con dos botones: cerrar o escalar"><br><sub>Cinco alertas: cerrar o escalar</sub></td>
<td width="50%"><img src=".github/img/captura-mapa.png" width="100%" alt="El mapa de técnicas de MITRE ATT&amp;CK, con las que he tocado encendidas"><br><sub>Las técnicas de ATT&amp;CK que he visto o practicado</sub></td>
</tr>
</table>

## Compruébalo

Una web de ciberseguridad tiene que aguantar que la miren por dentro.

| Qué hace | Dónde se ve |
| :-- | :-- |
| **No llama a nadie de fuera**<br>Al abrirla pide 25 ficheros, 336 KB, todos a su propio servidor | F12, en Red |
| **No deja cookies**<br>Solo guarda el idioma, y si lo cambias tú | F12, en Aplicación |
| **No ejecuta código ajeno**<br>Si alguien colara un script, el navegador lo pararía | `script-src 'self'` |
| **No se deja meter en otra página**<br>Evita que otra web te haga pulsar lo que no ves | `frame-ancestors 'none'` |
| **Dice dónde avisar de un fallo** | [`security.txt`](https://nicolasnavares.es/.well-known/security.txt) |

Las dos reglas del navegador salen con una orden:

```bash
curl -sI https://nicolasnavares.es | grep -i content-security
```

Las cifras son del 27 de diciembre de 2026, medidas desde Tenerife.

## Lo que le falta

- **No me entero de los intentos.** Esas reglas paran un script ajeno, pero no me avisan. Habría que recoger el aviso y mirarlo.
- **Acepta estilos escritos en la propia página** (`style-src-attr 'unsafe-inline'`). Un estilo no ejecuta código, pero lo mejor es no necesitarlo.
- **Cloudflare, que la aloja, sí puede recibir algo:** le pide al navegador que le cuente si una conexión falla (cabecera `nel`).

## Cómo está hecha

| Pieza | Para qué |
| :-- | :-- |
| [Astro](https://astro.build) | Deja 19 páginas ya construidas. No hay programa ni base de datos detrás que atacar |
| JavaScript | 24 KB al abrirla, sin librerías. Sin él también se lee entera |
| WebGL | Mueve los 11.320 puntos de la portada. Cada uno son 100 ataques |
| [`tools/`](tools) | Convierte la foto y el mapa del mundo en puntos |

La hice con ayuda de Claude, y sale como coautor en los cambios.

## Lo que corregí

En diciembre volví a contar mis proyectos desde los datos, y la web decía cosas que no podía probar:

| Decía | Dice |
| :-- | :-- |
| 98 muestras de malware detectadas, de 101 | 33 con su familia. El resto eran pistas sueltas |
| 6 formas de llegar a administrador | 5 |
| 85 entradas por contraseñas flojas | 85 entradas. El señuelo abre tras unos intentos, se acierte o no |

## Cambiarla

Hace falta Node 24.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # deja la web en dist/
```

<details>
<summary><b>Dónde está cada cosa</b></summary>
<br>

| Qué | Fichero |
| :-- | :-- |
| La portada, el caso, las alertas y el mapa | `src/data/home.ts` |
| Experiencia, formación y contacto | `src/data/site.ts` |
| Proyectos | `src/data/projects.ts` |
| Capturas | `public/proyectos/` |
| Reglas del navegador | `public/_headers` |
| Dirección de la web | `astro.config.mjs` |

Vive en Cloudflare Pages: se sube la carpeta `dist/` ya construida. La dirección antigua, `nicolasnavares.vercel.app`, solo reenvía a la nueva, y es lo único que hacen `vercel.json` y `salto/`.

</details>

## In English

<details>
<summary><b>My portfolio: 25 files, none from outside, no cookies</b></summary>
<br>

This is my cybersecurity portfolio and CV, in Spanish and English: a real attack on my honeypot told step by step, a short alert shift to play, a map of the ATT&CK techniques I have touched, and 14 projects.

It is built with Astro and no browser libraries. On opening it asks for 25 files (336 KB), all from its own server, and sets no cookies. Its content policy stops foreign scripts and framing. What is missing: that policy blocks but does not report, so I would not hear about an attempt.

I made it with help from Claude, credited as co-author in the commits. In December 2026 I counted my projects again from the data and corrected the claims I could not prove.

</details>

<br>

<a href="https://nicolasnavares.es"><picture><source media="(max-width: 860px)" srcset=".github/img/pie-movil.svg"><img src=".github/img/pie.svg" width="100%" alt="Nicolás Navares, analista de ciberseguridad junior. Busco mi primer puesto en un SOC o en un Blue Team. nicolasnavares.es"></picture></a>
