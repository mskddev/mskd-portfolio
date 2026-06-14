<script setup lang="ts">
import { ref } from 'vue'
import artists from '../assets/artists-data.json'

const selectedArtist = ref<string | null>(null)

const selectArtist = (name: string) => {
  if (selectedArtist.value === name) {
    selectedArtist.value = null // toggle deselect if clicked again
  } else {
    selectedArtist.value = name
  }
}
</script>

<template>
  <!-- Wrapper with dark mode support -->
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-6 py-20">

      <!-- Grid: 1 column mobile, 3 columns desktop -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        <ArtistCard
            v-for="artist in artists"
            :key="artist.name"
            :name="artist.name"
            :image="artist.image"
            :description="artist.description"
            :isSelected="selectedArtist === artist.name"
            @click="selectArtist(artist.name)"
        />
      </div>

    </div>
  </div>
</template>