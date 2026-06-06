<template>
  <div class="flex items-center gap-3 w-[300px] md:w-[340px]">
    <!-- Dynamic Album Art with Glow -->
    <div class="relative flex-shrink-0">
      <div 
        v-if="coverUrl"
        class="absolute inset-0 rounded-lg blur-xl animate-pulse-glow transition-opacity duration-700"
        :class="isPlaying ? 'opacity-100' : 'opacity-0'"
        :style="{ backgroundColor: accentColor }"
      ></div>
      <div class="relative w-14 h-14 md:w-16 md:h-16 rounded-lg bg-gray-700 overflow-hidden">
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
          <div class="text-xs md:text-sm font-semibold text-white overflow-hidden relative h-4 md:h-5">
            <div 
              class="whitespace-nowrap absolute left-0"
              :class="{ 'animate-scroll': isLongTitle }"
            >
              <span>{{ songTitle }}</span>
              <span v-if="isLongTitle" class="ml-8">{{ songTitle }}</span>
            </div>
          </div>
          <!-- Artist -->
          <div class="text-[10px] md:text-xs text-gray-400 truncate leading-tight">{{ songArtist }}</div>
        </div>
        
        <!-- Controls -->
        <div class="flex gap-1 items-center flex-shrink-0">
          <button @click="togglePlay" class="transition hover:opacity-80" :style="{ color: accentColor }">
            <Icon :name="isPlaying ? 'ic:round-pause' : 'ic:round-play-arrow'" class="w-6 h-6 md:w-7 md:h-7" />
          </button>
          <button @click="nextSong" class="transition hover:opacity-80" :style="{ color: accentColor }">
            <Icon name="ic:round-skip-next" class="w-5 h-5 md:w-6 md:h-6" />
          </button>
          
          <!-- Volume Control -->
          <div class="relative">
            <!-- Mobile: Click to toggle mute -->
            <button 
              class="md:hidden transition hover:opacity-80" 
              :style="{ color: accentColor }"
              @click="toggleMute"
            >
              <Icon :name="isMuted ? 'ic:round-volume-off' : 'ic:round-volume-up'" class="w-5 h-5" />
            </button>
            
            <!-- Desktop: Hover for slider -->
            <div class="hidden md:block">
              <button 
                class="transition hover:opacity-80" 
                :style="{ color: accentColor }"
                @mouseenter="showVolumeDelayed"
                @click="toggleMute"
              >
                <Icon :name="isMuted ? 'ic:round-volume-off' : 'ic:round-volume-up'" class="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <div 
                v-show="showVolume"
                @mouseenter="keepVolumeOpen"
                @mouseleave="hideVolumeDelayed"
                class="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-gray-800 rounded-lg p-3 shadow-lg z-50"
              >
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  v-model="volume"
                  @input="updateVolume"
                  class="h-24 cursor-pointer"
                  orient="vertical"
                  style="writing-mode: vertical-lr; direction: rtl;"
                  :style="{ accentColor: accentColor }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Progress Bar -->
      <div class="h-1 md:h-1.5 w-full bg-gray-700 rounded-full cursor-pointer" @click="seek">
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

const isPlaying = ref(false)
const audioPlayer = ref(null)
const progress = ref(0)
const currentIndex = ref(0)
const coverUrl = ref(null)
const coverImage = ref(null)
const playlist = ref([])
const volume = ref(70)
const isMuted = ref(false)
const showVolume = ref(false)
const volumeTimer = ref(null)
const songTitle = ref('Loading...')
const songArtist = ref('')
const accentColor = ref('#9333EA')

const isLongTitle = computed(() => songTitle.value && songTitle.value.length > 25)

// Load all music files from the public/music folder
const loadPlaylist = async () => {
  try {
    const response = await fetch('/api/music')
    const files = await response.json()
    const fileArray = Array.isArray(files) ? files : []
    playlist.value = fileArray.map(file => ({
      title: file.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
      url: file
    }))
    
    // Pick a random song to start
    if (playlist.value.length > 0) {
      currentIndex.value = Math.floor(Math.random() * playlist.value.length)
    }
  } catch (err) {
    console.error('Failed to load playlist:', err)
    playlist.value = []
  }
}

const currentSong = computed(() => playlist.value[currentIndex.value] || { title: '', url: '' })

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
    songArtist.value = metadata.common.artist || metadata.common.artists?.join(', ') || 'Unknown Artist'

    if (metadata.common.picture && metadata.common.picture.length > 0) {
      const pic = metadata.common.picture[0]
      const imageBlob = new Blob([new Uint8Array(pic.data)], { type: pic.format })
      coverUrl.value = URL.createObjectURL(imageBlob)
    } else {
      coverUrl.value = null
      accentColor.value = '#9333EA'
    }
  } catch (err) {
    console.error('Failed to load metadata:', err)
    songTitle.value = currentSong.value.title
    songArtist.value = 'Unknown Artist'
    coverUrl.value = null
    accentColor.value = '#9333EA'
  }
}

// Initialize
onMounted(async () => {
  await loadPlaylist()
  await nextTick()
  loadMetadata()
  updateVolume()
})

// Watch for song changes
watch(() => currentIndex.value, () => {
  loadMetadata()
})

const togglePlay = () => {
  isPlaying.value ? audioPlayer.value.pause() : audioPlayer.value.play()
  isPlaying.value = !isPlaying.value
}

const nextSong = () => {
  // Pick a random song (shuffle)
  if (playlist.value.length > 1) {
    let newIndex
    do {
      newIndex = Math.floor(Math.random() * playlist.value.length)
    } while (newIndex === currentIndex.value)
    currentIndex.value = newIndex
  }
  playAfterSwitch()
}

const toggleMute = () => {
  if (audioPlayer.value) {
    isMuted.value = !isMuted.value
    audioPlayer.value.muted = isMuted.value
  }
}

const updateVolume = () => {
  if (audioPlayer.value) {
    audioPlayer.value.volume = volume.value / 100
    if (isMuted.value && volume.value > 0) {
      isMuted.value = false
      audioPlayer.value.muted = false
    }
  }
}

const showVolumeDelayed = () => {
  clearTimeout(volumeTimer.value)
  volumeTimer.value = setTimeout(() => {
    showVolume.value = true
  }, 150)
}

const keepVolumeOpen = () => {
  clearTimeout(volumeTimer.value)
  showVolume.value = true
}

const hideVolumeDelayed = () => {
  clearTimeout(volumeTimer.value)
  volumeTimer.value = setTimeout(() => {
    showVolume.value = false
  }, 300)
}

const playAfterSwitch = async () => {
  await nextTick()
  audioPlayer.value.play()
  isPlaying.value = true
}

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
