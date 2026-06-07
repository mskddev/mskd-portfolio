<template>
  <!-- Grid set to 3 columns on desktop -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
    <div
        v-for="(skill, index) in skills"
        :key="skill.name"
        class="fade-in-card border-2 border-dashed rounded-3xl p-6 transition-all duration-500 hover:scale-[1.02]"
        :style="{
        backgroundColor: skill.color + '15',
        borderColor: skill.color,
        transitionDelay: `${index * 100}ms`
      }"
    >
      <div class="flex items-center gap-3 mb-4">
        <!-- Using Iconify icons -->
        <Icon :icon="skill.icon" class="text-3xl" :style="{ color: skill.color }" />
        <h3 class="font-bold text-xl text-neutral-800">{{ skill.name }}</h3>
      </div>

      <p class="text-sm text-neutral-700 leading-relaxed">
        {{ skill.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';

const skills = [
  { name: 'JavaScript', icon: 'logos:javascript', color: '#f7df1e', description: 'Core logic, asynchronous flows, and dynamic client-side interactions.' },
  { name: 'TypeScript', icon: 'logos:typescript-icon', color: '#3178c6', description: 'Type-safe architecture for large-scale applications and better DX.' },
  { name: 'Docker', icon: 'logos:docker-icon', color: '#2496ed', description: 'Environment parity and containerized deployment pipelines.' },
  { name: 'GitHub', icon: 'mdi:github', color: '#181717', description: 'Version control, collaborative workflows, and CI/CD automation.' },
  { name: 'Vue.js', icon: 'logos:vue', color: '#42b883', description: 'Progressive framework for building reactive, component-based UIs.' },
  { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', color: '#38bdf8', description: 'Utility-first styling for rapid, responsive UI development.' }
];
</script>

<style scoped>
/* Fading and sliding animation */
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