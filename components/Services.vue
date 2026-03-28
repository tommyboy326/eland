<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const services = [
  {
    title: '資產憑証通證化',
    description:
      '管理平台，活化您的資產、不動產、債券，讓您的資產操作用更靈活、更有效益！',
    icon: 'token',
  },
  {
    title: '技術諮詢',
    description:
      '專為區塊鏈所提供商業應用、安全性諮詢與軟體設計服務，解決您對區塊鏈的各種疑問，協助在市場分析、科技應用與法律相關等面向深入剖析區塊鏈應用。',
    icon: 'consult',
  },
  {
    title: '區塊鏈解決方案',
    description:
      '將您提出的想法或是計畫轉換為區塊鏈的應用，整合現有的業務與流程，建立可靠性高的系統運用，協助提升合作效率，免除多餘仲介、建立顛覆性的新商業模式。',
    icon: 'blockchain',
  },
  {
    title: '系統整合',
    description:
      '提供與現有的系統結合區塊鏈，當區塊鏈完全自動化時，能夠在執行過程中強制達成一致性、協助解決爭議、加強責任歸屬能力，以及全程的透明度。',
    icon: 'integrate',
  },
  {
    title: '聯盟節點建置',
    description:
      '協助設定、部署和管理可擴展的區塊鏈，讓節點服務成為輕鬆可管理、可延伸的服務，無須倚賴昂貴的研究成本。您可以加入我們現成的聯盟節點，快速成立可信任又有效率的區塊鏈服務。',
    icon: 'node',
  },
  {
    title: '商務流程智能合約',
    description:
      '規劃現有系統流程並提供如何使用區塊鏈的智慧合約達到合法、公平且具備信任的各種流程，讓區塊鏈協助達成快速又透明地解決爭議。',
    icon: 'contract',
  },
]
</script>

<template>
  <section id="services" class="section-dark py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div
          class="reveal-item"
          :class="{ revealed: isVisible }"
        >
          <span
            class="inline-block text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >Our Services</span
          >
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            服務項目
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"
          />
        </div>
      </div>

      <!-- Service Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="reveal-item card-glow p-8"
          :class="{ revealed: isVisible }"
          :style="{ transitionDelay: `${(index + 1) * 100}ms` }"
        >
          <!-- Icon -->
          <div
            class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mb-6"
          >
            <!-- Token Icon -->
            <svg
              v-if="service.icon === 'token'"
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <!-- Consult Icon -->
            <svg
              v-else-if="service.icon === 'consult'"
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <!-- Blockchain Icon -->
            <svg
              v-else-if="service.icon === 'blockchain'"
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </svg>
            <!-- Integrate Icon -->
            <svg
              v-else-if="service.icon === 'integrate'"
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
              />
            </svg>
            <!-- Node Icon -->
            <svg
              v-else-if="service.icon === 'node'"
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
              />
            </svg>
            <!-- Contract Icon -->
            <svg
              v-else
              class="w-7 h-7 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          <h3 class="text-xl font-bold text-white mb-3">
            {{ service.title }}
          </h3>
          <p class="text-gray-400 leading-relaxed text-sm">
            {{ service.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
