<template>
  <div class="pt-10">
    <UContainer class="mb-12 text-center lg:text-left">
        <h1 class="text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter">
          {{ $t('pages.about.title') }}
        </h1>
        <p class="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
          {{ $t('pages.about.subtitle') }}
        </p>
    </UContainer>
    <AboutSection :hide-title="true" />
  </div>
</template>
