<template>
  <blockquote class="my-12 pl-8 border-l-4 border-primary-600 italic text-xl md:text-2xl font-light text-gray-700 dark:text-gray-300 leading-relaxed">
    <slot />
    <footer v-if="author" class="mt-4 text-sm font-bold text-gray-500 uppercase tracking-widest not-italic">
      — {{ author }}
    </footer>
  </blockquote>
</template>

<script setup lang="ts">
defineProps<{
  author?: string
}>()
</script>
