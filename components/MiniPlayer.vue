<template>
  <div class="flex items-center gap-2.5 w-[260px] md:w-[300px]">
    <!-- Dynamic Album Art with Glow -->
    <div class="relative flex-shrink-0">
      <div 
        v-if="coverUrl"
        class="absolute inset-0 rounded-lg blur-xl animate-pulse-glow transition-opacity duration-700"
        :class="isPlaying ? 'opacity-100' : 'opacity-0'"
        :style="{ backgroundColor: accentColor }"
      ></div>
      <div class="relative w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gray-700 overflow-hidden">
        <img v-if="coverUrl" :src="coverUrl" class="w-full h-full object-cover" ref="coverImage" @load="extractColor" />
      </div>
    </div>

    <!-- Song Info, Controls & Progress -->
    <div class="flex flex-col gap-1 flex-1 min-w-0">
      <!-- Title, Artist & Controls Row -->
      <div class="flex items-center justify-between gap-2">
        <!-- Title & Artist -->
        <div class="flex flex-col gap-0.5 flex-1 min-w-0">
          <!-- Title -->
          <div class="text-xs md:text-sm font-semibold text-gray-900 dark:text-white overflow-hidden relative h-4 md:h-5">
            <div 
              class="whitespace-nowrap absolute left-0"
              :class="{ 'animate-scroll': isLongTitle }"
            >
              <span>{{ songTitle }}</span>
              <span v-if="isLongTitle" class="ml-8">{{ songTitle }}</span>
            </div>
          </div>
          <!-- Artist -->
          <div 
            class="text-[9px] md:text-[10px] truncate leading-tight transition-colors duration-300"
            :style="{ color: accentColor }"
          >
            {{ songArtist }}
          </div>
        </div>
        
        <!-- Controls -->
        <div class="flex gap-0.5 items-center flex-shrink-0">
          <button @click="togglePlay" class="transition hover:opacity-80" :style="{ color: accentColor }">
            <Icon :name="isPlaying ? 'ic:round-pause' : 'ic:round-play-arrow'" class="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button @click="nextSong" class="transition hover:opacity-80" :style="{ color: accentColor }">
            <Icon name="ic:round-skip-next" class="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
      
      <!-- Progress Bar -->
      <div class="h-1 md:h-1.5 w-full bg-gray-700/30 dark:bg-gray-700 rounded-full cursor-pointer" @click="seek">
        <div 
          class="h-full rounded-full transition-all duration-100" 
          :style="{ width: progress + '%', backgroundColor: accentColor }"
        ></div>
      </div>
    </div>

    <audio ref="audioPlayer" :src="currentSong.url" @timeupdate="updateProgress" @ended="nextSong" />
  </div>
</template>

<style scoped>
@keyframes scroll {
  0% { 
    transform: translateX(0); 
  }
  100% { 
    transform: translateX(calc(-50% - 1rem)); 
  }
}

@keyframes pulse-glow {
  0%, 100% { 
    filter: blur(48px);
    transform: scale(0.95);
  }
  50% { 
    filter: blur(52px);
    transform: scale(1.05);
  }
}

.animate-scroll {
  animation: scroll 12s linear infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2.5s ease-in-out infinite;
}
</style>

<script setup>
import * as mm from 'music-metadata-browser';
import { ref, computed, watch, onMounted, nextTick } from 'vue';

const {
  isPlaying,
  playlist,
  currentIndex,
  progress,
  songTitle,
  songArtist,
  coverUrl,
  accentColor,
  seekTo,
  currentSong,
  selectSong,
  togglePlay,
  nextSong
} = useAudio()

const audioPlayer = ref(null)
const coverImage = ref(null)

const isLongTitle = computed(() => songTitle.value && songTitle.value.length > 25)

// Load the build-generated manifest from public/music/playlist.json.
const loadPlaylist = async () => {
  if (playlist.value.length > 0) return
  try {
    const response = await fetch('/music/playlist.json', { cache: 'no-store' })
    const files = await response.json()
    const fileArray = Array.isArray(files) ? files : []
    const mapped = fileArray
      .map((entry) => {
        if (typeof entry === 'string') {
          return {
            title: entry.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
            url: entry,
            artist: 'Unknown Artist'
          }
        }

        if (!entry || typeof entry !== 'object' || !entry.url) {
          return null
        }

        return {
          title: entry.title || entry.url.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
          url: entry.url,
          artist: entry.artist || 'Unknown Artist'
        }
      })
      .filter(Boolean)
    
    // Shuffle the queue once on load (Fisher-Yates)
    for (let i = mapped.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
    }
    
    playlist.value = mapped
    currentIndex.value = 0
  } catch (err) {
    console.error('Failed to load playlist:', err)
    playlist.value = []
  }
}

// Extract accent color from cover art
const extractColor = () => {
  if (!coverImage.value) return
  
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = coverImage.value
    
    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img, 0, 0, img.width, img.height)
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data
    
    // Sample colors and find the most vibrant one
    let maxSaturation = 0
    let dominantColor = { r: 147, g: 51, b: 234 }
    
    for (let i = 0; i < data.length; i += 40) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      
      const max = Math.max(r, g, b)
      const min = Math.min(r, g, b)
      const saturation = max === 0 ? 0 : (max - min) / max
      
      if (saturation > maxSaturation && max > 100) {
        maxSaturation = saturation
        dominantColor = { r, g, b }
      }
    }
    
    accentColor.value = `rgb(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b})`
  } catch (err) {
    console.error('Failed to extract color:', err)
    accentColor.value = '#9333EA'
  }
}

// Extract metadata when the song changes
const loadMetadata = async () => {
  if (!currentSong.value.url) return
  
  try {
    const response = await fetch(currentSong.value.url)
    const blob = await response.blob()
    const metadata = await mm.parseBlob(blob)
    
    songTitle.value = metadata.common.title || currentSong.value.title
    songArtist.value =
      metadata.common.artist ||
      metadata.common.artists?.join(', ') ||
      currentSong.value.artist ||
      'Unknown Artist'

    if (metadata.common.picture && metadata.common.picture.length > 0) {
      const pic = metadata.common.picture[0]
      const imageBlob = new Blob([new Uint8Array(pic.data)], { type: pic.format })
      
      if (coverUrl.value && coverUrl.value.startsWith('blob:')) {
        URL.revokeObjectURL(coverUrl.value)
      }
      coverUrl.value = URL.createObjectURL(imageBlob)
    } else {
      coverUrl.value = null
      accentColor.value = '#9333EA'
    }
  } catch (err) {
    console.error('Failed to load metadata:', err)
    songTitle.value = currentSong.value.title
    songArtist.value = currentSong.value.artist || 'Unknown Artist'
    coverUrl.value = null
    accentColor.value = '#9333EA'
  }
}

// Initialize
onMounted(async () => {
  await loadPlaylist()
  await nextTick()
  await loadMetadata()
  // Set default volume
  if (audioPlayer.value) {
    audioPlayer.value.volume = 0.7
  }
})

// Watch for song changes
watch(currentIndex, async () => {
  await loadMetadata()
  if (isPlaying.value && audioPlayer.value) {
    await nextTick()
    audioPlayer.value.play().catch(err => console.error(err))
  }
})

// Watch isPlaying state
watch(isPlaying, (playing) => {
  if (!audioPlayer.value) return
  if (playing) {
    audioPlayer.value.play().catch(err => console.error(err))
  } else {
    audioPlayer.value.pause()
  }
})

// Watch seekTo state
watch(seekTo, (newVal) => {
  if (newVal !== null && audioPlayer.value && audioPlayer.value.duration) {
    audioPlayer.value.currentTime = (newVal / 100) * audioPlayer.value.duration
    seekTo.value = null
  }
})

const updateProgress = () => {
  if (audioPlayer.value) {
    progress.value = (audioPlayer.value.currentTime / audioPlayer.value.duration) * 100
  }
}

const seek = (e) => {
  const bar = e.currentTarget
  audioPlayer.value.currentTime = (e.offsetX / bar.clientWidth) * audioPlayer.value.duration
}
</script>
