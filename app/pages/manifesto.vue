<template>
  <div class="relative py-32 bg-white dark:bg-gray-950 min-h-screen overflow-hidden">
    <!-- Background Grid Effect -->
    <div class="absolute inset-0 z-0 opacity-20 dark:opacity-10 pointer-events-none">
       <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
       <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-50/50 dark:bg-primary-900/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3"></div>
    </div>

    <UContainer class="relative z-10 max-w-3xl">
      <h1 class="text-6xl md:text-8xl font-display font-medium text-gray-900 dark:text-white mb-24 tracking-tight leading-none whitespace-pre-line text-center lg:text-left">
        {{ $t('manifesto.title') }}<span class="text-primary-500">.</span>
      </h1>

      <div class="space-y-32">
        <section v-for="(principle, index) in principles" :key="index" class="group relative pl-8 border-l border-primary-200 dark:border-primary-900">
          <span class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-100 dark:bg-primary-900 border border-primary-500"></span>
          <span class="text-xs font-mono font-bold text-primary-600 mb-4 block tracking-widest">0{{ index + 1 }}</span>
          
          <ClientOnly>
            <ScrollRevealText 
              tag="h2" 
              :text="$t(`manifesto.principles.${principle}.title`)" 
              class="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-6 group-hover:text-primary-600 transition-colors duration-500 block"
            />
          </ClientOnly>

          <p class="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-light leading-relaxed">
            {{ $t(`manifesto.principles.${principle}.desc`) }}
          </p>
        </section>
      </div>

      <div class="mt-32 pt-12 border-t border-gray-200 dark:border-slate-800 flex justify-center lg:justify-start">
        <MagneticButton to="/contact" variant="solid" size="xl" class="rounded-full px-12 shadow-xl shadow-primary-500/20">
          {{ $t('manifesto.cta') }}
        </MagneticButton>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
const principles = ['p1', 'p2', 'p3', 'p4']

useHead({
  title: 'Manifesto - Houleymatou Diallo'
})
</script>