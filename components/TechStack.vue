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
            :name="skill.icon"
            class="text-3xl"
            :style="{ color: skill.color }"
        />
        <h3 class="font-bold text-xl text-neutral-900 dark:text-neutral-100">
          {{ skill.name }}
        </h3>
      </div>

      <p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {{ $t(`skills.${skill.key}`) }}
      </p>
    </div>
  </div>
</template>

<script setup>
const skills = [
  { key: 'javascript', name: 'JavaScript', icon: 'logos:javascript', color: '#EAB308' },
  { key: 'typescript', name: 'TypeScript', icon: 'logos:typescript-icon', color: '#3B82F6' },
  { key: 'python', name: 'Python', icon: 'logos:python', color: '#3776ab' },
  { key: 'obsidian', name: 'Obsidian', icon: 'logos:obsidian-icon', color: '#7b3fe4' },
  { key: 'vue', name: 'Vue.js', icon: 'logos:vue', color: '#22C55E' },
  { key: 'tailwind', name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', color: '#06B6D4' },
  { key: 'intellij', name: 'IntelliJ IDEA', icon: 'logos:intellij-idea', color: '#FE2957' },
  { key: 'docker', name: 'Docker', icon: 'logos:docker-icon', color: '#2496ed' },
  { key: 'linux', name: 'Linux', icon: 'logos:linux-tux', color: '#fcc624' },
  { key: 'github', name: 'GitHub', icon: 'mdi:github', color: '#26272a' },
  { key: 'postman', name: 'Postman', icon: 'logos:postman-icon', color: '#ff6c37' },
  { key: 'php', name: 'PHP', icon: 'logos:php', color: '#777bb4' },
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