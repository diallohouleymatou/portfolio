<template>
  <div>
    <!-- Fixed Header -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-white/5 h-20 transition-all duration-300">
      <UContainer class="h-full flex items-center justify-between">
        
        <!-- Logo -->
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 group">
          <img 
            src="/assets/images/projects/logo.png" 
            alt="Logo" 
            class="w-10 h-10 rounded-lg shadow-sm object-contain bg-gray-50 dark:bg-white/5 p-1 group-hover:scale-105 transition-transform"
          />
          <span class="font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
            Houleymatou
          </span>
        </NuxtLink>

        <!-- Navigation (Desktop) -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink 
            v-for="link in links" 
            :key="link.path" 
            :to="localePath(link.path)"
            class="text-base font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
            active-class="text-primary-600 dark:text-white font-semibold"
          >
            {{ $t(`nav.${link.key}`) }}
          </NuxtLink>
        </nav>

        <!-- Actions -->
        <div class="flex items-center gap-3">
          <!-- Theme Toggle -->
          <ClientOnly>
            <button 
              @click="toggleTheme"
              aria-label="Toggle Theme"
              class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
            >
              <UIcon 
                :name="colorMode.value === 'dark' ? 'i-heroicons-moon' : 'i-heroicons-sun'" 
                class="w-5 h-5" 
              />
            </button>
            <template #fallback>
              <button 
                class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                aria-label="Toggle Theme"
              >
                <div class="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" />
              </button>
            </template>
          </ClientOnly>

          <!-- Language Toggle -->
          <button 
            @click="toggleLocale"
            aria-label="Switch Language"
            class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold text-xs uppercase transition-colors"
          >
            {{ locale }}
          </button>

          <!-- Mobile Menu Toggle -->
          <button class="md:hidden p-2 text-gray-600 dark:text-gray-400" @click="isMobileMenuOpen = !isMobileMenuOpen" aria-label="Toggle Menu">
            <UIcon :name="isMobileMenuOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'" class="w-6 h-6" />
          </button>
        </div>
      </UContainer>
    </header>

    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-40 bg-white dark:bg-gray-950 pt-24 px-6 md:hidden transition-all">
      <nav class="flex flex-col gap-6">
        <NuxtLink 
          v-for="link in links" 
          :key="link.path" 
          :to="localePath(link.path)"
          class="text-2xl font-bold text-gray-900 dark:text-white"
          @click="isMobileMenuOpen = false"
        >
          {{ $t(`nav.${link.key}`) }}
        </NuxtLink>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()
const isMobileMenuOpen = ref(false)

const links = [
  { key: 'home', path: '/' },
  { key: 'projects', path: '/projects' },
  { key: 'playground', path: '/playground' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' }
]

const toggleTheme = () => colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
const toggleLocale = () => setLocale(locale.value === 'fr' ? 'en' : 'fr')
</script>
