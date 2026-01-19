<template>
  <div class="relative py-20 bg-white dark:bg-gray-950 min-h-[80vh] overflow-hidden">
    <!-- Background Grid Effect -->
    <div class="absolute inset-0 z-0 opacity-30 dark:opacity-10 pointer-events-none">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/50 dark:bg-orange-900/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
    </div>

    <UContainer class="relative z-10">
      <div class="mb-16 text-center md:text-left">
        <h1 class="text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter">
          {{ $t('pages.contact.title') }}
        </h1>
        <p class="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
          {{ $t('contact.description') }}
        </p>
      </div>

      <ContactSection :hide-title="true" />
    </UContainer>
  </div>
</template>

<script setup lang="ts">
const loading = ref(false)
const route = useRoute()

onMounted(() => {
  if (route.query.subject) {
    // Logic handled in ContactSection form if needed
  }
})

useHead({
  title: 'Contact - Houleymatou Diallo'
})
</script>