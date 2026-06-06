
<template>
  <nav class="fixed bottom-6 w-full z-50 flex justify-center px-6 pointer-events-none">
    <!-- pointer-events-auto ensures the buttons are clickable even if the nav is fixed -->
    <div class="pointer-events-auto flex items-center gap-6 px-6 py-3 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full border border-white/30 dark:border-white/10 shadow-2xl" style="overflow: clip;">
      <NuxtLink to="/" class="px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white">
        Home
      </NuxtLink>
      <NuxtLink to="/music" class="px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white">
        Music
      </NuxtLink>

      <div class="w-px h-6 bg-white/20"></div>

      <MiniPlayer />

      <ClientOnly>
        <button @click="toggleTheme" class="p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white">
          <transition name="fade" mode="out-in">
            <Icon
                :key="colorMode.value"
                :name="colorMode.value === 'dark' ? 'ph:sun-fill' : 'ph:moon-fill'"
                class="w-6 h-6 text-yellow-500"
            />
          </transition>
        </button>
      </ClientOnly>
    </div>
  </nav>
</template>

<script setup>
import MiniPlayer from "~/components/MiniPlayer.vue";

const colorMode = useColorMode()
const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>
