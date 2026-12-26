import type { APIRoute } from 'astro';
import { legal } from '../data/legal';
import { projects } from '../data/projects';

const paths = ['/', '/perfil/', '/proyectos/', ...projects.map((p) => `/proyectos/${p.slug}/`), '/privacidad/', ...(legal.ready ? ['/aviso-legal/'] : [])];
export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
