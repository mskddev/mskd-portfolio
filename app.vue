<script setup>
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
    class: locale.value === 'fa' ? 'lang-fa' : ''
  }
}))
</script>

<template>
  <div>
    <NuxtPage />
    <AppNavbar />
  </div>
</template>