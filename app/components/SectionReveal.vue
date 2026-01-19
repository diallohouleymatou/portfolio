<template>
  <div 
    ref="sectionRef"
    class="min-h-fit w-full flex flex-col justify-center snap-start scroll-mt-16 transition-all duration-1000 ease-out will-change-transform overflow-visible"
    :class="[
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
      extraClasses
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  extraClasses?: string
}>(), {
  extraClasses: ''
})

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          isVisible.value = true
        }, 100)
      }
    })
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -5% 0px" // More lenient trigger
  })

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
  
  onUnmounted(() => {
    observer.disconnect()
  })
})
</script>
