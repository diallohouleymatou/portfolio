<template>
  <component 
    :is="to ? NuxtLink : 'button'"
    :to="to"
    ref="buttonRef"
    class="relative inline-flex items-center justify-center transition-colors duration-200"
    :class="[
      variant === 'solid' ? 'bg-primary-600 text-white hover:bg-primary-700' : 
      variant === 'outline' ? 'border-2 border-gray-200 dark:border-gray-800 hover:border-primary-500 text-gray-900 dark:text-white' : 
      'text-gray-600 dark:text-gray-400 hover:text-primary-600',
      size === 'xl' ? 'px-8 py-4 text-lg rounded-2xl' : 'px-6 py-3 text-base rounded-xl'
    ]"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { useMouseInElement } from '@vueuse/core'
import { gsap } from 'gsap'

const props = defineProps<{
  to?: string
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'md' | 'xl'
  strength?: number
}>()

const NuxtLink = resolveComponent('NuxtLink')
const buttonRef = ref(null)
const { elementX, elementY, isOutside, elementWidth, elementHeight } = useMouseInElement(buttonRef)

const strength = props.strength || 0.5

const onMouseMove = () => {
  if (isOutside.value) return

  const x = (elementX.value - elementWidth.value / 2) * strength
  const y = (elementY.value - elementHeight.value / 2) * strength

  gsap.to(buttonRef.value, {
    x: x,
    y: y,
    duration: 0.4,
    ease: 'power3.out'
  })
}

const onMouseLeave = () => {
  gsap.to(buttonRef.value, {
    x: 0,
    y: 0,
    duration: 0.7,
    ease: 'elastic.out(1, 0.3)'
  })
}
</script>
