<template>
  <div class="min-h-screen flex flex-col font-sans text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-950 transition-colors duration-300">
    <ClientOnly>
      <ContextMenu />
    </ClientOnly>
    
    <!-- Mobile Navigation -->
    <MobileNavBar />
    
    <!-- Desktop Header -->
    <div class="hidden md:block">
      <AppHeader />
    </div>
    
    <!-- Main Content: Adjust padding for mobile (top nav) and desktop (header) -->
    <!-- pb-24 adds space for MobileTabBar on mobile -->
    <main class="flex-grow pt-14 md:pt-20 pb-24 md:pb-0">
      <slot />
    </main>

    <!-- Mobile Tab Bar -->
    <MobileTabBar />

    <BackToTop />

    <!-- Reduced padding from py-20 to py-12 -->
    <!-- Hide Footer on mobile to feel more like an app, or keep minimal? Let's hide full footer on mobile -->
    <footer class="hidden md:block py-12 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 relative overflow-hidden">
      <UContainer class="relative z-10">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
          <div class="md:col-span-2 space-y-4">
            <NuxtLink :to="localePath('/')" class="flex items-center gap-3 group w-fit">
              <span class="font-display font-bold text-gray-900 dark:text-white text-2xl tracking-tighter">
                HOULEYMATOU<span class="text-primary-600">.DEV</span>
              </span>
            </NuxtLink>
            <p class="text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed text-sm">
              {{ $t('hero.description') }}
            </p>
          </div>

          <div>
            <h2 class="font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">{{ $t('footer.navigation') }}</h2>
            <ul class="space-y-3">
              <li v-for="link in links" :key="link.path">
                <NuxtLink 
                  :to="localePath(link.path)" 
                  class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
                >
                  {{ $t(`nav.${link.key}`) }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">{{ $t('footer.contact') }}</h2>
            <ul class="space-y-3">
              <li>
                <a href="mailto:dhouleymatou150@gmail.com" class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors">
                  dhouleymatou150@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/221782775579" target="_blank" class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-100 dark:border-gray-900">
          <div class="text-xs text-gray-500 font-medium">
            <ClientOnly>
              © {{ new Date().getFullYear() }} Houleymatou Diallo. {{ $t('footer.rights') }}
            </ClientOnly>
          </div>
        </div>

      </UContainer>
    </footer>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const links = [
  { key: 'home', path: '/' },
  { key: 'projects', path: '/projects' },
  { key: 'playground', path: '/playground' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' }
]
</script>