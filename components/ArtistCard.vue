<template>
  <div class="relative w-full h-[500px]">
    <!-- Expanding Waves (Pulsing rings) behind the card when playing -->
    <div v-if="isPlayingThisArtist" class="absolute inset-0 -z-10 pointer-events-none">
      <div 
        class="absolute inset-0 rounded-2xl border-2 animate-ping-slow" 
        :style="{ borderColor: accentColor }"
      ></div>
      <div 
        class="absolute inset-0 rounded-2xl border border-dashed animate-ping-slower" 
        :style="{ borderColor: accentColor }"
      ></div>
    </div>

    <!-- Main Card Container -->
    <div 
      :class="[
        'relative group h-full w-full rounded-2xl overflow-hidden transition-all duration-500 ease-out border-2 cursor-pointer force-ltr',
        isSelected ? 'grayscale-0 scale-[1.01]' : 'grayscale hover:grayscale-0 hover:scale-[1.02] border-transparent',
        isPlayingThisArtist ? 'animate-breathe-glow' : ''
      ]"
      :style="{
        borderColor: isSelected ? accentColor : undefined,
        '--glow-color': accentColor
      }"
      dir="ltr"
    >
      <!-- Image -->
      <img :src="image" :alt="name" class="w-full h-full object-cover" />

      <!-- Black Gradient Overlay (Bottom to Top) -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>

      <!-- Info -->
      <div class="absolute bottom-6 left-6 z-20 pr-16 force-ltr" dir="ltr">
        <!-- Name + Visualizer Row -->
        <div class="flex items-center gap-3">
          <h3 class="text-white font-bold text-2xl force-ltr" dir="ltr">{{ name }}</h3>
          <!-- Dynamic Audio Visualizer Icon -->
          <div v-if="isPlayingThisArtist || (isSelected && isArtistCurrentButPaused)" class="flex items-end gap-[3px] h-5 w-6 mb-1">
            <span class="w-[3px] rounded-full transition-all duration-300 animate-bar-1" :class="{ 'paused-bar': !isPlayingThisArtist }" :style="{ backgroundColor: accentColor }"></span>
            <span class="w-[3px] rounded-full transition-all duration-300 animate-bar-2" :class="{ 'paused-bar': !isPlayingThisArtist }" :style="{ backgroundColor: accentColor }"></span>
            <span class="w-[3px] rounded-full transition-all duration-300 animate-bar-3" :class="{ 'paused-bar': !isPlayingThisArtist }" :style="{ backgroundColor: accentColor }"></span>
            <span class="w-[3px] rounded-full transition-all duration-300 animate-bar-4" :class="{ 'paused-bar': !isPlayingThisArtist }" :style="{ backgroundColor: accentColor }"></span>
          </div>
        </div>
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

const { accentColor, playlist, selectSong, togglePlay, currentSong, isPlaying, currentIndex } = useAudio()

const isPlayingThisArtist = computed(() => {
  if (!isPlaying.value) return false
  if (!currentSong.value?.artist) return false
  const clean = (s: string) => s.toLowerCase().replace(/[\s-_]/g, '')
  return clean(currentSong.value.artist) === clean(props.name)
})

const isArtistCurrentButPaused = computed(() => {
  if (isPlaying.value) return false
  if (!currentSong.value?.artist) return false
  const clean = (s: string) => s.toLowerCase().replace(/[\s-_]/g, '')
  return clean(currentSong.value.artist) === clean(props.name)
})

const onPlayClick = async () => {
  const clean = (s: string) => s.toLowerCase().replace(/[\s-_]/g, '')
  
  // If a song of this artist is already current
  if (currentSong.value && clean(currentSong.value.artist) === clean(props.name)) {
    togglePlay()
  } else {
    try {
      const response = await fetch('/music/playlist.json', { cache: 'no-store' })
      const allSongs = await response.json()
      
      const formattedSongs = allSongs.map((entry: any) => {
        if (typeof entry === 'string') {
          return {
            title: entry.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
            url: entry,
            artist: 'Unknown Artist'
          }
        }
        return {
          title: entry.title || entry.url.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
          url: entry.url,
          artist: entry.artist || 'Unknown Artist'
        }
      })
      
      const artistSongs = formattedSongs.filter((song: any) => clean(song.artist) === clean(props.name))
      if (artistSongs.length === 0) return
      
      if (playlist.value.length === 0) {
        playlist.value = artistSongs
        currentIndex.value = 0
        isPlaying.value = true
        return
      }
      
      const curSong = currentSong.value
      
      // Remove this artist's songs from the existing playlist to avoid duplicates
      let newQueue = playlist.value.filter((song: any) => clean(song.artist) !== clean(props.name))
      
      // Find where current song is in the filtered queue
      let newCurIdx = newQueue.findIndex((song: any) => song.url === curSong.url)
      if (newCurIdx === -1) {
        newCurIdx = 0
      }
      
      // Queue artist's songs next up
      newQueue.splice(newCurIdx + 1, 0, ...artistSongs)
      
      playlist.value = newQueue
      currentIndex.value = newCurIdx + 1
      isPlaying.value = true
    } catch (err) {
      console.error('Failed to queue artist songs next up:', err)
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

/* Breathe Glow */
@keyframes breathe-glow {
  0%, 100% {
    box-shadow: 0 0 25px -5px color-mix(in srgb, var(--glow-color) 25%, transparent);
  }
  50% {
    box-shadow: 0 0 45px 5px color-mix(in srgb, var(--glow-color) 45%, transparent);
  }
}

.animate-breathe-glow {
  animation: breathe-glow 3s ease-in-out infinite;
}

/* Expanding Waves */
@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.4;
  }
  100% {
    transform: scale(1.08);
    opacity: 0;
  }
}

@keyframes ping-slower {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.15);
    opacity: 0;
  }
}

.animate-ping-slow {
  animation: ping-slow 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}

.animate-ping-slower {
  animation: ping-slower 3.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}

/* Audio Visualizer */
@keyframes bounce-bar-1 {
  0%, 100% { height: 6px; }
  50% { height: 20px; }
}
@keyframes bounce-bar-2 {
  0%, 100% { height: 10px; }
  50% { height: 24px; }
}
@keyframes bounce-bar-3 {
  0%, 100% { height: 16px; }
  50% { height: 8px; }
}
@keyframes bounce-bar-4 {
  0%, 100% { height: 8px; }
  50% { height: 18px; }
}

.animate-bar-1 { animation: bounce-bar-1 1s ease-in-out infinite; }
.animate-bar-2 { animation: bounce-bar-2 1.2s ease-in-out infinite; }
.animate-bar-3 { animation: bounce-bar-3 0.9s ease-in-out infinite; }
.animate-bar-4 { animation: bounce-bar-4 1.1s ease-in-out infinite; }

.paused-bar {
  animation-play-state: paused !important;
}
</style>