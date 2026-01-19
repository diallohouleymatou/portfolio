<template>
  <div class="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-3xl select-none group touch-none" ref="container">
    <!-- After Image (Background) -->
    <NuxtImg 
      :src="after" 
      class="absolute inset-0 w-full h-full object-cover" 
      draggable="false"
    />
    <div class="absolute top-4 right-4 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">AFTER</div>

    <!-- Before Image (Clipped) -->
    <div 
      class="absolute inset-0 w-full h-full overflow-hidden" 
      :style="{ width: `${position}%` }"
    >
      <NuxtImg 
        :src="before" 
        class="absolute inset-0 w-full h-full object-cover max-w-none" 
        :style="{ width: `${containerWidth}px` }"
        draggable="false"
      />
      <div class="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">BEFORE</div>
    </div>

    <!-- Slider Handle -->
    <div 
      class="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
      :style="{ left: `${position}%` }"
      @mousedown="startDrag"
      @touchstart="startDrag"
    >
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl">
        <UIcon name="i-heroicons-arrows-right-left" class="w-5 h-5 text-gray-900" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useElementSize } from '@vueuse/core'

const props = defineProps<{
  before: string
  after: string
}>()

const container = ref<HTMLElement | null>(null)
const { width: containerWidth } = useElementSize(container)
const position = ref(50)
const isDragging = ref(false)

const startDrag = () => {
  isDragging.value = true
}

const stopDrag = () => {
  isDragging.value = false
}

const onMove = (event: MouseEvent | TouchEvent) => {
  if (!isDragging.value || !container.value) return

  const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX
  const rect = container.value.getBoundingClientRect()
  const x = clientX - rect.left
  const newPosition = (x / rect.width) * 100

  position.value = Math.min(100, Math.max(0, newPosition))
}

onMounted(() => {
  window.addEventListener('mousemove', onMove)
  window.addEventListener('touchmove', onMove)
  window.addEventListener('mouseup', stopDrag)
  window.addEventListener('touchend', stopDrag)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('touchmove', onMove)
  window.removeEventListener('mouseup', stopDrag)
  window.removeEventListener('touchend', stopDrag)
})
</script>
