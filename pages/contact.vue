<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300">
    <div id="blob-container" class="fixed inset-0 z-0">
      <div class="blob absolute bg-neutral-400/10 dark:bg-neutral-600/10 w-96 h-96 rounded-full blur-[120px]"></div>
    </div>

    <main class="relative z-10 py-20 px-6 max-w-sm mx-auto">
      <h1 class="text-4xl md:text-5xl font-bold text-center mb-2">Get in Touch</h1>
      <p class="text-center text-neutral-500 mb-12 text-sm italic">plz don't ˙◠˙</p>

      <div class="flex flex-col gap-4">
        <a
            v-for="(contact, index) in contacts"
            :key="contact.name"
            :href="contact.url"
            target="_blank"
            class="fade-in-card border rounded-2xl p-4 transition-all duration-500 hover:scale-[1.02] flex items-center gap-4"
            :style="{
            borderColor: contact.color,
            backgroundColor: `${contact.color}10`,
            transitionDelay: `${index * 100}ms`
          }"
        >
          <Icon :icon="contact.icon" class="text-2xl" />
          <span class="font-medium text-lg">{{ contact.name }}</span>
        </a>
      </div>
    </main>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import { onMounted } from 'vue';
import { gsap } from 'gsap';

const contacts = [
  { name: 'Telegram', icon: 'logos:telegram', color: '#26A5E4', url: 'https://web.telegram.org/k/#681620363' },
  { name: 'Instagram', icon: 'skill-icons:instagram', color: '#E1306C', url: 'https://instagram.com/mskd__' },
  { name: 'Gmail', icon: 'logos:google-gmail', color: '#EA4335', url: 'mailto:mskd.dev@gmail.com' },
  { name: 'GitHub', icon: 'mdi:github', color: '#121212', url: 'https://github.com/mskddev' },
];

onMounted(() => {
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

<style scoped>
.blob { will-change: transform; }
.fade-in-card {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>