import { useState } from '#app'

export const useAudio = () => {
  const isPlaying = useState<boolean>('audio_isPlaying', () => false)
  const playlist = useState<any[]>('audio_playlist', () => [])
  const currentIndex = useState<number>('audio_currentIndex', () => 0)
  const progress = useState<number>('audio_progress', () => 0)
  const songTitle = useState<string>('audio_songTitle', () => 'Loading...')
  const songArtist = useState<string>('audio_songArtist', () => '')
  const coverUrl = useState<string | null>('audio_coverUrl', () => null)
  const accentColor = useState<string>('audio_accentColor', () => '#9333EA')
  const seekTo = useState<number | null>('audio_seekTo', () => null)

  const currentSong = computed(() => playlist.value[currentIndex.value] || { title: '', url: '' })

  const selectSong = (index: number) => {
    if (index >= 0 && index < playlist.value.length) {
      currentIndex.value = index
      isPlaying.value = true
    }
  }

  const togglePlay = () => {
    isPlaying.value = !isPlaying.value
  }

  const nextSong = () => {
    if (playlist.value.length > 1) {
      let newIndex
      do {
        newIndex = Math.floor(Math.random() * playlist.value.length)
      } while (newIndex === currentIndex.value)
      currentIndex.value = newIndex
    }
  }

  return {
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
  }
}
