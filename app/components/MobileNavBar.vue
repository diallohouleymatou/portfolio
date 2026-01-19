<template>
  <header class="fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-white/5 md:hidden pt-safe transition-transform duration-300" :class="{ '-translate-y-full': !showNavbar }">
    <div class="h-14 px-4 flex items-center justify-between">
      <!-- Left: Logo/Avatar (Mini) -->
      <NuxtLink :to="localePath('/')" class="w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-white/10" aria-label="Home">
        <NuxtImg src="/assets/images/headshot.png" alt="Houleymatou Diallo" class="w-full h-full object-cover" />
      </NuxtLink>

      <!-- Center: Current Page Title -->
      <h1 class="absolute left-1/2 -translate-x-1/2 font-bold text-sm uppercase tracking-widest text-gray-900 dark:text-white">
        {{ pageTitle }}
      </h1>

      <!-- Right: Actions -->
      <div class="flex items-center gap-2">
        <ClientOnly>
          <button 
            @click="toggleTheme"
            class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300"
            aria-label="Toggle Theme"
          >
            <UIcon 
              :name="colorMode.value === 'dark' ? 'i-heroicons-moon' : 'i-heroicons-sun'" 
              class="w-4 h-4" 
            />
          </button>
        </ClientOnly>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()
const colorMode = useColorMode()

const showNavbar = ref(true)
let lastScroll = 0

// Determine page title based on route
const pageTitle = computed(() => {
  if (route.path === localePath('/')) return 'Houleymatou'
  if (route.path.includes('projects')) return t('nav.projects')
  if (route.path.includes('playground')) return t('nav.playground')
  if (route.path.includes('about')) return t('nav.about')
  if (route.path.includes('contact')) return t('nav.contact')
  return 'Houleymatou'
})

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

// Scroll behavior
onMounted(() => {
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

const onScroll = () => {
  const currentScroll = window.scrollY
  if (currentScroll <= 0) {
    showNavbar.value = true
    return
  }
  
  if (currentScroll > lastScroll && currentScroll > 60) {
    // Scrolling down
    showNavbar.value = false
  } else {
    // Scrolling up
    showNavbar.value = true
  }
  lastScroll = currentScroll
}
</script>

<style scoped>
.pt-safe {
  padding-top: env(safe-area-inset-top, 0px);
}
</style>