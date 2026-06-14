import tailwindcss from "@tailwindcss/vite";
import { resolve } from 'path';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: [
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@nuxtjs/i18n'
  ],
  icon: {
    serverBundle: {
      collections: ['logos', 'mdi', 'skill-icons', 'svg-spinners', 'ph', 'ic']
    }
  },
  i18n: {
    locales: [
      { code: 'en', name: 'English', dir: 'ltr', file: 'en.json' },
      { code: 'fa', name: 'Persian', dir: 'rtl', file: 'fa.json' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    langDir: resolve('./locales/'),
    vueI18n: resolve('./i18n.config.ts')
  },
  colorMode: { classSuffix: '' },
  css: ['./assets/main.css'],
  devtools: { enabled: true },
  vite: {
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      include: [
        'buffer',
        'gsap',
        'music-metadata-browser'
      ]
    },
    define: {
      'global': 'globalThis',
    },
    resolve: {
      alias: {
        'buffer': 'buffer',
      }
    }
  }
})