<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 text-white overflow-hidden font-mono">
    <!-- Matrix/Glitch Background Effect -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">
      <div v-for="i in 20" :key="i" 
           class="absolute text-[10px] text-green-500 whitespace-nowrap animate-matrix"
           :style="{ 
             left: `${Math.random() * 100}%`, 
             animationDuration: `${Math.random() * 5 + 5}s`,
             animationDelay: `-${Math.random() * 5}s`
           }">
        {{ generateRandomBinary() }}
      </div>
    </div>

    <div class="text-center relative z-10 space-y-8 p-6">
      <div class="relative inline-block group">
        <h1 class="text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-gray-800 dark:from-white dark:to-gray-600 glitch-text" data-text="404">
          404
        </h1>
        <div class="absolute -inset-1 bg-primary-500/20 blur-xl group-hover:bg-primary-500/40 transition-all duration-500 rounded-full opacity-0 group-hover:opacity-100"></div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl md:text-4xl font-bold uppercase tracking-widest text-primary-500">
          System Failure
        </h2>
        <p class="text-gray-400 max-w-md mx-auto text-lg leading-relaxed">
          The coordinates you entered led to a void sector. <br>
          <span class="text-xs text-gray-600 mt-2 block">> ERROR_CODE: PAGE_NOT_FOUND_EXCEPTION</span>
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-4 pt-8">
        <UButton 
          to="/" 
          size="xl" 
          color="white" 
          variant="solid" 
          icon="i-heroicons-home"
          class="rounded-xl font-bold"
        >
          Initiate Reboot
        </UButton>
        <UButton 
          @click="handleBack"
          size="xl" 
          color="gray" 
          variant="ghost" 
          icon="i-heroicons-arrow-uturn-left"
          class="rounded-xl"
        >
          Rollback
        </UButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Nuxt automatically treats error.vue as the error layout if at root
const props = defineProps({
  error: Object
})

const handleBack = () => {
  clearError({ redirect: '/' })
}

const generateRandomBinary = () => {
  return Array(50).fill(0).map(() => Math.random() > 0.5 ? '1' : '0').join(' ')
}

useHead({
  title: '404 - Sector Not Found'
})
</script>

<style scoped>
.animate-matrix {
  writing-mode: vertical-rl;
  text-orientation: upright;
  animation-name: matrix-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes matrix-fall {
  from { transform: translateY(-100%); }
  to { transform: translateY(100vh); }
}

.glitch-text {
  position: relative;
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.glitch-text::before {
  left: 2px;
  text-shadow: -1px 0 #ff00c1;
  clip: rect(44px, 450px, 56px, 0);
  animation: glitch-anim 5s infinite linear alternate-reverse;
}

.glitch-text::after {
  left: -2px;
  text-shadow: -1px 0 #00fff9;
  clip: rect(44px, 450px, 56px, 0);
  animation: glitch-anim2 5s infinite linear alternate-reverse;
}

@keyframes glitch-anim {
  0% { clip: rect(30px, 9999px, 10px, 0); }
  5% { clip: rect(80px, 9999px, 5px, 0); }
  10% { clip: rect(10px, 9999px, 90px, 0); }
  15% { clip: rect(50px, 9999px, 20px, 0); }
  20% { clip: rect(10px, 9999px, 100px, 0); }
  100% { clip: rect(0, 9999px, 0, 0); }
}

@keyframes glitch-anim2 {
  0% { clip: rect(10px, 9999px, 80px, 0); }
  5% { clip: rect(50px, 9999px, 10px, 0); }
  10% { clip: rect(90px, 9999px, 30px, 0); }
  15% { clip: rect(20px, 9999px, 50px, 0); }
  20% { clip: rect(60px, 9999px, 10px, 0); }
  100% { clip: rect(0, 9999px, 0, 0); }
}
</style>