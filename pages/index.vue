<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300 overflow-hidden flex flex-col justify-between">
    <main class="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center max-w-3xl mx-auto px-4 md:px-8 py-12 w-full relative">
      
      <div class="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-visible">
        <!-- 
          Anchored to the right side and pushed slightly off-screen so it bleeds beautifully on all devices.
        -->
        <div class="w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] lg:w-[900px] lg:h-[900px] absolute right-0 translate-x-[25%] lg:translate-x-[15%] top-1/2 -translate-y-1/2 transition-all duration-500">
          <StatueAscii />
        </div>
      </div>

      <!-- Text Content wrapper -->
      <div class="relative z-10 select-text flex flex-col items-center">
        <h1 class="text-5xl md:text-7xl font-bold">
          <div>{{ $t('index.greeting') }}</div>
          <span class="shiny-text font-mono block mt-4 whitespace-nowrap">
            {{ displayedText }}<span class="animate-pulse">|</span>
          </span>
        </h1>
        <p class="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl mt-6 max-w-2xl px-4">
          {{ $t('index.description') }}
        </p>
      </div>
    </main>

    <section class="relative z-10 py-20 border-t border-neutral-200 dark:border-neutral-800">
      <h2 class="text-3xl font-bold text-center mb-8">{{ $t('index.techStackTitle') }}</h2>
      <TechStack />
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import TechStack from "~/components/TechStack.vue";

const { t, locale } = useI18n()

const roles = computed(() => [
  t('index.roles.developer'),
  t('index.roles.designer'),
  t('index.roles.problemSolver')
]);

const displayedText = ref('');
let roleIndex = 0;

const scramble = async (targetText) => {
  const chars = "!<>-_\\/[]{}—=+*^?#";
  const maxLength = Math.max(displayedText.value ? displayedText.value.length : 0, targetText ? targetText.length : 0);
  for (let i = 0; i < maxLength; i++) {
    let temp = targetText.split('');
    for (let j = i; j < maxLength; j++) {
      temp[j] = chars[Math.floor(Math.random() * chars.length)];
    }
    displayedText.value = temp.join('');
    await new Promise(resolve => setTimeout(resolve, 60));
  }
  displayedText.value = targetText;
};

const typeRole = async () => {
  while (true) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    roleIndex = (roleIndex + 1) % roles.value.length;
    await scramble(roles.value[roleIndex]);
  }
};

watch(locale, () => {
  scramble(roles.value[roleIndex]);
});

onMounted(() => {
  displayedText.value = roles.value[0];
  typeRole();
});
</script>

<style scoped>
.animate-pulse { animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

.shiny-text {
  color: #000;
  background: linear-gradient(135deg, #000, #444, #000);
  background-clip: text;
  -webkit-background-clip: text;
  text-shadow: 0px 2px 4px rgba(255, 255, 255, 0.2);
}
.dark .shiny-text {
  color: #fff;
  background: linear-gradient(135deg, #fff, #888, #fff);
  background-clip: text;
  -webkit-background-clip: text;
  text-shadow: 0px 2px 4px rgba(0, 0, 0, 0.3);
}
</style>