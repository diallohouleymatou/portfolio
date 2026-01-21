<template>
  <section class="relative py-24 bg-white dark:bg-gray-950 overflow-hidden">
    <!-- Background Grid Effect -->
    <div class="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
    </div>

    <UContainer class="relative z-10">
      <div class="grid lg:grid-cols-12 gap-16 lg:gap-24">
        
        <!-- Text Column -->
        <div class="lg:col-span-5 space-y-12 text-center lg:text-left">
          <div v-if="!hideTitle" class="space-y-6 flex flex-col items-center lg:items-start">
            <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white tracking-tight">
              {{ $t('about.title') }}
            </h2>
            <div class="w-20 h-1 bg-primary-500 rounded-full"></div>
          </div>

          <div class="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-400 font-light leading-relaxed mx-auto lg:mx-0">
            <p class="text-xl">
              {{ $t('about.description') }}
            </p>
            <p>
              {{ $t('about.from_pixel') }}
            </p>
          </div>

          <div class="space-y-10">
            <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4 text-left">
              {{ $t('about.experience') }}
            </h2>
            
            <div class="space-y-6">
              <div 
                v-for="exp in experiences" 
                :key="exp.id" 
                class="flex flex-col items-center text-center p-6 md:p-8 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-primary-500/30 transition-all duration-300 group"
              >
                <!-- Company Logo/Icon Circle -->
                <div class="w-14 h-14 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-primary-600 shadow-sm mb-4 group-hover:scale-110 transition-transform duration-500">
                  <UIcon v-if="exp.icon" :name="exp.icon" class="w-7 h-7" />
                  <span v-else class="text-xl font-bold">{{ exp.company.charAt(0) }}</span>
                </div>

                <!-- Content -->
                <div class="space-y-3 max-w-lg">
                  <div class="space-y-1">
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ exp.company }}</h3>
                    <p class="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">{{ exp.period }}</p>
                  </div>
                  
                  <p class="text-base font-medium text-gray-700 dark:text-gray-200">
                     {{ exp.role[locale as 'fr' | 'en'] }}
                  </p>
                  
                  <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                    {{ exp.description[locale as 'fr' | 'en'] }}
                  </p>

                  <div v-if="exp.skills && exp.skills[locale as 'fr' | 'en'].length" class="flex flex-wrap justify-center gap-2 pt-1">
                    <span 
                      v-for="skill in exp.skills[locale as 'fr' | 'en']" 
                      :key="skill" 
                      class="text-[9px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/5"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Skills Column (Bento Style with Color) -->
        <div class="lg:col-span-7 space-y-6">
          <h2 class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-6 text-center lg:text-left">{{ $t('about.the_system') }}</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <!-- Mobile -->
            <div class="md:col-span-2 bg-white dark:bg-gray-900/40 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-primary-300 dark:hover:border-primary-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-primary-50 dark:bg-primary-950/30 rounded-lg text-primary-600 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-device-phone-mobile" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.mobile_dev') }}</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-flutter" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-300">Flutter</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-dart" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-300">Dart</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-heroicons-bolt" class="w-5 h-5 text-amber-500" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-300">GetX</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-firebase" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-300">Firebase</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-heroicons-cube" class="w-5 h-5 text-yellow-600" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-300">Hive</span>
                </div>
              </div>
            </div>

            <!-- Backend -->
            <div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-server" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.backend') }}</h3>
              </div>
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-nestjs" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">NestJS</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-laravel" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Laravel</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-nodejs-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Node.js</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-spring-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Spring Boot</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-quarkus-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Quarkus</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-fastapi" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">FastAPI</span>
                </div>
              </div>
            </div>

            <!-- Data -->
            <div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-circle-stack" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.data') }}</h3>
              </div>
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-postgresql" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">PostgreSQL</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-mysql-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">MySQL</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-simple-icons-prisma" class="w-5 h-5 text-gray-900 dark:text-white" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Prisma</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-mongodb-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">MongoDB</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-redis" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Redis</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-simple-icons-apachecassandra" class="w-5 h-5 text-blue-500" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Cassandra</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-elasticsearch" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Elasticsearch</span>
                </div>
              </div>
            </div>

            <!-- Cloud & DevOps -->
            <div class="md:col-span-2 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-cloud" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.cloud_devops') }}</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-docker-icon" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Docker</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-terraform-icon" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Terraform</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-logos-azure-icon" class="w-5 h-5" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Azure</span>
                </div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <UIcon name="i-heroicons-server-stack" class="w-5 h-5 text-purple-600" />
                  <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Koyeb</span>
                </div>
              </div>
            </div>

            <!-- Frontend -->
            <div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-violet-300 dark:hover:border-violet-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-violet-50 dark:bg-violet-950/30 rounded-lg text-violet-600 dark:text-violet-400 shadow-sm border border-violet-100 dark:border-violet-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-window" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.frontend') }}</h3>
              </div>
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-vue" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Vue.js</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-angular-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Angular</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-svelte-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Svelte</span>
                </div>
              </div>
            </div>

            <!-- AI & Automation -->
            <div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-pink-300 dark:hover:border-pink-500/50 transition-all shadow-sm group">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-pink-50 dark:bg-pink-950/30 rounded-lg text-pink-600 dark:text-pink-400 shadow-sm border border-pink-100 dark:border-pink-900/50 group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-sparkles" class="w-6 h-6" />
                </div>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ $t('about.ai_automation') }}</h3>
              </div>
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-simple-icons-scikitlearn" class="w-5 h-5 text-orange-500" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">scikit-learn</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-simple-icons-pandas" class="w-5 h-5 text-blue-600" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Pandas</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-google-icon" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Genkit</span>
                </div>
                <div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <UIcon name="i-logos-dialogflow" class="w-5 h-5" />
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-300">DialogFlow</span>
                </div>
              </div>
            </div>

            <!-- Enterprise -->
            <div class="md:col-span-2 bg-gray-950 dark:bg-black p-6 rounded-2xl text-white shadow-2xl border border-gray-800 dark:border-white/10 hover:border-primary-500/50 transition-all group">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-display font-bold text-xl text-white">{{ $t('about.enterprise') }}</h3>
                <UIcon name="i-heroicons-building-office" class="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </div>
              <div class="flex gap-4">
                <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors">
                  <UIcon name="i-simple-icons-odoo" class="w-5 h-5 text-white" />
                  <span class="text-sm font-bold text-white">Odoo</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors">
                  <UIcon name="i-logos-docker-icon" class="w-5 h-5" />
                  <span class="text-sm font-bold text-white">Docker</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { experiences } from '~/data/experience'
const { locale } = useI18n()

defineProps({
  hideTitle: {
    type: Boolean,
    default: false
  }
})
</script>