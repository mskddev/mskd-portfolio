
<template>
  <nav class="fixed bottom-6 w-full z-50 flex justify-center px-3 md:px-6 pointer-events-none">
    <!-- pointer-events-auto ensures the buttons are clickable even if the nav is fixed -->
    <div class="pointer-events-auto flex items-center gap-2 md:gap-6 px-3 md:px-6 py-2 md:py-3 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full border border-white/30 dark:border-white/10 shadow-2xl max-w-full overflow-x-auto scrollbar-hide" style="overflow: clip;">
      <NuxtLink to="/" class="px-2 md:px-3 py-1.5 md:py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm md:text-base whitespace-nowrap">
        Home
      </NuxtLink>
      <NuxtLink to="/music" class="px-2 md:px-3 py-1.5 md:py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm md:text-base whitespace-nowrap">
        Music
      </NuxtLink>

      <div class="hidden md:block w-[1.5px] h-6 bg-gray-400 dark:bg-white/20"></div>

      <MiniPlayer />

      <div class="hidden md:block w-[1.5px] h-6 bg-gray-400 dark:bg-white/20"></div>

      <ClientOnly>
        <button @click="toggleTheme" class="p-1.5 md:p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white flex-shrink-0">
          <transition name="fade" mode="out-in">
            <Icon
                :key="colorMode.value"
                :name="colorMode.value === 'dark' ? 'ph:sun-fill' : 'ph:moon-fill'"
                class="w-5 h-5 md:w-6 md:h-6 text-gray-800 dark:text-white"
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

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
