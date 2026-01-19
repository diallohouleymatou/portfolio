<template>
  <div class="bg-gray-50 dark:bg-gray-900 min-h-screen pb-24">
    <div v-if="doc">
      <!-- Hero Section -->
      <div class="relative h-[50vh] md:h-[60vh] w-full overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800">
        <div class="absolute inset-0 bg-black/50 z-10"></div>
        <NuxtImg 
          v-if="doc.heroImage" 
          :src="doc.heroImage" 
          class="absolute inset-0 w-full h-full object-cover opacity-80"
          format="webp"
        />
        <div class="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-12 lg:p-16 max-w-6xl mx-auto">
          <UBadge variant="solid" color="white" class="w-fit mb-4 text-gray-900 font-bold uppercase tracking-widest px-4 py-2">
            {{ doc.date }}
          </UBadge>
          <h1 class="text-3xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter mb-4 drop-shadow-2xl leading-tight">
            {{ doc.title }}
          </h1>
          <p class="text-lg md:text-xl lg:text-2xl text-gray-100 font-light max-w-3xl leading-relaxed">
            {{ doc.description }}
          </p>
        </div>
      </div>

      <UContainer class="mt-16 md:mt-20">
        <!-- Stats Grid -->
        <div v-if="doc.stats" class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 md:mb-20">
          <div v-for="stat in doc.stats" :key="stat.label" 
               class="bg-white dark:bg-gray-950 p-8 rounded-3xl border-2 border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-xl transition-shadow text-center group hover:border-primary-500">
            <div class="text-3xl md:text-4xl font-black text-primary-600 mb-2 group-hover:scale-110 transition-transform">
              {{ stat.value }}
            </div>
            <div class="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
              {{ stat.label }}
            </div>
          </div>
        </div>

        <!-- Content Body -->
        <div class="prose prose-lg md:prose-xl dark:prose-invert max-w-none 
                    prose-headings:font-black prose-headings:tracking-tight prose-headings:mb-4
                    prose-h1:text-4xl prose-h1:mb-6
                    prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                    prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                    prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-6
                    prose-strong:text-primary-600 dark:prose-strong:text-primary-400 prose-strong:font-bold
                    prose-ul:my-6 prose-ul:list-disc prose-ul:pl-6
                    prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:mb-2
                    prose-img:rounded-3xl prose-img:shadow-xl
                    prose-a:text-primary-600 hover:prose-a:text-primary-500 prose-a:font-medium
                    prose-code:text-primary-600 prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded">
          <ContentRenderer :value="doc" />
        </div>

        <!-- Navigation Footer -->
        <div class="mt-20 md:mt-24 pt-12 border-t-2 border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <UButton to="/projects" variant="ghost" color="gray" size="xl" icon="i-heroicons-arrow-left" class="w-full sm:w-auto">
            {{ $t('projects.back_to_projects') || 'Back to Projects' }}
          </UButton>
          <UButton to="/contact" variant="solid" color="primary" size="xl" icon="i-heroicons-chat-bubble-left-right" class="w-full sm:w-auto">
            {{ $t('nav.contact') || 'Work with Me' }}
          </UButton>
        </div>
      </UContainer>
    </div>
    
    <UContainer v-else class="py-24 text-center">
      <h1 class="text-4xl font-black mb-4">Case Study Not Found</h1>
      <p class="text-gray-500 mb-8">This case study is not available yet.</p>
      <UButton to="/projects" variant="solid" color="primary" size="xl">
        Back to Projects
      </UButton>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const slug = route.params.slug as string | string[]
const path = Array.isArray(slug) ? slug.join('/') : slug

const { data: doc } = await useAsyncData(`case-study-${locale.value}-${path}`, () =>
  queryCollection('caseStudies').path(`/case-studies/${locale.value}/${path}`).first()
)

definePageMeta({
  layout: 'default'
})
</script>
