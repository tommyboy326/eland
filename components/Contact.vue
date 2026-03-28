<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const isSubmitted = ref(false)

function validate(): boolean {
  let valid = true
  errors.name = ''
  errors.email = ''
  errors.message = ''

  if (!form.name.trim()) {
    errors.name = '請填寫您的姓名'
    valid = false
  }

  if (!form.email.trim()) {
    errors.email = '請填寫您的電子信箱'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = '請填寫有效的電子信箱格式'
    valid = false
  }

  if (!form.message.trim()) {
    errors.message = '請填寫訊息內容'
    valid = false
  }

  return valid
}

function handleSubmit() {
  if (validate()) {
    isSubmitted.value = true
    // Reset form
    form.name = ''
    form.email = ''
    form.phone = ''
    form.company = ''
    form.message = ''
  }
}

const contactInfo = [
  {
    icon: 'location',
    label: '地址',
    value: '台灣台北市忠孝西路一段66號28樓',
  },
  {
    icon: 'phone',
    label: '電話',
    value: '+886-2-7720-0032',
    href: 'tel:+886-2-7720-0032',
  },
  {
    icon: 'email',
    label: '電子信箱',
    value: 'john@elandfintech.com',
    href: 'mailto:john@elandfintech.com',
  },
]
</script>

<template>
  <section id="contact" class="section-darker py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div class="reveal-item" :class="{ revealed: isVisible }">
          <span
            class="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >Contact</span
          >
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            聯絡我們
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"
          />
          <p class="mt-6 text-gray-400 max-w-2xl mx-auto">
            若有任何商業合作提案想法，歡迎寄信或留下您的相關資訊，我們會儘早與您聯絡。
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <!-- Contact Info -->
        <div
          class="lg:col-span-2 reveal-item"
          :class="{ revealed: isVisible }"
          style="transition-delay: 100ms"
        >
          <div class="space-y-8">
            <div
              v-for="info in contactInfo"
              :key="info.label"
              class="flex items-start gap-4"
            >
              <div
                class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0"
              >
                <!-- Location Icon -->
                <svg
                  v-if="info.icon === 'location'"
                  class="w-5 h-5 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <!-- Phone Icon -->
                <svg
                  v-else-if="info.icon === 'phone'"
                  class="w-5 h-5 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <!-- Email Icon -->
                <svg
                  v-else
                  class="w-5 h-5 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p class="text-gray-500 text-sm mb-1">{{ info.label }}</p>
                <component
                  :is="info.href ? 'a' : 'p'"
                  :href="info.href"
                  class="text-white font-medium text-sm sm:text-base"
                  :class="
                    info.href
                      ? 'hover:text-cyan-400 transition-colors duration-300'
                      : ''
                  "
                >
                  {{ info.value }}
                </component>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div
          class="lg:col-span-3 reveal-item"
          :class="{ revealed: isVisible }"
          style="transition-delay: 250ms"
        >
          <!-- Success Message -->
          <Transition
            enter-active-class="transition-all duration-500 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
          >
            <div
              v-if="isSubmitted"
              class="rounded-2xl bg-green-500/10 border border-green-500/30 p-8 text-center"
            >
              <div
                class="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4"
              >
                <svg
                  class="w-8 h-8 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-white mb-2">
                感謝您的來信！
              </h3>
              <p class="text-gray-400">
                我們已收到您的訊息，將盡快與您聯絡。
              </p>
              <button
                class="mt-6 px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 transition-colors"
                @click="isSubmitted = false"
              >
                再次填寫
              </button>
            </div>
          </Transition>

          <form
            v-if="!isSubmitted"
            class="space-y-6"
            @submit.prevent="handleSubmit"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <!-- Name -->
              <div>
                <label
                  for="name"
                  class="block text-sm font-medium text-gray-300 mb-2"
                >
                  姓名 <span class="text-red-400">*</span>
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="您的姓名"
                  class="w-full px-4 py-3 rounded-xl bg-slate-800/50 border transition-all duration-300 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  :class="
                    errors.name
                      ? 'border-red-500/50'
                      : 'border-slate-700/50 focus:border-blue-500/50'
                  "
                />
                <p v-if="errors.name" class="mt-1.5 text-red-400 text-xs">
                  {{ errors.name }}
                </p>
              </div>

              <!-- Email -->
              <div>
                <label
                  for="email"
                  class="block text-sm font-medium text-gray-300 mb-2"
                >
                  電子信箱 <span class="text-red-400">*</span>
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="your@email.com"
                  class="w-full px-4 py-3 rounded-xl bg-slate-800/50 border transition-all duration-300 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  :class="
                    errors.email
                      ? 'border-red-500/50'
                      : 'border-slate-700/50 focus:border-blue-500/50'
                  "
                />
                <p v-if="errors.email" class="mt-1.5 text-red-400 text-xs">
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <!-- Phone -->
              <div>
                <label
                  for="phone"
                  class="block text-sm font-medium text-gray-300 mb-2"
                  >電話</label
                >
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  placeholder="您的聯絡電話"
                  class="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/40"
                />
              </div>

              <!-- Company -->
              <div>
                <label
                  for="company"
                  class="block text-sm font-medium text-gray-300 mb-2"
                  >公司名稱</label
                >
                <input
                  id="company"
                  v-model="form.company"
                  type="text"
                  placeholder="您的公司名稱"
                  class="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/40"
                />
              </div>
            </div>

            <!-- Message -->
            <div>
              <label
                for="message"
                class="block text-sm font-medium text-gray-300 mb-2"
              >
                訊息內容 <span class="text-red-400">*</span>
              </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                placeholder="請描述您的需求或合作想法..."
                class="w-full px-4 py-3 rounded-xl bg-slate-800/50 border transition-all duration-300 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"
                :class="
                  errors.message
                    ? 'border-red-500/50'
                    : 'border-slate-700/50 focus:border-blue-500/50'
                "
              />
              <p v-if="errors.message" class="mt-1.5 text-red-400 text-xs">
                {{ errors.message }}
              </p>
            </div>

            <button
              type="submit"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-base hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              送出訊息
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
