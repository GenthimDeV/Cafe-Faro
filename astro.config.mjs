// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cafe-faro.pages.dev',
  output: 'static',
  // CSS en línea: evita la hoja bloqueante de render (pesa < 10 KB).
  build: { inlineStylesheets: 'always' },
  // Hay teléfonos que no se actualizan desde 2020: el CSS se traduce para ellos.
  // Los guiones, también dentro: juntos pesan menos de 12 KB.
  vite: { build: { cssTarget: ['chrome83', 'safari13.1'], assetsInlineLimit: 12000 } },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
