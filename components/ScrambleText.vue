<template>
  <span 
    class="font-mono text-rose-500 dark:text-rose-400 bg-rose-500/10 dark:bg-rose-400/10 px-1.5 py-0.5 rounded select-none cursor-help inline-block font-semibold tracking-wider transition-colors duration-200" 
    :title="`Censored Word (${text.length} letters)`"
  >
    {{ scrambledText }}
  </span>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true
  }
});

const symbols = ['!', '@', '#', '$', '%', '^', '&', '*'];
const scrambledText = ref('');
let intervalId: any = null;

const scramble = () => {
  let result = '';
  for (let i = 0; i < props.text.length; i++) {
    const char = props.text[i];
    // Preserve spaces/punctuation if any got included, scramble only alphanumeric/words
    if (/\w/.test(char)) {
      result += symbols[Math.floor(Math.random() * symbols.length)];
    } else {
      result += char;
    }
  }
  scrambledText.value = result;
};

onMounted(() => {
  scramble();
  intervalId = setInterval(scramble, 200);
});

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});
</script>
