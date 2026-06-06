<template>
  <div class="relative min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 p-6 overflow-hidden transition-colors duration-300 flex items-center justify-center">

    <div id="blob-container" class="absolute inset-0 z-0">
      <div class="blob absolute bg-purple-500/20 dark:bg-purple-600/20 w-96 h-96 rounded-full blur-[120px]"></div>
      <div class="blob absolute bg-blue-500/20 dark:bg-blue-600/20 w-80 h-80 rounded-full blur-[100px] right-0 top-0"></div>
    </div>

    <main class="relative z-10 text-center max-w-3xl">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        Hi, I'm a <br class="md:hidden" />
        <span class="text-purple-600 dark:text-purple-400 inline-block min-h-[1em]">
          {{ displayedText }}<span class="animate-pulse">|</span>
        </span>
      </h1>
      <p class="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl px-4">
        Building sleek, modern interfaces with a focus on experience, performance, and clean design.
      </p>
    </main>
  </div>
</template>

<script setup>
import { gsap } from 'gsap';

const roles = ['Frontend Developer', 'UI Designer', 'Problem Solver'];
const displayedText = ref('');
let roleIndex = 0;

const typeRole = async () => {
  while (true) {
    const currentRole = roles[roleIndex];

    // Type in
    for (let i = 0; i <= currentRole.length; i++) {
      displayedText.value = currentRole.slice(0, i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    await new Promise(resolve => setTimeout(resolve, 2000)); // Pause at end

    // Type out
    for (let i = currentRole.length; i >= 0; i--) {
      displayedText.value = currentRole.slice(0, i);
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    roleIndex = (roleIndex + 1) % roles.length;
  }
};

onMounted(() => {
  typeRole();

  gsap.to(".blob", {
    x: "random(-100, 100)",
    y: "random(-100, 100)",
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});
</script>

<style>
.blob {
  will-change: transform;
}
.animate-pulse {
  animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>