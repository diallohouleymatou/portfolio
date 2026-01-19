<template>
  <section class="py-24 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-white/5">
    <UContainer class="max-w-5xl">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        <!-- Info (Mobile: Below Form / Hidden or Collapsible? Let's keep above for context but compact) -->
        <div class="space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <div class="space-y-6">
            <h2 class="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight">
              {{ $t('contact.title') }}
            </h2>
            <p class="text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              {{ $t('contact.description') }}
            </p>
          </div>

          <div class="space-y-4 w-full md:w-auto">
            <a href="mailto:dhouleymatou150@gmail.com" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors group">
              <div class="w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-primary-600">
                <UIcon name="i-heroicons-envelope" class="w-6 h-6" />
              </div>
              <span class="text-base font-semibold text-gray-900 dark:text-white">dhouleymatou150@gmail.com</span>
            </a>

            <a href="https://wa.me/221782775579" target="_blank" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors group">
              <div class="w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-green-600">
                <UIcon name="i-simple-icons-whatsapp" class="w-6 h-6" />
              </div>
              <span class="text-base font-semibold text-gray-900 dark:text-white">+221 78 277 55 79</span>
            </a>
          </div>
        </div>

        <!-- Form -->
        <div class="bg-gray-50 dark:bg-black p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-2xl dark:shadow-none order-1 lg:order-2 w-full">
          <form class="space-y-6" @submit.prevent="onSubmit">
            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1">{{ $t('contact.form.name') }}</label>
              <input 
                v-model="form.name"
                type="text" 
                class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                :placeholder="$t('contact.form.placeholder_name')"
              />
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1">{{ $t('contact.form.email') }}</label>
              <input 
                v-model="form.email"
                type="email" 
                class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="email@example.com"
              />
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1">{{ $t('contact.form.message') }}</label>
              <textarea 
                v-model="form.message"
                rows="4"
                class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                :placeholder="$t('contact.form.placeholder_message')"
              ></textarea>
            </div>

            <button 
              type="submit"
              class="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-5 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-[1.02] shadow-xl shadow-gray-900/20 dark:shadow-white/5"
            >
              {{ loading ? '...' : $t('contact.form.send') }}
            </button>
          </form>
        </div>

      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
defineProps({
  hideTitle: {
    type: Boolean,
    default: false
  }
})

const loading = ref(false)
const toast = useToast()
const form = reactive({ name: '', email: '', message: '' })

const onSubmit = async () => {
  if (!form.name || !form.email || !form.message) return
  loading.value = true
  await new Promise(r => setTimeout(r, 1000))
  toast.add({ title: 'Success', description: 'Message sent successfully' })
  loading.value = false
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>
