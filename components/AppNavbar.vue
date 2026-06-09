<template>
  <nav class="fixed bottom-6 w-full z-50 flex justify-center px-3 md:px-6 pointer-events-none">
    <div class="pointer-events-auto flex items-center gap-2 md:gap-6 px-3 md:px-6 py-2 md:py-3 max-w-full relative rounded-full">

      <div class="absolute inset-0 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full border border-white/30 dark:border-white/10 shadow-2xl -z-10" style="overflow: hidden;"></div>

      <div class="md:hidden relative">
        <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="p-1.5 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white"
        >
          <Icon :name="mobileMenuOpen ? 'ic:round-close' : 'ic:round-menu'" class="w-5 h-5" />
        </button>

        <transition name="menu">
          <div v-show="mobileMenuOpen" class="absolute bottom-full left-0 mb-5 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-white/10 shadow-2xl py-2 min-w-[140px] z-[100] isolation-auto">
            <NuxtLink :to="localePath('/')" @click="mobileMenuOpen = false" class="block px-4 py-2 hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm">{{ $t('nav.home') }}</NuxtLink>
            <NuxtLink :to="localePath('/contact')" @click="mobileMenuOpen = false" class="block px-4 py-2 hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm">{{ $t('nav.contact') }}</NuxtLink>
            <NuxtLink :to="localePath('/music')" @click="mobileMenuOpen = false" class="block px-4 py-2 hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm">{{ $t('nav.music') }}</NuxtLink>
            <NuxtLink :to="localePath('/wall')" @click="mobileMenuOpen = false" class="block px-4 py-2 hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white text-sm">{{ $t('nav.wall') }}</NuxtLink>
          </div>
        </transition>
      </div>

      <NuxtLink :to="localePath('/')" class="hidden md:block px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white whitespace-nowrap">{{ $t('nav.home') }}</NuxtLink>
      <NuxtLink :to="localePath('/contact')" class="hidden md:block px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white whitespace-nowrap">{{ $t('nav.contact') }}</NuxtLink>
      <NuxtLink :to="localePath('/music')" class="hidden md:block px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white whitespace-nowrap">{{ $t('nav.music') }}</NuxtLink>
      <NuxtLink :to="localePath('/wall')" class="hidden md:block px-3 py-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white whitespace-nowrap">{{ $t('nav.wall') }}</NuxtLink>

      <div class="hidden md:block w-[1.5px] h-6 bg-gray-400 dark:bg-white/20"></div>
      <MiniPlayer />
      <div class="hidden md:block w-[1.5px] h-6 bg-gray-400 dark:bg-white/20"></div>

      <ClientOnly>
        <div class="flex items-center gap-2">
          <button @click="toggleLanguage" class="p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 text-sm font-bold text-gray-800 dark:text-white">
            {{ locale === 'en' ? 'FA' : 'EN' }}
          </button>

          <button @click="toggleTheme" class="p-1.5 md:p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-800 dark:text-white flex-shrink-0">
            <transition name="fade" mode="out-in">
              <Icon
                  :key="colorMode.value"
                  :name="colorMode.value === 'dark' ? 'ph:sun-fill' : 'ph:moon-fill'"
                  class="w-5 h-5 md:w-6 md:h-6"
              />
            </transition>
          </button>
        </div>
      </ClientOnly>
    </div>
  </nav>
</template>

<script setup>
import MiniPlayer from "~/components/MiniPlayer.vue";

const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const colorMode = useColorMode()
const mobileMenuOpen = ref(false)

const toggleLanguage = () => {
  const next = locale.value === 'en' ? 'fa' : 'en'
  return navigateTo(switchLocalePath(next))
}

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>