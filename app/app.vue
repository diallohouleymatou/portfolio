<template>
  <NuxtLayout>
    <div class="grain-overlay"></div> <!-- Global Texture -->
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

useHead({
  htmlAttrs: {
    lang: 'fr'
  },
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Houleymatou` : 'Houleymatou - Software Engineer'
  }
})

useSeoMeta({
  title: 'Houleymatou Diallo - Software Engineer',
  ogTitle: 'Houleymatou Diallo - Software Engineer',
  description: 'Building high-performance mobile and backend systems.',
  ogDescription: 'Building high-performance mobile and backend systems.',
  twitterCard: 'summary_large_image',
})
</script>
