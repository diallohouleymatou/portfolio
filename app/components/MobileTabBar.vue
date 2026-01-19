<template>
  <nav aria-label="Mobile Navigation" class="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 md:hidden pb-safe">
    <div class="flex items-center justify-around px-2 pt-2 pb-1">
      <NuxtLink 
        v-for="link in links" 
        :key="link.path" 
        :to="localePath(link.path)"
        class="flex flex-col items-center gap-1 min-w-[64px] p-1 rounded-xl transition-colors group"
        active-class="text-primary-600 dark:text-primary-400"
        :class="route.path !== localePath(link.path) ? 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200' : ''"
      >
        <div class="relative">
          <UIcon 
            :name="link.icon" 
            class="w-6 h-6 transition-transform group-active:scale-90" 
            :class="isActive(link.path) ? 'scale-110' : ''"
          />
          <span 
            v-if="isActive(link.path)" 
            class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-600 dark:bg-primary-400 rounded-full"
          ></span>
        </div>
        <span class="text-[10px] font-medium tracking-wide">{{ $t(`nav.${link.key}`) }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const route = useRoute()

const links = [
  { key: 'home', path: '/', icon: 'i-heroicons-home' },
  { key: 'projects', path: '/projects', icon: 'i-heroicons-rectangle-stack' },
  { key: 'playground', path: '/playground', icon: 'i-heroicons-beaker' },
  { key: 'about', path: '/about', icon: 'i-heroicons-user' },
  { key: 'contact', path: '/contact', icon: 'i-heroicons-paper-airplane' }
]

const isActive = (path: string) => route.path === localePath(path)
</script>

<style scoped>
.pb-safe {
  padding-bottom: env(safe-area-inset-bottom, 20px);
}
</style>