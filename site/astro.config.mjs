// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// López & Mora Asesores
// Site URL wordt bepaald via env-flag voor staging vs productie.
// - Staging (lopezymora.w11.dev): test-omgeving, alle pagina's noindex
// - Productie (lopezymora.es): echte livegang, NL indexeerbaar, ES/CA/EN onder R2
//
// Schakelen tussen omgevingen: zet STAGING=false in vercel.json voor productie-deploy.
const IS_STAGING = process.env.STAGING !== 'false';
const SITE_URL = IS_STAGING ? 'https://lopezymora.w11.dev' : 'https://lopezymora.es';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'ca', 'en', 'nl'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
    fallback: {
      ca: 'es',
      en: 'es',
      nl: 'es',
    },
  },
  // Beoordelingsfase: alle 4 talen aanwezig. Root → ES (canonical).
  redirects: {
    '/': '/es/',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          ca: 'ca-ES',
          en: 'en-GB',
          nl: 'nl-NL',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
