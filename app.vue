<script setup>
const i18nHead = useLocaleHead({
  addSeoAttributes: true
})
useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang
  }
}))
</script>

<template>
  <div>
    <NuxtPage />
    <AppNavbar />
  </div>
</template>