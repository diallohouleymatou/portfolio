<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
    <div v-for="(image, index) in images" :key="index" class="relative group rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800">
      <NuxtImg 
        :src="image" 
        class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  images: string[]
}>()
</script>
