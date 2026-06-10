<template>

  <div class="relative group h-[500px] w-full rounded-2xl overflow-hidden transition-all duration-500 ease-out grayscale hover:grayscale-0 hover:scale-[1.02] cursor-pointer">

    <!-- Image -->
    <img :src="image" :alt="name" class="w-full h-full object-cover" />

    <!-- Black Gradient Overlay (Bottom to Top) -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>

    <!-- Info -->
    <div class="absolute bottom-6 left-6 z-20">
      <h3 class="text-white font-bold text-2xl">{{ name }}</h3>
      <p class="text-neutral-300 text-sm mt-1">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ name: string; image: string; description: string }>()
</script>