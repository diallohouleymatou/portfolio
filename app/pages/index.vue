<template>
  <div>
    <!-- HomeHero -->
    <SectionReveal>
      <HomeHero />
    </SectionReveal>

    <!-- AboutSection -->
    <SectionReveal>
      <AboutSection />
    </SectionReveal>

    <!-- ProjectGrid - Might be taller, allow it to flow but start snapped -->
    <SectionReveal>
      <ProjectGrid />
    </SectionReveal>

    <!-- ContactSection -->
    <SectionReveal>
      <ContactSection />
    </SectionReveal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})
</script>