<script setup lang="ts">
const isMenuOpen = ref(false)
const activeSection = ref('hero')
const isScrolled = ref(false)

const navItems = [
  { id: 'hero', label: '首頁' },
  { id: 'services', label: '服務項目' },
  { id: 'solutions', label: '解決方案' },
  { id: 'patents', label: '專利佈局' },
  { id: 'portfolio', label: '應用案例' },
  { id: 'about', label: '關於我們' },
  { id: 'contact', label: '聯絡我們' },
]

function scrollTo(id: string) {
  isMenuOpen.value = false
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  // Track scroll for navbar background
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })

  // Track active section
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    { rootMargin: '-40% 0px -60% 0px' }
  )

  navItems.forEach(({ id }) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="
      isScrolled
        ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-lg shadow-black/10'
        : 'bg-transparent'
    "
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <button
          class="flex items-center gap-3 group"
          @click="scrollTo('hero')"
        >
          <img
            src="/images/logo.png"
            alt="Eland Blockchain Fintech"
            class="h-8 lg:h-10 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <span
            class="hidden sm:block text-white font-semibold text-sm lg:text-base tracking-wide"
          >
            Eland Fintech
          </span>
        </button>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-1">
          <button
            v-for="item in navItems"
            :key="item.id"
            class="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300"
            :class="
              activeSection === item.id
                ? 'text-blue-400 bg-blue-500/10'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            "
            @click="scrollTo(item.id)"
          >
            {{ item.label }}
          </button>
        </div>

        <!-- Mobile Hamburger -->
        <button
          class="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/5 transition-colors"
          @click="isMenuOpen = !isMenuOpen"
          :aria-label="isMenuOpen ? '關閉選單' : '開啟選單'"
        >
          <span
            class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
            :class="isMenuOpen ? 'rotate-45 translate-y-2' : ''"
          />
          <span
            class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
            :class="isMenuOpen ? 'opacity-0' : ''"
          />
          <span
            class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
            :class="isMenuOpen ? '-rotate-45 -translate-y-2' : ''"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMenuOpen"
        class="lg:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/50"
      >
        <div class="px-4 py-3 space-y-1">
          <button
            v-for="item in navItems"
            :key="item.id"
            class="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
            :class="
              activeSection === item.id
                ? 'text-blue-400 bg-blue-500/10'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            "
            @click="scrollTo(item.id)"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>
