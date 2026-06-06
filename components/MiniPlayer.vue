<template>
  <div class="flex items-center gap-3">
    <!-- Album Art -->
    <div class="w-8 h-8 rounded-md bg-gray-700 overflow-hidden flex-shrink-0">
      <img :src="currentSong.cover" class="w-full h-full object-cover" @error="handleImageError" />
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
const isPlaying = ref(false)
const audioPlayer = ref(null)
const progress = ref(0)
const currentIndex = ref(0)

// Playlist
const playlist = [
  { title: 'Sign Me Up', url: '/music/post-malone/sign-me-up.mp3', cover: '/music/post-malone/cover.jpg' },
  { title: 'Lemon Tree', url: '/music/post-malone/lemon-tree.mp3', cover: '/music/post-malone/cover.jpg' }
]

const currentSong = computed(() => playlist[currentIndex.value])

const togglePlay = () => {
  isPlaying.value ? audioPlayer.value.pause() : audioPlayer.value.play()
  isPlaying.value = !isPlaying.value
}

const nextSong = () => {
  currentIndex.value = (currentIndex.value + 1) % playlist.length
  playAfterSwitch()
}

const prevSong = () => {
  currentIndex.value = (currentIndex.value - 1 + playlist.length) % playlist.length
  playAfterSwitch()
}

const playAfterSwitch = async () => {
  await nextTick()
  audioPlayer.value.play()
  isPlaying.value = true
}

const updateProgress = () => {
  progress.value = (audioPlayer.value.currentTime / audioPlayer.value.duration) * 100
}

const seek = (e) => {
  const bar = e.currentTarget
  audioPlayer.value.currentTime = (e.offsetX / bar.clientWidth) * audioPlayer.value.duration
}

const handleImageError = (e) => (e.target.src = '/default-cover.png')
</script>