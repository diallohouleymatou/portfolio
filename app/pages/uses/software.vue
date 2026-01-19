<template>
  <div class="pt-32 pb-24 bg-gray-50 dark:bg-gray-900/50 min-h-screen">
    <UContainer class="max-w-4xl">
      <div class="mb-16">
        <h1 class="text-4xl lg:text-6xl font-black font-display mb-6 text-gray-900 dark:text-white tracking-tighter">
          <span class="text-primary-600 mr-4">/</span>{{ $t('uses.title') }}
        </h1>
        <p class="text-xl lg:text-2xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {{ $t('uses.subtitle') }}
        </p>
      </div>

      <div class="space-y-16">
        <div v-for="(categoryTools, category) in groupedTools" :key="category">
          <h2 class="text-2xl font-black text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 uppercase tracking-widest">
            {{ category }}
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              v-for="tool in categoryTools" 
              :key="tool.name"
              class="group bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-500 transition-all duration-300 hover:shadow-lg"
            >
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
                  <UIcon :name="tool.icon || 'i-heroicons-wrench'" class="w-6 h-6" />
                </div>
                <div>
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1">{{ tool.name }}</h3>
                  <p class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed">
                    {{ $t(tool.description) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
import { tools } from '~/data/uses'

const groupedTools = computed(() => {
  return tools.reduce((acc, tool) => {
    if (!acc[tool.category]) {
      acc[tool.category] = []
    }
    acc[tool.category].push(tool)
    return acc
  }, {} as Record<string, typeof tools>)
})

useHead({
  title: '/uses - Houleymatou Diallo'
})
</script>