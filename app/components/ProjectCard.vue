<template>
  <div class="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    
    <NuxtLink :to="project.caseStudy || project.link" class="block h-full flex flex-col">
      <!-- Image Section -->
      <div class="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800">
        <NuxtImg 
          v-if="project.image"
          :src="project.image"
          :alt="project.title"
          format="webp"
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div v-else class="w-full h-full flex items-center justify-center text-gray-300">
          <UIcon name="i-heroicons-photo" class="w-12 h-12" />
        </div>
        
        <!-- Hover Overlay -->
        <div class="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors duration-300"></div>
      </div>

      <!-- Content Section -->
      <div class="p-6 flex-1 flex flex-col">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="font-display font-bold text-xl text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {{ project.title }}
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {{ $t(project.description) }}
            </p>
          </div>
          <div class="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors">
             <UIcon name="i-heroicons-arrow-up-right" class="w-4 h-4 text-gray-500 group-hover:text-primary-600 transition-colors" />
          </div>
        </div>

        <div class="mt-auto pt-4 flex flex-wrap gap-2">
          <span 
            v-for="tech in project.tech.slice(0, 3)" 
            :key="tech"
            class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 group-hover:border-primary-100 dark:group-hover:border-primary-900/50 transition-colors"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
  project: Project
}>()
</script>
