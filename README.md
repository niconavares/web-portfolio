# nicolasnavares.es

Mi portfolio de ciberseguridad: un caso real contado paso a paso, un turno de alertas para jugar, 15 proyectos y mi CV. Está en español y en inglés.

Hecha con [Astro](https://astro.build) y sin librerías en el navegador: los 11.320 puntos de la portada son WebGL escrito a mano. Se lee entera sin JavaScript y con las animaciones apagadas. Sin cookies, sin analítica y sin peticiones a terceros.

Hace falta Node 22.23.4 o más nuevo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

| Qué | Fichero |
| --- | --- |
| Textos de la portada, el caso, las alertas y el mapa de ATT&CK | `src/data/home.ts` |
| Experiencia, formación y contacto | `src/data/site.ts` |
| Proyectos | `src/data/projects.ts` y las capturas en `public/proyectos/` |
| NIF y domicilio (activan `/aviso-legal/`) | `src/data/legal.ts` |
| Dominio | `site` en `astro.config.mjs` y `Access-Control-Allow-Origin` en `public/_headers` |
| Cabeceras de seguridad | `public/_headers` |

## Dónde vive

En Cloudflare Pages, en el proyecto `nicolasnavares`. Se sube la carpeta `dist/` ya construida.

La dirección antigua, `nicolasnavares.vercel.app`, solo reenvía a la nueva para que no se rompan los enlaces: es lo único que hacen `vercel.json` y `salto/`.

`tools/` guarda los programas que convierten la foto y el mapa del mundo en puntos.

Si encuentras un fallo de seguridad, los datos de contacto están en [`/.well-known/security.txt`](https://nicolasnavares.es/.well-known/security.txt).
