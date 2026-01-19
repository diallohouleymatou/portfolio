<template>
  <div 
    v-if="isVisible"
    class="fixed z-[9999] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-2xl p-2 min-w-[200px] animate-in fade-in zoom-in-95 duration-100"
    :style="{ left: `${x}px`, top: `${y}px` }"
    @click.stop
  >
    <div class="flex flex-col gap-1">
      <UButton 
        v-for="item in menuItems" 
        :key="item.label"
        variant="ghost" 
        color="gray"
        size="sm"
        class="justify-start text-left"
        :icon="item.icon"
        @click="handleAction(item)"
      >
        {{ item.label }}
        <span v-if="item.shortcut" class="ml-auto text-xs text-gray-400 font-mono">{{ item.shortcut }}</span>
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const isVisible = ref(false)
const x = ref(0)
const y = ref(0)
const { locale, setLocale } = useI18n()
const colorMode = useColorMode()
const router = useRouter()

const menuItems = computed(() => [
  { label: 'Back', icon: 'i-heroicons-arrow-left', action: 'back', shortcut: 'Alt+←' },
  { label: 'Forward', icon: 'i-heroicons-arrow-right', action: 'forward', shortcut: 'Alt+→' },
  { label: 'Reload', icon: 'i-heroicons-arrow-path', action: 'reload', shortcut: '⌘R' },
  { separator: true },
  { label: 'Copy Email', icon: 'i-heroicons-envelope', action: 'email' },
  { label: 'Source Code', icon: 'i-simple-icons-github', action: 'github' },
  { separator: true },
  { label: 'Toggle Theme', icon: 'i-heroicons-moon', action: 'theme' },
  { label: 'Switch Language', icon: 'i-heroicons-language', action: 'lang' }
])

const handleAction = (item: any) => {
  isVisible.value = false
  
  switch (item.action) {
    case 'back': router.back(); break
    case 'forward': router.forward(); break
    case 'reload': window.location.reload(); break
    case 'email': 
      navigator.clipboard.writeText('atidiane741@gmail.com')
      useToast().add({ title: 'Email copied to clipboard' })
      break
    case 'github': window.open('https://github.com/traorecheikh/portfolio', '_blank'); break
    case 'theme': 
      colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
      break
    case 'lang': 
      setLocale(locale.value === 'fr' ? 'en' : 'fr')
      break
  }
}

const showMenu = (e: MouseEvent) => {
  e.preventDefault()
  isVisible.value = true
  x.value = e.clientX
  y.value = e.clientY
  
  // Keep menu within viewport
  nextTick(() => {
    if (x.value + 200 > window.innerWidth) x.value -= 200
    if (y.value + 300 > window.innerHeight) y.value -= 300
  })
}

const closeMenu = () => {
  isVisible.value = false
}

onMounted(() => {
  window.addEventListener('contextmenu', showMenu)
  window.addEventListener('click', closeMenu)
  window.addEventListener('scroll', closeMenu)
})

onUnmounted(() => {
  window.removeEventListener('contextmenu', showMenu)
  window.removeEventListener('click', closeMenu)
  window.removeEventListener('scroll', closeMenu)
})
</script>