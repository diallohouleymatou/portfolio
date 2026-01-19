<template>
  <div class="pt-32 pb-24 bg-white dark:bg-gray-950 min-h-screen transition-colors duration-500">
    <UContainer>
      <div class="mb-16">
        <h1 class="text-4xl font-black mb-4">/design-system</h1>
        <p class="text-gray-500">The atomic elements of this portfolio.</p>
      </div>

      <!-- Typography -->
      <section class="mb-20">
        <h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8">Typography</h2>
        <div class="space-y-8">
          <div>
            <h1 class="text-6xl md:text-8xl font-black tracking-tighter">Display H1</h1>
            <p class="text-gray-400 font-mono text-xs mt-2">Space Grotesk Black / Tracking -0.05em</p>
          </div>
          <div>
            <h2 class="text-4xl md:text-5xl font-bold">Heading H2</h2>
            <p class="text-gray-400 font-mono text-xs mt-2">Space Grotesk Bold</p>
          </div>
          <div>
            <p class="text-xl md:text-2xl font-light leading-relaxed max-w-2xl">
              Body Large. Used for introductions and major content blocks. Optimized for readability with relaxed leading and lighter weight.
            </p>
            <p class="text-gray-400 font-mono text-xs mt-2">Inter Light</p>
          </div>
        </div>
      </section>

      <!-- Colors -->
      <section class="mb-20">
        <h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8">Colors</h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div v-for="shade in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="shade" class="space-y-2">
            <div :class="`h-20 w-full rounded-2xl bg-primary-${shade} shadow-sm`"></div>
            <div class="text-xs font-mono font-bold text-gray-500">Primary-{{ shade }}</div>
          </div>
        </div>
      </section>

      <!-- Components -->
      <section class="mb-20">
        <h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8">Components</h2>
        
        <div class="grid md:grid-cols-2 gap-12">
          <!-- Buttons -->
          <div class="space-y-6">
            <h3 class="font-bold">Buttons</h3>
            <div class="flex flex-wrap gap-4">
              <UButton color="primary" variant="solid" size="xl">Solid XL</UButton>
              <UButton color="gray" variant="solid" size="xl">Gray XL</UButton>
              <UButton color="primary" variant="ghost" size="xl">Ghost XL</UButton>
            </div>
            <div class="flex flex-wrap gap-4">
              <MagneticButton variant="solid">Magnetic Button</MagneticButton>
              <MagneticButton variant="outline">Outline</MagneticButton>
            </div>
          </div>

          <!-- Badges -->
          <div class="space-y-6">
            <h3 class="font-bold">Badges</h3>
            <div class="flex flex-wrap gap-4">
              <UBadge color="primary" variant="solid" size="lg">Primary</UBadge>
              <UBadge color="gray" variant="solid" size="lg">Gray</UBadge>
              <UBadge color="green" variant="subtle" size="lg">Subtle</UBadge>
            </div>
          </div>
        </div>
      </section>

    </UContainer>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Design System - Houleymatou Diallo'
})
</script>