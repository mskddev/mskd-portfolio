<template>
  <nav class="fixed bottom-6 w-full z-50 flex justify-center px-6">
    <div class="flex items-center gap-6 px-6 py-3 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full border border-white/30 dark:border-white/10 shadow-2xl">
      <NuxtLink to="/" class="px-3 py-2 rounded-full hover:bg-white/20 transition-all">Home</NuxtLink>
      <NuxtLink to="/music" class="px-3 py-2 rounded-full hover:bg-white/20 transition-all">Music</NuxtLink>

      <div class="w-px h-6 bg-white/20"></div>

      <button @click="toggleTheme" class="p-2 rounded-full hover:bg-white/20 transition-all">
        {{ colorMode.value === 'dark' ? '☀️' : '🌙' }}
      </button>
    </div>
  </nav>
</template>

<script setup>
const colorMode = useColorMode()
const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>