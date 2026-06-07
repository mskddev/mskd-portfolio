import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxtjs/color-mode', '@nuxt/icon'],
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