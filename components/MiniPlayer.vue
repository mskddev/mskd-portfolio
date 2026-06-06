<template>
  <div class="flex items-center gap-4 min-w-[400px]">
    <!-- Dynamic Album Art -->
    <div class="w-12 h-12 rounded-md bg-gray-700 overflow-hidden flex-shrink-0">
      <img v-if="coverUrl" :src="coverUrl" class="w-full h-full object-cover" ref="coverImage" @load="extractColor" />
    </div>

    <!-- Song Info & Progress -->
    <div class="flex flex-col gap-1 flex-1 min-w-0">
      <!-- Title -->
      <div class="text-xs font-semibold text-white overflow-hidden relative h-4 w-full">
        <div 
          class="whitespace-nowrap"
          :class="{ 'animate-scroll': isLongTitle }"
          :style="isLongTitle ? { paddingRight: '2rem' } : {}"
        >
          {{ songTitle }}<span v-if="isLongTitle" class="mx-8">{{ songTitle }}</span>
        </div>
      </div>
      <!-- Artist -->
      <div class="text-[10px] text-gray-400 truncate">{{ songArtist }}</div>
      <!-- Progress Bar -->
      <div class="h-1.5 w-full bg-gray-700 rounded-full cursor-pointer mt-0.5" @click="seek">
        <div 
          class="h-full rounded-full transition-all duration-100" 
          :style="{ width: progress + '%', backgroundColor: accentColor }"
        ></div>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex gap-2 text-white items-center">
      <button @click="prevSong" class="transition" :style="{ color: accentColor }">
        <Icon name="ph:skip-back-fill" class="w-5 h-5" />
      </button>
      <button @click="togglePlay" class="transition" :style="{ color: accentColor }">
        <Icon :name="isPlaying ? 'ph:pause-fill' : 'ph:play-fill'" class="w-6 h-6" />
      </button>
      <button @click="nextSong" class="transition" :style="{ color: accentColor }">
        <Icon name="ph:skip-forward-fill" class="w-5 h-5" />
      </button>
      
      <!-- Volume Control -->
      <div class="relative ml-1" @mouseenter="showVolume = true" @mouseleave="showVolume = false">
        <button class="transition" :style="{ color: accentColor }">
          <Icon name="ph:speaker-high-fill" class="w-5 h-5" />
        </button>
        <div 
          v-show="showVolume"
          class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-800 rounded-lg p-3 shadow-lg z-50"
        >
          <input 
            type="range" 
            min="0" 
            max="100" 
            v-model="volume"
            @input="updateVolume"
            class="h-20 cursor-pointer"
            orient="vertical"
            style="writing-mode: vertical-lr; direction: rtl;"
            :style="{ accentColor: accentColor }"
          />
        </div>
      </div>
    </div>

    <audio ref="audioPlayer" :src="currentSong.url" @timeupdate="updateProgress" @ended="nextSong" />
  </div>
</template>

<style scoped>
@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-scroll {
  animation: scroll 12s linear infinite;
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
const showVolume = ref(false)
const songTitle = ref('Loading...')
const songArtist = ref('')
const accentColor = ref('#9333EA')

const isLongTitle = computed(() => songTitle.value && songTitle.value.length > 30)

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
    let dominantColor = { r: 147, g: 51, b: 234 } // default purple
    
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
  if (!currentSong.value.url) {
    console.log('No song URL available')
    return
  }
  
  console.log('Loading metadata for:', currentSong.value.url)
  
  try {
    const response = await fetch(currentSong.value.url)
    const blob = await response.blob()
    console.log('Blob size:', blob.size, 'type:', blob.type)
    
    const metadata = await mm.parseBlob(blob)
    console.log('Metadata:', metadata)
    
    // Extract title and artist
    songTitle.value = metadata.common.title || currentSong.value.title
    songArtist.value = metadata.common.artist || metadata.common.artists?.join(', ') || 'Unknown Artist'
    
    console.log('Title:', songTitle.value, 'Artist:', songArtist.value)

    // Extract cover art
    if (metadata.common.picture && metadata.common.picture.length > 0) {
      const pic = metadata.common.picture[0]
      console.log('Picture format:', pic.format, 'data length:', pic.data.length)
      const imageBlob = new Blob([new Uint8Array(pic.data)], { type: pic.format })
      const url = URL.createObjectURL(imageBlob)
      coverUrl.value = url
      console.log('Cover URL created:', url)
    } else {
      console.log('No picture found in metadata')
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
  console.log('Component mounted')
  await loadPlaylist()
  console.log('Playlist loaded:', playlist.value)
  await nextTick()
  loadMetadata()
  updateVolume()
})

// Watch for song changes
watch(() => currentIndex.value, () => {
  console.log('Song changed to index:', currentIndex.value)
  loadMetadata()
})

const togglePlay = () => {
  isPlaying.value ? audioPlayer.value.pause() : audioPlayer.value.play()
  isPlaying.value = !isPlaying.value
}

const nextSong = () => {
  currentIndex.value = (currentIndex.value + 1) % playlist.value.length
  playAfterSwitch()
}

const prevSong = () => {
  currentIndex.value = (currentIndex.value - 1 + playlist.value.length) % playlist.value.length
  playAfterSwitch()
}

const updateVolume = () => {
  if (audioPlayer.value) {
    audioPlayer.value.volume = volume.value / 100
  }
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
