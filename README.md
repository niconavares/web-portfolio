# nicolasnavares.vercel.app

Mi web: por un lado los servicios de ciberseguridad para empresas, por otro mi perfil y mis proyectos. Está en español y en inglés.

Hecha con [Astro](https://astro.build) y sin librerías en el navegador: la portada de 11.320 puntos es WebGL escrito a mano. Sin cookies, sin analítica y sin peticiones a terceros.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

| Qué | Fichero |
| --- | --- |
| Textos de la portada | `src/data/home.ts` |
| Experiencia, formación y contacto | `src/data/site.ts` |
| Proyectos | `src/data/projects.ts` y las capturas en `public/proyectos/` |
| NIF y domicilio (activan `/aviso-legal/`) | `src/data/legal.ts` |
| Dominio | `site` en `astro.config.mjs` y `Access-Control-Allow-Origin` en `vercel.json` |
| Cabeceras de seguridad | `vercel.json` |

`tools/` guarda los programas que convierten la foto y el mapa del mundo en puntos.

Si encuentras un fallo de seguridad, los datos de contacto están en [`/.well-known/security.txt`](https://nicolasnavares.vercel.app/.well-known/security.txt).
