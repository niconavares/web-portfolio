// A quién avisar si alguien encuentra un fallo en esta web (RFC 9116).
// La caducidad se renueva sola cada vez que se publica.
import type { APIRoute } from 'astro';
import { contact } from '../../data/site';

export const GET: APIRoute = ({ site: base }) => {
  const until = new Date(Date.now() + 364 * 24 * 3600 * 1000);
  until.setUTCHours(0, 0, 0, 0);
  const url = new URL('/.well-known/security.txt', base);
  return new Response(`Contact: mailto:${contact.email}\nExpires: ${until.toISOString().replace('.000', '')}\nPreferred-Languages: es, en\nCanonical: ${url}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
