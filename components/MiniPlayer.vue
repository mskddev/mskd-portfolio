<template>
  <div class="flex items-center gap-3">
    <!-- Dynamic Album Art -->
    <div class="w-8 h-8 rounded-md bg-gray-700 overflow-hidden flex-shrink-0">
      <img :src="coverUrl" class="w-full h-full object-cover" />
    </div>

    <!-- Controls & Info -->
    <div class="flex flex-col gap-1 w-32">
      <div class="text-[10px] truncate font-medium text-white">{{ currentSong.title }}</div>
      <div class="h-1 w-full bg-gray-700 rounded-full cursor-pointer" @click="seek">
        <div class="h-full bg-purple-500 transition-all duration-100" :style="{ width: progress + '%' }"></div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="flex gap-1 text-white">
      <button @click="prevSong"><Icon name="ph:skip-back-fill" class="w-4 h-4" /></button>
      <button @click="togglePlay"><Icon :name="isPlaying ? 'ph:pause-fill' : 'ph:play-fill'" class="w-5 h-5" /></button>
      <button @click="nextSong"><Icon name="ph:skip-forward-fill" class="w-4 h-4" /></button>
    </div>

    <audio ref="audioPlayer" :src="currentSong.url" @timeupdate="updateProgress" @ended="nextSong" />
  </div>
</template>

<script setup>
import * as mm from 'music-metadata-browser';

const isPlaying = ref(false)
const audioPlayer = ref(null)
const progress = ref(0)
const currentIndex = ref(0)
const coverUrl = ref('/default-cover.png')
const playlist = ref([])

// Load all music files from the public/music folder
const loadPlaylist = async () => {
  try {
    const response = await fetch('/api/music')
    const files = await response.json()
    playlist.value = files.map(file => ({
      title: file.replace(/^.*\//, '').replace(/\.[^.]+$/, ''),
      url: file
    }))
  } catch (err) {
    console.error('Failed to load playlist:', err)
    playlist.value = []
  }
}

const currentSong = computed(() => playlist.value[currentIndex.value] || { title: '', url: '' })

// Extract metadata when the song changes
const loadMetadata = async () => {
  if (!currentSong.value.url) return
  
  try {
    const response = await fetch(currentSong.value.url)
    const blob = await response.blob()
    const metadata = await mm.parseBlob(blob)

    if (metadata.common.picture && metadata.common.picture.length > 0) {
      const pic = metadata.common.picture[0]
      const blob = new Blob([new Uint8Array(pic.data)], { type: pic.format })
      coverUrl.value = URL.createObjectURL(blob)
    } else {
      coverUrl.value = '/default-cover.png'
    }
  } catch (err) {
    coverUrl.value = '/default-cover.png'
  }
}

// Initialize
onMounted(async () => {
  await loadPlaylist()
  loadMetadata()
})

// Watch for song changes
watch(() => currentIndex.value, loadMetadata)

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
