<script setup>
const i18nHead = useLocaleHead({
  addSeoAttributes: true
})
useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang,
    dir: i18nHead.value.htmlAttrs?.dir
  }
}))
const currentDir = computed(() => i18nHead.value.htmlAttrs?.dir || 'ltr')
</script>

<template>
  <div :dir="currentDir">
    <NuxtPage />
    <AppNavbar />
  </div>
</template>