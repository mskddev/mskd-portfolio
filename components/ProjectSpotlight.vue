<template>
  <div class="max-w-5xl mx-auto px-6">
    <h2 class="text-3xl font-bold text-center mb-12">Featured Projects</h2>
    <div class="grid md:grid-cols-2 gap-8">
      <div v-for="n in 2" :key="n" class="group p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm hover:scale-[1.01] transition-all">
        <div class="w-12 h-12 bg-neutral-200 dark:bg-neutral-800 rounded-xl mb-6"></div>
        <h3 class="text-xl font-bold mb-2">Project {{ n === 1 ? 'Alpha' : 'Beta' }}</h3>
        <p class="text-neutral-600 dark:text-neutral-400">A high-performance web application built with modern standards, focusing on accessibility and speed.</p>
      </div>
    </div>
  </div>
</template>