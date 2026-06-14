<template>
  <div 
    :class="[
      'relative group h-[500px] w-full rounded-2xl overflow-hidden transition-all duration-500 ease-out border-2 cursor-pointer force-ltr',
      isSelected ? 'grayscale-0 scale-[1.01]' : 'grayscale hover:grayscale-0 hover:scale-[1.02] border-transparent'
    ]"
    :style="isSelected ? { borderColor: accentColor } : {}"
    dir="ltr"
  >
    <!-- Image -->
    <img :src="image" :alt="name" class="w-full h-full object-cover" />

    <!-- Black Gradient Overlay (Bottom to Top) -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>

    <!-- Info -->
    <div class="absolute bottom-6 left-6 z-20 pr-16 force-ltr" dir="ltr">
      <h3 class="text-white font-bold text-2xl force-ltr" dir="ltr">{{ name }}</h3>
      <p class="text-neutral-300 text-sm mt-1 force-ltr" dir="ltr">{{ description }}</p>
    </div>

    <!-- Play/Pause Button on Bottom Right -->
    <div 
      v-if="isSelected"
      class="absolute bottom-6 right-6 z-30 transition-all duration-300 animate-fade-in"
    >
      <button 
        @click.stop="onPlayClick"
        class="w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg hover:scale-110 active:scale-95 cursor-pointer"
        :style="{ backgroundColor: accentColor }"
      >
        <Icon :name="isPlayingThisArtist ? 'ic:round-pause' : 'ic:round-play-arrow'" class="w-6 h-6" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ 
  name: string
  image: string
  description: string
  isSelected: boolean
}>()

const { accentColor, playlist, selectSong, togglePlay, currentSong, isPlaying } = useAudio()

const isPlayingThisArtist = computed(() => {
  if (!isPlaying.value) return false
  if (!currentSong.value?.artist) return false
  const clean = (s: string) => s.toLowerCase().replace(/[\s-_]/g, '')
  return clean(currentSong.value.artist) === clean(props.name)
})

const onPlayClick = () => {
  const clean = (s: string) => s.toLowerCase().replace(/[\s-_]/g, '')
  const artistSongs = playlist.value.filter(song => clean(song.artist) === clean(props.name))
  
  if (artistSongs.length === 0) return
  
  // If a song of this artist is already current
  if (currentSong.value && clean(currentSong.value.artist) === clean(props.name)) {
    togglePlay()
  } else {
    // Play the first song of this artist
    const index = playlist.value.findIndex(song => clean(song.artist) === clean(props.name))
    if (index !== -1) {
      selectSong(index)
    }
  }
}
</script>

<style scoped>
.force-ltr {
  direction: ltr !important;
  text-align: left !important;
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(5px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>