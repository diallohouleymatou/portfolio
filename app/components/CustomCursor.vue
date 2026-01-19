<template>
  <div 
    class="fixed pointer-events-none z-[9999] hidden lg:block mix-blend-difference"
    :style="{
      left: `${x}px`,
      top: `${y}px`,
      transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
      transition: 'transform 0.15s ease-out, opacity 0.2s ease'
    }"
  >
    <div 
      class="w-4 h-4 bg-white rounded-full transition-all duration-300 ease-out"
      :class="{ 'w-6 h-6 opacity-60': isHovering }"
    ></div>
  </div>
</template>

<script setup lang="ts">
const x = ref(0)
const y = ref(0)
const isHovering = ref(false)

const updateCursor = (e: MouseEvent) => {
  x.value = e.clientX
  y.value = e.clientY
}

const handleMouseEnter = (e: MouseEvent) => {
  const target = e.target as HTMLElement
  if (
    target.tagName === 'A' || 
    target.tagName === 'BUTTON' || 
    target.closest('a') || 
    target.closest('button') ||
    target.classList.contains('cursor-hover')
  ) {
    isHovering.value = true
  }
}

const handleMouseLeave = () => {
  isHovering.value = false
}

onMounted(() => {
  window.addEventListener('mousemove', updateCursor)
  // Use event delegation for performance
  document.body.addEventListener('mouseover', handleMouseEnter)
  document.body.addEventListener('mouseout', handleMouseLeave)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', updateCursor)
  document.body.removeEventListener('mouseover', handleMouseEnter)
  document.body.removeEventListener('mouseout', handleMouseLeave)
})
</script>

<style scoped>
/* Ensure cursor doesn't interfere with clicks */
div {
  pointer-events: none;
}
</style>