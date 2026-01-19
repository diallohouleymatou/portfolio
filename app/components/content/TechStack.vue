<template>
  <div class="py-8 overflow-x-auto no-scrollbar">
    <div class="flex gap-4">
      <div 
        v-for="tech in items" 
        :key="tech"
        class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl whitespace-nowrap shadow-sm"
      >
        <span class="font-bold text-sm text-gray-700 dark:text-gray-300">{{ tech }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: string[]
}>()
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
