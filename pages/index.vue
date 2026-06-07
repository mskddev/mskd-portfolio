<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300">
    <div id="blob-container" class="fixed inset-0 z-0">
      <div class="blob absolute bg-neutral-400/10 dark:bg-neutral-600/10 w-96 h-96 rounded-full blur-[120px]"></div>
    </div>

    <main class="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center max-w-3xl mx-auto">
      <h1 class="text-5xl md:text-7xl font-bold">
        <div>Hi, I'm a</div>
        <span class="shiny-text font-mono block mt-4 h-[1.2em] md:h-[1.2em]">
          {{ displayedText }}<span class="animate-pulse">|</span>
        </span>
      </h1>
      <p class="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl mt-6 px-4">
        Building sleek, modern interfaces with a focus on experience, performance, and clean design.
      </p>
    </main>

    <section class="relative z-10 py-20">
      <ProjectSpotlight />
    </section>

    <section class="relative z-10 py-20 border-t border-neutral-200 dark:border-neutral-800">
      <h2 class="text-3xl font-bold text-center mb-8">My Tech Stack</h2>
      <TechStack />
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';
import TechStack from "~/components/TechStack.vue";
import ProjectSpotlight from "~/components/ProjectSpotlight.vue";

const roles = ['Developer', 'Designer', 'Problem Solver'];
const displayedText = ref(roles[0]);
let roleIndex = 0;

const scramble = async (targetText) => {
  const chars = "!<>-_\\/[]{}—=+*^?#";
  const maxLength = Math.max(displayedText.value.length, targetText.length);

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
    roleIndex = (roleIndex + 1) % roles.length;
    await scramble(roles[roleIndex]);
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
.blob { will-change: transform; }
.animate-pulse { animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

/* Shiny text effect */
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