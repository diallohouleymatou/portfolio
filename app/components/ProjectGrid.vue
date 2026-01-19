<template>
  <section class="pb-24 bg-transparent transition-colors duration-500">
    <UContainer>
      <!-- Hidden Title for accessibility -->
      <h2 class="sr-only">{{ $t('nav.projects') }}</h2>
      
      <div class="flex flex-col md:flex-row justify-end items-center mb-8">
        <!-- Filters (Native Pill Style) - Aligned to right/center now that header is gone -->
        <div class="flex flex-wrap gap-2 bg-gray-100 dark:bg-gray-900 p-1.5 rounded-xl">
          <button 
            v-for="filter in filters" 
            :key="filter"
            class="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300"
            :class="currentFilter === filter ? 'bg-white dark:bg-gray-800 text-primary-600 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'"
            @click="currentFilter = filter"
          >
            {{ $t(`filters.${filter}`) }}
          </button>
        </div>
      </div>

      <!-- Mobile Feed View (Instagram/App Style) -->
      <div class="md:hidden space-y-8">
        <div v-for="project in filteredProjects" :key="project.id" class="flex flex-col gap-3">
          <!-- Card Header -->
          <div class="flex items-center gap-3 px-1">
            <div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center">
              <UIcon :name="project.icon || 'i-heroicons-code-bracket'" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
            </div>
            <div class="flex flex-col">
              <span class="text-sm font-bold text-gray-900 dark:text-white">{{ project.title }}</span>
              <span class="text-[10px] text-gray-500 uppercase tracking-wide">{{ project.type }}</span>
            </div>
          </div>

          <!-- Card Media (Full Width) -->
          <div class="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm">
            <NuxtImg 
              :src="project.image" 
              :alt="project.title" 
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <!-- Overlay Tag -->
            <div class="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs font-medium border border-white/10">
              {{ project.year }}
            </div>
          </div>

          <!-- Card Actions / Description -->
          <div class="px-1 space-y-2">
            <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {{ $t(project.description) }}
            </p>
            <div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <span v-for="tag in project.tech.slice(0, 3)" :key="tag" class="px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-md text-[10px] font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">
                #{{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop Bento Grid Layout -->
      <div class="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
        <ProjectCard 
          v-for="project in filteredProjects" 
          :key="project.id" 
          :project="project"
          class="h-full"
        />
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

const currentFilter = ref('all')
const filters = ['all', 'web', 'mobile', 'odoo', 'tool']

const filteredProjects = computed(() => {
  if (currentFilter.value === 'all') return projects
  return projects.filter(p => p.type === currentFilter.value)
})
</script>