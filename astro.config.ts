import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Sitio 100% estático (SSG). Sin adapter SSR: no hay backend ni formulario.
// El despliegue en Vercel detecta la salida estática de `dist/` automáticamente.
export default defineConfig({
  site: 'https://enzoholgado.vercel.app',
  // i18n nativo de Astro: español primario, inglés secundario.
  // prefixDefaultLocale: false => las rutas en español viven en la raíz (/),
  // el inglés bajo /en. Mantiene URLs limpias para la audiencia primaria.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [react()],
  // View Transitions y scroll-driven animations son CSS-first; no requieren config.
  build: {
    inlineStylesheets: 'auto',
  },
});
