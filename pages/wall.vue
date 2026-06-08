<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300 relative overflow-hidden pb-32">
    <!-- Animated background blob -->
    <div id="blob-container" class="fixed inset-0 z-0 pointer-events-none">
      <div class="blob absolute bg-emerald-500/10 dark:bg-emerald-500/5 w-[500px] h-[500px] rounded-full blur-[150px] top-[-10%] left-[-10%]"></div>
      <div class="blob absolute bg-rose-500/10 dark:bg-rose-500/5 w-[500px] h-[500px] rounded-full blur-[150px] bottom-[-10%] right-[-10%]"></div>
    </div>

    <main class="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-16">
      <!-- Header -->
      <header class="text-center mb-16 max-w-2xl mx-auto">
        <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-4 bg-gradient-to-r from-emerald-500 via-neutral-900 to-rose-500 dark:from-emerald-400 dark:via-neutral-100 dark:to-rose-400 bg-clip-text text-transparent">
          {{ $t('wall.title') }}
        </h1>
        <p class="text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed">
          {{ $t('wall.description') }}
        </p>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <!-- Message Form Panel -->
        <section class="lg:col-span-1 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl border border-neutral-200/50 dark:border-neutral-800/50 rounded-3xl p-6 md:p-8 shadow-xl relative">
          <form @submit.prevent="submitPost" class="space-y-6">
            <div>
              <label for="sender_name" class="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {{ $t('wall.form.namePlaceholder') }}
              </label>
              <input
                id="sender_name"
                v-model="senderName"
                type="text"
                maxLength="30"
                class="w-full px-4 py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 dark:focus:ring-emerald-500/30 dark:focus:border-emerald-400 transition-all outline-none text-sm font-medium"
                :class="{ 'border-rose-500 focus:ring-rose-500/50 dark:border-rose-500': nameError }"
                placeholder="e.g. Neo"
                @input="nameError = ''"
              />
              <p v-if="nameError" class="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                <Icon name="ic:round-error-outline" class="w-3.5 h-3.5" />
                {{ nameError }}
              </p>
            </div>

            <div>
              <label for="message" class="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {{ $t('wall.form.messagePlaceholder') }}
              </label>
              <textarea
                id="message"
                v-model="messageText"
                rows="4"
                maxLength="200"
                class="w-full px-4 py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 dark:focus:ring-emerald-500/30 dark:focus:border-emerald-400 transition-all outline-none text-sm resize-none"
                :class="{ 'border-rose-500 focus:ring-rose-500/50 dark:border-rose-500': messageError }"
                placeholder="What's on your mind?"
                @input="messageError = ''"
              ></textarea>
              <div class="flex justify-between items-center mt-1.5">
                <p v-if="messageError" class="text-xs text-rose-500 font-medium flex items-center gap-1">
                  <Icon name="ic:round-error-outline" class="w-3.5 h-3.5" />
                  {{ messageError }}
                </p>
                <span v-else class="text-neutral-400 dark:text-neutral-600 text-xs"></span>
                <span class="text-xs font-mono text-neutral-400 dark:text-neutral-500 ml-auto">
                  {{ messageText.length }}/200
                </span>
              </div>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full py-3.5 px-6 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-100 font-semibold text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              <Icon v-if="isSubmitting" name="svg-spinners:ring-resize" class="w-4 h-4" />
              <span>{{ isSubmitting ? $t('wall.form.submitting') : $t('wall.form.submit') }}</span>
            </button>

            <p v-if="submitError" class="text-xs text-rose-500 font-medium text-center bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
              {{ submitError }}
            </p>
          </form>
        </section>

        <!-- Message Grid Section -->
        <section class="lg:col-span-2">
          <!-- Loading state -->
          <div v-if="pending" class="flex flex-col items-center justify-center py-20 gap-3">
            <Icon name="svg-spinners:blocks-scale" class="w-10 h-10 text-emerald-500" />
            <span class="text-sm text-neutral-500 font-medium">Loading messages...</span>
          </div>

          <!-- Empty state -->
          <div v-else-if="!posts || posts.length === 0" class="flex flex-col items-center justify-center py-20 text-center bg-white/40 dark:bg-neutral-900/40 backdrop-blur-xl border border-neutral-200/50 dark:border-neutral-800/50 rounded-3xl p-8 shadow-sm">
            <Icon name="ph:pencil-circle-light" class="w-16 h-16 text-neutral-300 dark:text-neutral-700 mb-4 animate-bounce" />
            <h3 class="text-lg font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              {{ $t('wall.emptyState') }}
            </h3>
          </div>

          <!-- Grid of Cards -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="post in posts"
              :key="post.id"
              class="post-card bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl border border-neutral-200/50 dark:border-neutral-800/50 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:scale-[1.01] hover:border-emerald-500/30 dark:hover:border-rose-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <!-- Card Header with Avatar & Meta -->
                <div class="flex items-center gap-3.5 mb-4">
                  <div 
                    v-html="getAvatarSvg(post.sender_name)" 
                    class="w-10 h-10 rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex-shrink-0 flex items-center justify-center overflow-hidden"
                  ></div>
                  <div class="min-w-0">
                    <h4 class="font-bold text-sm text-neutral-800 dark:text-neutral-200 truncate">
                      {{ post.sender_name }}
                    </h4>
                    <span class="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 block">
                      {{ formatTimestamp(post.timestamp) }}
                    </span>
                  </div>
                  <!-- Glitch Tag Indicator -->
                  <span 
                    v-if="post.isFlagged" 
                    class="ml-auto text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-rose-500/10 dark:bg-rose-400/10 text-rose-500 dark:text-rose-400 border border-rose-500/20 dark:border-rose-400/20 select-none animate-pulse"
                  >
                    GLITCH_DETECTED
                  </span>
                </div>

                <!-- Card Message -->
                <div class="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 break-words font-medium whitespace-pre-wrap">
                  <template v-if="post.isFlagged && post.flaggedWords && post.flaggedWords.length > 0">
                    <template v-for="(part, idx) in parseMessageText(post.message, post.flaggedWords)" :key="idx">
                      <ScrambleText v-if="part.isBad" :text="part.text" />
                      <span v-else>{{ part.text }}</span>
                    </template>
                  </template>
                  <template v-else>
                    {{ post.message }}
                  </template>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { createAvatar } from '@dicebear/core';
import * as glyphs from '@dicebear/collection';
import { gsap } from 'gsap';
import ScrambleText from '~/components/ScrambleText.vue';

// Define the shape of a post
interface Post {
  id: number;
  sender_name: string;
  message: string;
  timestamp: string;
  flaggedWords: string[];
  isFlagged: boolean;
}

// Fetch posts list from the Nuxt API
const { data: posts, pending, refresh } = await useFetch<Post[]>('/api/posts');

// Form state
const senderName = ref('');
const messageText = ref('');

// Validation state
const nameError = ref('');
const messageError = ref('');
const submitError = ref('');
const isSubmitting = ref(false);

// Generate Dicebear Glyph Avatar
const getAvatarSvg = (name: string) => {
  try {
    return createAvatar(glyphs.glyphs, {
      seed: name || 'Anonymous',
    }).toString();
  } catch (error) {
    console.error('Error creating avatar:', error);
    return '';
  }
};

// Form Validation
const validateForm = () => {
  let isValid = true;
  
  if (!senderName.value || !senderName.value.trim()) {
    nameError.value = useNuxtApp().$i18n.t('wall.validation.nameRequired');
    isValid = false;
  } else if (senderName.value.trim().length > 30) {
    nameError.value = 'Name must be 30 characters or less.';
    isValid = false;
  } else {
    nameError.value = '';
  }
  
  if (!messageText.value || !messageText.value.trim()) {
    messageError.value = useNuxtApp().$i18n.t('wall.validation.messageRequired');
    isValid = false;
  } else if (messageText.value.trim().length > 200) {
    messageError.value = 'Message must be 200 characters or less.';
    isValid = false;
  } else {
    messageError.value = '';
  }
  
  return isValid;
};

// Submit message
const submitPost = async () => {
  if (!validateForm()) return;
  
  isSubmitting.value = true;
  submitError.value = '';
  
  try {
    // We use $fetch for action-based posts inside event handlers as useFetch shouldn't be called inside nested handlers
    await $fetch('/api/posts', {
      method: 'POST',
      body: {
        sender_name: senderName.value.trim(),
        message: messageText.value.trim()
      }
    });
    
    // Clear the message input, keep name for convenience
    messageText.value = '';
    
    // Re-fetch the wall posts list
    await refresh();
  } catch (error: any) {
    console.error('Submit error:', error);
    submitError.value = error.data?.statusMessage || 'An error occurred while posting your message.';
  } finally {
    isSubmitting.value = false;
  }
};

// Split the message by bad words to selectively render ScrambleText
const parseMessageText = (msg: string, flaggedWords: string[]) => {
  if (!flaggedWords || flaggedWords.length === 0) {
    return [{ text: msg, isBad: false }];
  }

  // Sort bad words by length descending so that sub-words aren't split incorrectly (e.g. 'hacker' before 'hack')
  const sortedWords = [...flaggedWords]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (sortedWords.length === 0) {
    return [{ text: msg, isBad: false }];
  }

  // Escape special characters for regex
  const escapedWords = sortedWords.map(w => w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const regex = new RegExp(`(${escapedWords.join('|')})`, 'gi');

  const parts = msg.split(regex);
  return parts.map(part => {
    const isBad = sortedWords.some(badWord => badWord.toLowerCase() === part.toLowerCase());
    return {
      text: part,
      isBad
    };
  });
};

// Nice format for timestamps
const formatTimestamp = (dateStr: string) => {
  try {
    const date = new Date(dateStr.replace(' ', 'T') + 'Z'); // Handle SQLite Datetime format
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    return dateStr;
  }
};

onMounted(() => {
  // Animate the blobs
  gsap.to(".blob", {
    x: "random(-80, 80)",
    y: "random(-80, 80)",
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});
</script>

<style scoped>
.blob {
  will-change: transform;
}
.post-card {
  animation: scaleUpIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes scaleUpIn {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
