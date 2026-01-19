<template>
  <div class="relative py-20 bg-white dark:bg-gray-950 min-h-[80vh] overflow-hidden">
    <!-- Background Grid Effect -->
    <div class="absolute inset-0 z-0 opacity-30 dark:opacity-10 pointer-events-none">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div class="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary-100/40 dark:bg-primary-900/10 rounded-full blur-[120px] -translate-x-1/2"></div>
    </div>

    <UContainer class="relative z-10">
      <div class="mb-20 text-center lg:text-left">
        <h1 class="text-6xl md:text-7xl font-display font-bold mb-6 text-gray-900 dark:text-white tracking-tighter">
          {{ $t('pages.playground.title') }}
        </h1>
        <p class="text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light mx-auto lg:mx-0">
          {{ $t('pages.playground.subtitle') }}
        </p>
      </div>

      <div class="space-y-32">
        <!-- Feature 1: CycleFlow -->
        <section class="grid lg:grid-cols-2 gap-16 items-center group perspective-1000">
          <div class="relative h-[500px] flex items-center justify-center transition-transform duration-500 hover:rotate-y-12 preserve-3d">
             <!-- Glow behind phone -->
             <div class="absolute inset-0 bg-primary-500/20 dark:bg-primary-500/10 blur-3xl rounded-full transform scale-75"></div>

            <!-- Abstract Phone UI (CSS Only) -->
            <div class="relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden flex flex-col z-10">
              <!-- Notch -->
              <div class="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20"></div>
              
              <!-- Screen Content -->
              <div class="flex-1 bg-gray-950 p-6 relative overflow-hidden">
                <!-- UI Elements -->
                <div class="w-12 h-12 rounded-full bg-primary-500/20 mb-8 mt-8 flex items-center justify-center">
                  <UIcon name="i-heroicons-heart" class="w-6 h-6 text-primary-500" />
                </div>
                <div class="h-8 w-3/4 bg-gray-800 rounded-lg mb-4"></div>
                <div class="h-4 w-1/2 bg-gray-800/50 rounded-lg mb-12"></div>
                
                <!-- Chart -->
                <div class="flex items-end gap-2 h-32 mb-8">
                  <div class="w-full bg-primary-500/20 rounded-t-lg h-[40%]"></div>
                  <div class="w-full bg-primary-500/40 rounded-t-lg h-[70%]"></div>
                  <div class="w-full bg-primary-500 rounded-t-lg h-[50%]"></div>
                  <div class="w-full bg-primary-500/30 rounded-t-lg h-[80%]"></div>
                </div>

                <!-- List -->
                <div class="space-y-3">
                  <div class="h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3">
                    <div class="w-8 h-8 rounded-full bg-gray-800"></div>
                    <div class="h-2 w-20 bg-gray-800 rounded"></div>
                  </div>
                  <div class="h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3">
                    <div class="w-8 h-8 rounded-full bg-gray-800"></div>
                    <div class="h-2 w-20 bg-gray-800 rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Floating Card -->
            <div class="absolute -right-12 bottom-20 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 animate-float z-20">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                  <UIcon name="i-heroicons-check" class="w-6 h-6" />
                </div>
                <div>
                  <div class="text-xs font-bold uppercase tracking-wider text-gray-400">{{ $t('pages.playground.prediction') }}</div>
                  <div class="text-lg font-bold">{{ $t('pages.playground.accuracy') }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-8">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 text-xs font-bold uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-primary-500"></span>
              {{ $t('pages.playground.featured') }}
            </div>
            
            <h2 class="text-5xl font-bold text-gray-900 dark:text-white">CycleFlow</h2>
            
            <p class="text-xl text-gray-500 leading-relaxed">
              {{ $t('pages.playground.cycle_flow_desc') }}
            </p>

            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <div class="text-2xl font-bold text-gray-900 dark:text-white mb-1">{{ $t('pages.playground.flutter_label') }}</div>
                <div class="text-sm text-gray-500">{{ $t('pages.playground.flutter_desc') }}</div>
              </div>
              <div class="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <div class="text-2xl font-bold text-gray-900 dark:text-white mb-1">{{ $t('pages.playground.nestjs_label') }}</div>
                <div class="text-sm text-gray-500">{{ $t('pages.playground.nestjs_desc') }}</div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Playground - Houleymatou Diallo'
})
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
.preserve-3d {
  transform-style: preserve-3d;
}
.rotate-y-12 {
  transform: rotateY(-12deg) rotateX(5deg);
}
</style>
