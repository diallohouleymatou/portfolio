<template>
  <ClientOnly>
    <button
      aria-label="Theme"
      class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      @click="toggleTheme"
    >
      <UIcon 
        :name="colorMode.value === 'dark' ? 'i-heroicons-moon' : 'i-heroicons-sun'" 
        class="w-6 h-6 text-gray-600 dark:text-gray-300"
      />
    </button>
    <template #fallback>
      <div class="w-10 h-10" />
    </template>
  </ClientOnly>
</template>

<script setup>
const colorMode = useColorMode()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>