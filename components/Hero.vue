<script setup lang="ts">
const { target, isVisible } = useScrollReveal()
</script>

<template>
  <section
    id="hero"
    ref="target"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Background Effects -->
    <div class="absolute inset-0 hero-grid" />
    <div
      class="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px] animate-pulse-glow"
    />
    <div
      class="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[100px] animate-pulse-glow animation-delay-200"
    />
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"
    />

    <!-- Floating Decorative Elements -->
    <div
      class="absolute top-20 right-[15%] w-2 h-2 rounded-full bg-blue-400/40 animate-float"
    />
    <div
      class="absolute top-[40%] left-[10%] w-1.5 h-1.5 rounded-full bg-cyan-400/30 animate-float-slow"
    />
    <div
      class="absolute bottom-[30%] right-[20%] w-2.5 h-2.5 rounded-full bg-blue-300/20 animate-float animation-delay-300"
    />

    <!-- Content -->
    <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8"
        :class="isVisible ? 'animate-fade-in-down' : 'opacity-0'"
      >
        <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
        <span class="text-blue-300 text-sm font-medium tracking-wide"
          >Blockchain & Fintech Solutions</span
        >
      </div>

      <h1
        class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6"
        :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
      >
        <span class="text-white block">New Financial Facilities</span>
        <span class="text-gradient block mt-2">on Blockchain</span>
      </h1>

      <p
        class="text-xl sm:text-2xl md:text-3xl text-gray-300 font-light mb-6"
        :class="
          isVisible ? 'animate-fade-in-up animation-delay-100' : 'opacity-0'
        "
      >
        鏈上金融的領航者
      </p>

      <p
        class="max-w-2xl mx-auto text-gray-400 text-base sm:text-lg leading-relaxed mb-10"
        :class="
          isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'
        "
      >
        當區塊鏈已不是技術而是平台時，需要的就是有經驗的團隊為您領航。大羚羊區塊鏈團隊不僅擁有跨鏈、底層鏈建置經驗，更有教授級金融專家一同為您服務，實現區塊鏈金融！
      </p>

      <div
        class="flex flex-col sm:flex-row gap-4 justify-center"
        :class="
          isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'
        "
      >
        <a
          href="#services"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-base hover:from-blue-500 hover:to-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
        >
          探索服務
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
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
        <a
          href="#contact"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
        >
          聯絡我們
        </a>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2"
      :class="
        isVisible ? 'animate-fade-in animation-delay-500' : 'opacity-0'
      "
    >
      <div
        class="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2"
      >
        <div
          class="w-1 h-3 rounded-full bg-gray-400 animate-bounce"
        />
      </div>
    </div>
  </section>
</template>
