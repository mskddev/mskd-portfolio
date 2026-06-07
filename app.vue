<script setup>
const i18nHead = useLocaleHead({
  addSeoAttributes: true
})
useHead({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang,
    dir: i18nHead.value.htmlAttrs?.dir
  }
})
</script>

<template>
  <div :dir="i18nHead.htmlAttrs?.dir">
    <NuxtPage />
    <AppNavbar />
  </div>
</template>