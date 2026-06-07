<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
    <div
        v-for="(skill, index) in skills"
        :key="skill.name"
        class="fade-in-card border rounded-3xl p-6 transition-all duration-500 hover:scale-[1.02]"
        :style="{
        borderColor: skill.color,
        backgroundColor: `${skill.color}15`,
        transitionDelay: `${index * 50}ms`
      }"
    >
      <div class="flex items-center gap-3 mb-4">
        <Icon
            :icon="skill.icon"
            class="text-3xl"
            :style="{ color: skill.color }"
        />
        <h3 class="font-bold text-xl text-neutral-900 dark:text-neutral-100">
          {{ skill.name }}
        </h3>
      </div>

      <p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {{ skill.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue';

const skills = [
  { name: 'JavaScript', icon: 'logos:javascript', color: '#EAB308', description: 'Core logic and dynamic client-side interactions.' },
  { name: 'TypeScript', icon: 'logos:typescript-icon', color: '#3B82F6', description: 'Type-safe architecture for scalable applications.' },
  { name: 'Python', icon: 'logos:python', color: '#3776ab', description: 'Backend logic, automation, and data processing.' },
  { name: 'Obsidian', icon: 'logos:obsidian-icon', color: '#7b3fe4', description: 'Knowledge management and technical documentation.' },
  { name: 'Vue.js', icon: 'logos:vue', color: '#22C55E', description: 'Reactive, component-based user interfaces.' },
  { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', color: '#06B6D4', description: 'Utility-first styling for responsive designs.' },
  { name: 'IntelliJ IDEA', icon: 'logos:intellij-idea', color: '#FE2957', description: 'Primary IDE for streamlined development and debugging.' },
  { name: 'Docker', icon: 'logos:docker-icon', color: '#2496ed', description: 'Containerized deployment and environment parity.' },
  { name: 'Linux', icon: 'logos:linux-tux', color: '#fcc624', description: 'OS environment, shell scripting, and server management.' },
  { name: 'GitHub', icon: 'mdi:github', color: '#26272a', description: 'Version control and CI/CD automation workflows.' },
  { name: 'Postman', icon: 'logos:postman-icon', color: '#ff6c37', description: 'API testing, debugging, and development.' },
  { name: 'PHP', icon: 'logos:php', color: '#777bb4', description: 'Server-side scripting for dynamic web content.' },
];
</script>

<style scoped>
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