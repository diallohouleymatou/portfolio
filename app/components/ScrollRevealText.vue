<template>
  <component :is="tag" class="relative inline-block overflow-hidden leading-tight" aria-label="text">
    <span class="sr-only">{{ text }}</span>
    <span 
      v-for="(char, index) in splitText" 
      :key="index"
      class="inline-block will-change-transform"
      :class="{ 'mr-[0.2em]': char === ' ' }"
      ref="charsRef"
    >
      {{ char === ' ' ? '&nbsp;' : char }}
    </span>
  </component>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps<{
  text: string
  tag?: string
  animation?: 'disassemble' | 'scramble'
}>()

const charsRef = ref<HTMLElement[]>([])
const splitText = computed(() => props.text.split(''))

onMounted(() => {
  if (props.animation === 'disassemble') {
    // "Reassemble" effect: explode out -> in
    gsap.fromTo(charsRef.value, 
      {
        opacity: 0,
        scale: 0,
        y: () => gsap.utils.random(-100, 100),
        x: () => gsap.utils.random(-50, 50),
        rotation: () => gsap.utils.random(-90, 90)
      },
      {
        scrollTrigger: {
          trigger: charsRef.value[0]?.parentElement,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 1,
        scale: 1,
        y: 0,
        x: 0,
        rotation: 0,
        duration: 1,
        stagger: 0.02,
        ease: 'back.out(1.7)'
      }
    )
  } else {
    // Standard sleek reveal (default)
    gsap.fromTo(charsRef.value,
      {
        y: 100,
        opacity: 0
      },
      {
        scrollTrigger: {
          trigger: charsRef.value[0]?.parentElement,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power4.out'
      }
    )
  }
})
</script>
