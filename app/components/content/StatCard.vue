<template>
  <div class="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
    <div class="text-3xl font-black text-primary-600 mb-2 tracking-tighter">{{ value }}</div>
    <div class="text-sm font-bold text-gray-500 uppercase tracking-widest">{{ label }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>
