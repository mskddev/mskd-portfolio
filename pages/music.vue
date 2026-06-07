<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300 overflow-x-hidden">
    <!-- Background Blobs -->
    <div id="blob-container" class="fixed inset-0 z-0 pointer-events-none">
      <div class="blob blob-1 absolute bg-blue-500/10 dark:bg-blue-500/5 w-80 h-80 rounded-full blur-[100px] transition-all duration-1000" :style="{ backgroundColor: isPlaying ? `${accentColor}15` : '' }"></div>
      <div class="blob blob-2 absolute bg-purple-500/10 dark:bg-purple-500/5 w-96 h-96 rounded-full blur-[120px] right-10 top-1/4"></div>
      <div class="blob blob-3 absolute bg-pink-500/10 dark:bg-pink-500/5 w-80 h-80 rounded-full blur-[100px] bottom-10 left-10"></div>
    </div>

    <main class="relative z-10 max-w-5xl mx-auto px-4 py-12 md:py-24">
      <h1 class="text-4xl md:text-5xl font-bold mb-8 md:mb-12 text-center ltr:md:text-left rtl:md:text-right">
        {{ $t('music.title') }}
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        <!-- Now Playing Card -->
        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="w-full bg-white/40 dark:bg-neutral-900/40 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 sticky top-6">
            <h2 class="text-xs uppercase tracking-wider text-neutral-400 font-bold mb-1">
              {{ $t('music.nowPlaying') }}
            </h2>

            <!-- Cover Art Showcase -->
            <div class="relative w-full aspect-square rounded-2xl bg-neutral-200 dark:bg-neutral-800 overflow-hidden shadow-lg flex items-center justify-center">
              <div 
                v-if="coverUrl"
                class="absolute inset-0 rounded-2xl blur-2xl opacity-60 animate-pulse-glow"
                :style="{ backgroundColor: accentColor }"
              ></div>
              <img 
                v-if="coverUrl" 
                :src="coverUrl" 
                class="relative z-10 w-full h-full object-cover rounded-2xl shadow-inner" 
                alt="Album Art" 
              />
              <Icon 
                v-else 
                name="ph:music-notes-fill" 
                class="w-24 h-24 text-neutral-400 dark:text-neutral-600 relative z-10 animate-bounce-slow" 
              />
            </div>

            <!-- Title & Artist -->
            <div class="text-center w-full min-w-0">
              <h3 class="text-xl font-bold truncate">{{ songTitle }}</h3>
              <p class="text-sm mt-1 font-medium transition-colors duration-500" :style="{ color: accentColor }">{{ songArtist }}</p>
            </div>

            <!-- Controls & Progress -->
            <div class="w-full flex flex-col gap-4">
              <!-- Slider Progress Bar -->
              <div class="relative w-full group">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="0.1"
                  :value="progress"
                  @input="handleSeek"
                  class="w-full h-1.5 rounded-full cursor-pointer appearance-none bg-neutral-300 dark:bg-neutral-700 outline-none"
                  :style="{
                    background: `linear-gradient(to right, ${accentColor} 0%, ${accentColor} ${progress}%, var(--progress-bg, #d1d5db) ${progress}%, var(--progress-bg, #d1d5db) 100%)`
                  }"
                />
              </div>

              <!-- Buttons Row -->
              <div class="flex items-center justify-center gap-6 mt-1">
                <button 
                  @click="togglePlay" 
                  class="w-14 h-14 rounded-full flex items-center justify-center text-white transition-all shadow-md active:scale-95 hover:scale-105"
                  :style="{ backgroundColor: accentColor }"
                >
                  <Icon :name="isPlaying ? 'ph:pause-fill' : 'ph:play-fill'" class="w-6 h-6" />
                </button>
                <button 
                  @click="nextSong" 
                  class="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 active:scale-95 hover:scale-105"
                  :style="{ borderColor: `${accentColor}40`, color: accentColor }"
                >
                  <Icon name="ph:skip-forward-fill" class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Playlist Card -->
        <div class="lg:col-span-7 flex flex-col">
          <div class="w-full bg-white/30 dark:bg-neutral-900/30 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-3xl p-6 shadow-2xl flex flex-col gap-4">
            <h2 class="text-lg font-bold mb-2">
              {{ $t('music.playlist') }}
            </h2>

            <div class="flex flex-col gap-2.5 max-h-[600px] overflow-y-auto pr-1">
              <div 
                v-for="(track, index) in playlist" 
                :key="track.url"
                @click="selectSong(index)"
                class="flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all duration-300 select-none group"
                :class="currentIndex === index 
                  ? 'border-white/40 dark:border-white/15 shadow-md bg-white/60 dark:bg-neutral-800/50' 
                  : 'border-transparent hover:border-neutral-300 dark:hover:border-neutral-800 bg-white/20 dark:bg-neutral-950/20'"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <div 
                    class="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-colors duration-500"
                    :class="currentIndex === index ? 'text-white' : 'bg-neutral-200/50 dark:bg-neutral-800/50 text-neutral-500'"
                    :style="currentIndex === index ? { backgroundColor: accentColor } : {}"
                  >
                    <span v-if="currentIndex === index && isPlaying" class="flex items-center justify-center">
                      <Icon name="svg-spinners:bars-scale-middle" class="w-4 h-4" />
                    </span>
                    <span v-else>{{ index + 1 }}</span>
                  </div>
                  <div class="min-w-0">
                    <p 
                      class="font-semibold text-sm md:text-base truncate group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300"
                      :class="currentIndex === index ? 'text-neutral-950 dark:text-white font-bold' : 'text-neutral-700 dark:text-neutral-300'"
                    >
                      {{ cleanTrackTitle(track.title) }}
                    </p>
                  </div>
                </div>

                <div class="flex items-center gap-2 flex-shrink-0">
                  <Icon 
                    name="ph:play-circle-fill" 
                    class="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    :style="{ color: accentColor }"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'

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
  selectSong,
  togglePlay,
  nextSong
} = useAudio()

const handleSeek = (e) => {
  seekTo.value = parseFloat(e.target.value)
}

const cleanTrackTitle = (title) => {
  return title.replace(/_/g, ' ')
}

onMounted(() => {
  // Parallax background animations for blobs
  gsap.to(".blob-1", {
    x: "random(-40, 40)",
    y: "random(-40, 40)",
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  })
  gsap.to(".blob-2", {
    x: "random(-30, 30)",
    y: "random(-30, 30)",
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  })
  gsap.to(".blob-3", {
    x: "random(-50, 50)",
    y: "random(-50, 50)",
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  })
})
</script>

<style scoped>
.blob {
  will-change: transform;
}

@keyframes pulse-glow {
  0%, 100% {
    filter: blur(24px);
    transform: scale(0.98);
    opacity: 0.5;
  }
  50% {
    filter: blur(32px);
    transform: scale(1.02);
    opacity: 0.7;
  }
}

.animate-pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 4s ease-in-out infinite;
}

/* Custom styles for range slider background in dark/light mode */
.dark {
  --progress-bg: #262626;
}

/* Styled range slider thumb */
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
  border: 2px solid v-bind(accentColor);
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
  transition: transform 0.1s ease;
}
input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}
input[type="range"]::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
  border: 2px solid v-bind(accentColor);
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
  transition: transform 0.1s ease;
}
input[type="range"]::-moz-range-thumb:hover {
  transform: scale(1.2);
}
</style>