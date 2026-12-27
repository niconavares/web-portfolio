// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dirección pública: de aquí salen los enlaces del mapa del sitio, robots.txt y las etiquetas para compartir.
  site: 'https://nicolasnavares.es',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  compressHTML: true, // respeta los espacios entre palabras aunque vayan en líneas distintas
  // Nada incrustado en el HTML: así la política de seguridad puede prohibir el código suelto.
  vite: { build: { assetsInlineLimit: 0 } },
});
