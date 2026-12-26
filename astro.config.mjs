// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dirección pública. Es el único sitio que hay que cambiar al poner dominio propio.
  site: 'https://nicolasnavares.vercel.app',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  // Nada incrustado en el HTML: así la política de seguridad puede prohibir el código suelto.
  vite: { build: { assetsInlineLimit: 0 } },
});
