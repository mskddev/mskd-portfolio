<template>
  <div class="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen transition-colors duration-300 relative overflow-x-hidden pb-32">

    <main class="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-16">
      <!-- Header -->
      <header class="text-center mb-16 max-w-2xl mx-auto">
        <h1
            class="text-4xl md:text-6xl font-bold tracking-tight mb-4 pb-2 leading-[1.15]
                 bg-gradient-to-r from-rose-500 via-neutral-900 to-rose-500
                 dark:from-rose-400 dark:via-neutral-100 dark:to-rose-400
                 bg-clip-text text-transparent"
        >
          {{ $t('wall.title') }}
        </h1>

        <p class="text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed">
          {{ $t('wall.description') }}
        </p>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <!-- Message Form Panel -->
        <section class="lg:col-span-1 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 md:p-8 relative">
          <form @submit.prevent class="space-y-6 opacity-70">
            <div>
              <label for="sender_name" class="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {{ $t('wall.form.namePlaceholder') }}
              </label>
              <input
                  id="sender_name"
                  disabled
                  type="text"
                  class="w-full px-4 py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 cursor-not-allowed transition-all outline-none text-sm font-medium"
                  placeholder="Neo"
              />
            </div>

            <div>
              <label for="message" class="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {{ $t('wall.form.messagePlaceholder') }}
              </label>
              <textarea
                  id="message"
                  disabled
                  rows="4"
                  class="w-full px-4 py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 cursor-not-allowed transition-all outline-none text-sm resize-none"
                  placeholder="What's on your mind?"
              ></textarea>
            </div>

            <button
                type="button"
                disabled
                class="w-full py-3.5 px-6 rounded-2xl border border-neutral-800 dark:border-neutral-200 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold text-sm opacity-50 cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Icon name="mdi:lock" class="w-4 h-4" />
              <span>Submissions Locked</span>
            </button>
          </form>
        </section>

        <!-- Message Grid Section -->
        <section class="lg:col-span-2">
          <!-- Loading state -->
          <div v-if="pending" class="flex flex-col items-center justify-center py-20 gap-3">
            <Icon name="svg-spinners:blocks-scale" class="w-10 h-10 text-rose-500" />
            <span class="text-sm text-neutral-500 font-medium">Loading messages...</span>
          </div>

          <!-- Empty state -->
          <div v-else-if="!posts || posts.length === 0" class="flex flex-col items-center justify-center px-20 py-20 text-center">
            <h3 class="text-lg font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              {{ $t('wall.emptyState') }}
            </h3>
          </div>

          <!-- Grid of Cards -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
                v-for="post in posts"
                :key="post.id"
                @click="selectPost(post.id)"
                :class="[
                  'post-card bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl border rounded-3xl p-6 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between cursor-pointer',
                  selectedPostId === post.id ? 'border-2' : 'border-neutral-200 dark:border-neutral-800'
                ]"
                :style="{
                  '--accent-color': accentColor,
                  borderColor: selectedPostId === post.id ? accentColor : undefined
                }"
            >
              <div>
                <div class="flex items-center gap-3.5 mb-4">
                  <img
                      :src="getAvatarUrl(post.sender_name)"
                      :alt="post.sender_name"
                      class="w-10 h-10 rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex-shrink-0 object-cover"
                  />
                  <div class="min-w-0 flex flex-col items-start">
                    <h4 dir="auto" class="font-bold text-sm text-neutral-800 dark:text-neutral-200 truncate max-w-full text-left">
                      {{ post.sender_name }}
                    </h4>
                    <span dir="ltr" class="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 block text-left">
                      {{ formatTimestamp(post.timestamp) }}
                    </span>
                  </div>
                </div>

                <div dir="auto" class="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 break-words font-medium whitespace-pre-wrap">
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
import { ref } from 'vue';
import ScrambleText from '~/components/ScrambleText.vue';
import { Style, Avatar } from '@dicebear/core';
import glyphsDefinition from '@dicebear/styles/glyphs.json';

const { accentColor } = useAudio()
const selectedPostId = ref<number | null>(null)

const selectPost = (id: number) => {
  if (selectedPostId.value === id) {
    selectedPostId.value = null
  } else {
    selectedPostId.value = id
  }
}

const glyphsStyle = new Style(glyphsDefinition as any);

const getAvatarUrl = (seed?: string) => {
  const avatar = new Avatar(glyphsStyle, {
    seed: seed || 'Anonymous',
  });
  return avatar.toDataUri();
};

interface Post {
  id: number;
  sender_name: string;
  message: string;
  timestamp: string;
  flaggedWords: string[];
  isFlagged: boolean;
}

const { data: posts, pending, refresh } = await useFetch<Post[]>('/api/posts');

const senderName = ref('');
const messageText = ref('');

const nameError = ref('');
const messageError = ref('');
const submitError = ref('');
const isSubmitting = ref(false);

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

const submitPost = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;
  submitError.value = '';

  try {
    await $fetch('/api/posts', {
      method: 'POST',
      body: {
        sender_name: senderName.value.trim(),
        message: messageText.value.trim()
      }
    });

    messageText.value = '';
    await refresh();
  } catch (error: any) {
    console.error('Submit error:', error);
    submitError.value = error.data?.statusMessage || 'An error occurred while posting your message.';
  } finally {
    isSubmitting.value = false;
  }
};

const parseMessageText = (msg: string, flaggedWords: string[]) => {
  if (!flaggedWords || flaggedWords.length === 0) {
    return [{ text: msg, isBad: false }];
  }

  const sortedWords = [...flaggedWords]
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);

  const escapedWords = sortedWords.map(w => w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const regex = new RegExp(`(${escapedWords.join('|')})`, 'gi');

  const parts = msg.split(regex);

  return parts.map(part => ({
    text: part,
    isBad: sortedWords.some(b => b.toLowerCase() === part.toLowerCase())
  }));
};

const formatTimestamp = (dateStr: string) => {
  try {
    const date = new Date(dateStr.replace(' ', 'T') + 'Z');
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateStr;
  }
};
</script>

<style scoped>
.post-card {
  animation: scaleUpIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.post-card:hover {
  border-color: color-mix(in srgb, var(--accent-color) 50%, transparent) !important;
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