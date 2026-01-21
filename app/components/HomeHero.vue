<template>
  <div class="relative min-h-screen flex items-center justify-center overflow-hidden py-24 bg-white dark:bg-gray-950">
    <!-- Soft Background Shapes -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 dark:bg-orange-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3"></div>
    </div>

    <UContainer class="relative z-10">
      <!-- Mobile Layout (Dashboard Style) -->
      <div class="md:hidden flex flex-col items-center text-center space-y-8 pt-6 pb-12">
        <!-- Profile Card -->
        <div class="relative">
          <div class="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full scale-110"></div>
          <div class="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl">
            <NuxtImg 
              src="/assets/images/headshot.png" 
              alt="Houleymatou Diallo" 
              format="webp"
              width="128"
              height="128"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-white/10">
            <UIcon name="i-heroicons-check-badge" class="w-5 h-5 text-primary-500" />
          </div>
        </div>

        <div class="space-y-2">
          <h1 class="text-3xl font-display font-bold text-gray-900 dark:text-white">
            Houleymatou <span class="text-primary-600">Diallo</span>
          </h1>
          <p class="text-gray-500 dark:text-gray-400 text-sm font-medium">
            {{ $t('hero.role') }}
          </p>
        </div>

        <!-- Quick Stats / Actions -->
        <div class="grid grid-cols-3 gap-4 w-full">
          <NuxtLink to="/projects" class="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform">
            <div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <UIcon name="i-heroicons-briefcase" class="w-5 h-5" />
            </div>
            <span class="text-xs font-bold text-gray-700 dark:text-gray-300">{{ $t('nav.projects') }}</span>
          </NuxtLink>
          <a href="/assets/files/cv.pdf" target="_blank" class="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform">
            <div class="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <UIcon name="i-heroicons-document-text" class="w-5 h-5" />
            </div>
            <span class="text-xs font-bold text-gray-700 dark:text-gray-300">CV</span>
          </a>
          <NuxtLink to="/contact" class="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform">
            <div class="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
              <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5" />
            </div>
            <span class="text-xs font-bold text-gray-700 dark:text-gray-300">Contact</span>
          </NuxtLink>
        </div>

        <!-- Mini Bio -->
        <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed px-4">
          {{ $t('hero.description') }}
        </p>
      </div>

      <!-- Desktop Layout -->
      <div class="hidden md:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        <!-- Text Content -->
        <div class="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-10" ref="heroText">
          
          <div class="space-y-6">
            <!-- Badge Removed as per request -->
            <!-- <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/5 text-primary-700 dark:text-primary-300 text-sm font-bold uppercase tracking-widest border border-primary-100 dark:border-white/10 shadow-sm backdrop-blur-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse"></span>
              {{ $t('hero.badge') }}
            </div> -->

            <h1 class="font-display font-bold text-6xl sm:text-7xl md:text-8xl text-gray-900 dark:text-white leading-[1.05] tracking-tight">
              Houleymatou
              <!-- Distinct Amber color for Diallo to ensure visibility and personality -->
              <span class="block text-amber-600 dark:text-amber-400 drop-shadow-sm">Diallo.</span>
            </h1>
          </div>
          
          <div class="space-y-6 max-w-xl">
            <p class="text-2xl sm:text-3xl text-gray-800 dark:text-gray-100 font-medium">
              {{ $t('hero.role') }}
            </p>
            
            <p class="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              {{ $t('hero.description') }}
            </p>
          </div>

          <div class="flex flex-wrap justify-center lg:justify-start gap-5 pt-4">
            <NuxtLink 
              to="/contact" 
              class="px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold text-base uppercase tracking-wide hover:scale-105 transition-transform shadow-xl shadow-gray-950/10 dark:shadow-none"
            >
              {{ $t('hero.cta_contact') }}
            </NuxtLink>
            
            <a 
              href="/assets/files/cv.pdf" 
              target="_blank"
              class="px-10 py-4 bg-white dark:bg-transparent text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-full font-bold text-base uppercase tracking-wide hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
            >
              {{ $t('hero.cta_cv') }}
            </a>
          </div>
        </div>

        <!-- Visual Content -->
        <div class="lg:col-span-5 relative flex justify-center lg:justify-end lg:mr-10" ref="heroVisual">
          <div class="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px]">
            <!-- Decorative Ring -->
            <div class="absolute inset-0 rounded-full border-2 border-primary-200 dark:border-primary-800 scale-110 animate-spin-slow dashed-ring opacity-60"></div>
            
            <!-- Image Container -->
            <div class="relative w-full h-full rounded-full overflow-hidden border-[6px] border-white dark:border-gray-900 shadow-2xl ring-1 ring-gray-100 dark:ring-gray-800">
              <NuxtImg 
                src="/assets/images/headshot.png" 
                alt="Houleymatou Diallo" 
                format="webp"
                sizes="320px sm:640px"
                preload
                fetchpriority="high"
                width="450"
                height="450"
                class="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <!-- Floater -->

          </div>
        </div>

      </div>
    </UContainer>

    <!-- Scroll Down Indicator -->
    <div 
      class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-20 transition-colors duration-300"
      @click="scrollToContent"
      aria-label="Scroll down"
    >
      <UIcon name="i-heroicons-arrow-down" class="w-6 h-6 text-gray-600 dark:text-white hover:text-primary-500 dark:hover:text-primary-400 transition-colors" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'

const heroText = ref(null)
const heroVisual = ref(null)

const scrollToContent = () => {
  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  })
}

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.from(heroText.value.children, {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out'
  })

  tl.from(heroVisual.value, {
    scale: 0.9,
    opacity: 0,
    duration: 1.2,
    ease: 'back.out(1.7)'
  }, '-=0.8')
})
</script>

<style scoped>
.animate-spin-slow {
  animation: spin 30s linear infinite;
}
.dashed-ring {
  border-style: dashed;
}
.animate-bounce-slow {
  animation: bounce 4s infinite;
}
@keyframes spin {
  from { transform: rotate(0deg) scale(1.1); }
  to { transform: rotate(360deg) scale(1.1); }
}
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

.stroke-text {
  -webkit-text-stroke: 2px currentColor;
  -webkit-text-fill-color: transparent;
  color: #111827; /* gray-900 */
}

@media (prefers-color-scheme: dark) {
  .stroke-text {
    color: #ffffff;
  }
}

:global(.dark) .stroke-text {
  color: #ffffff;
}
</style>