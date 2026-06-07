import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: [
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@nuxtjs/i18n'
  ],
  i18n: {
    locales: [
      { code: 'en', name: 'English', dir: 'ltr' },
      { code: 'fa', name: 'Persian', dir: 'rtl' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default' // /en/contact, /fa/contact, but /contact for english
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