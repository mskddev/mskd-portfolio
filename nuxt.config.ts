// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/color-mode', '@nuxt/icon'],
  colorMode: { classSuffix: '' },
  css: ['./assets/main.css'],
  devtools: { enabled: true },
  vite: {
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
