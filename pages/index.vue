<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300 overflow-hidden">
    <!-- Colorful Mesh Background -->
    <div id="blob-container" class="fixed inset-0 z-0">
      <div class="blob blob-1 absolute bg-blue-500/20 w-96 h-96 rounded-full blur-[120px]"></div>
      <div class="blob blob-2 absolute bg-purple-500/20 w-96 h-96 rounded-full blur-[120px]"></div>
      <div class="blob blob-3 absolute bg-pink-500/20 w-96 h-96 rounded-full blur-[120px]"></div>
    </div>

    <main class="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center max-w-3xl mx-auto">
      <h1 class="text-5xl md:text-7xl font-bold">
        <div>{{ $t('index.greeting') }}</div>
        <span class="shiny-text font-mono block mt-4 h-[1.2em] md:h-[1.2em]">
          {{ displayedText }}<span class="animate-pulse">|</span>
        </span>
      </h1>
      <p class="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl mt-6 px-4">
        {{ $t('index.description') }}
      </p>
    </main>

    <section class="relative z-10 py-20 border-t border-neutral-200 dark:border-neutral-800">
      <h2 class="text-3xl font-bold text-center mb-8">{{ $t('index.techStackTitle') }}</h2>
      <TechStack />
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { gsap } from 'gsap';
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

  // Mouse tracking logic
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 100;
    const yPos = (clientY / window.innerHeight - 0.5) * 100;

    // Move blobs based on cursor, each with a different "multiplier" for parallax feel
    gsap.to(".blob-1", { x: xPos * 1.5, y: yPos * 1.5, duration: 2, ease: "power2.out" });
    gsap.to(".blob-2", { x: xPos * -2, y: yPos * -1, duration: 2.5, ease: "power2.out" });
    gsap.to(".blob-3", { x: xPos * 0.8, y: yPos * 2, duration: 3, ease: "power2.out" });
  };

  window.addEventListener("mousemove", handleMouseMove);

  // Cleanup
  onUnmounted(() => {
    window.removeEventListener("mousemove", handleMouseMove);
  });
});
</script>

<style scoped>
.blob {
  will-change: transform;
  mix-blend-mode: screen; /* Makes them overlap beautifully */
}
.blob-1 { top: 10%; left: 10%; }
.blob-2 { top: 40%; right: 10%; }
.blob-3 { bottom: 10%; left: 30%; }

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