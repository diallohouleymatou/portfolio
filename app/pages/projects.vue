<template>
  <div class="relative py-20 bg-white dark:bg-gray-950 min-h-[80vh] overflow-hidden">
    <!-- Background Grid Effect -->
    <div class="absolute inset-0 z-0 opacity-30 dark:opacity-10 pointer-events-none">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100/50 dark:bg-primary-900/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
    </div>

    <UContainer class="relative z-10">
      <div class="mb-12 text-center lg:text-left">
        <h1 class="text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter">
          {{ $t('pages.projects.title') }}
        </h1>
        <p class="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
          {{ $t('pages.projects.subtitle') }}
        </p>
      </div>

      <ProjectGrid />
    </UContainer>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Projects - Houleymatou Diallo'
})
</script>