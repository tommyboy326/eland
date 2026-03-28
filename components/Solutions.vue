<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const solutions = [
  {
    title: '多方合意驗證交易機制',
    description:
      '現實世界的交易行為是複數合意的合約行為，我們提供區塊鏈上的多方合意交易驗証解決方案，以滿足現實世界的商務交易。',
  },
  {
    title: '區塊鏈複式簿記總帳',
    description:
      '在傳統會計中，複式記帳借貸平衡的機制能有效防止錯誤的產生，是現實商務所使用的記帳準則，利用在區塊鏈使用複式會計可有利與傳統金融交易對接並提高可信度。',
  },
  {
    title: '具有實體法律效力的合約',
    description:
      '藉由多方合意交易與結合數位電子簽章的法律流程，打造全新合法又有效率流程。',
  },
  {
    title: '區塊鏈交易驗証審查',
    description:
      '提供專利交易驗証架構，可依商業情境定義交易邏輯，不符合規定的交易可被排除，達成鏈上交易有效管理。',
  },
  {
    title: '私鑰丟失後能取回財產的預防機制',
    description:
      '現有區塊鏈對於私鑰遺失尚無有效的解決方案，本服務提供能完整轉換現有財產到新錢包的機制解決相關問題。',
  },
  {
    title: '提供聯盟節點測試環境',
    description:
      '提供現成的區塊鏈環境與相關 SDK，體驗在聯盟上進行各種商務流程與智能合約開發應用。',
  },
  {
    title: '數位資產發行平台技術開發',
    description:
      '提供可信任及具有法律效率的流程，協助將任何實體相關金融商品轉換為數位資產進行各種作業。',
  },
  {
    title: '跨鏈交易解決方案',
    description:
      '整合不同區塊鏈網路之間的資產交換與數據傳遞，實現跨鏈互操作性，擴展區塊鏈應用的可能性。',
  },
]
</script>

<template>
  <section id="solutions" class="section-darker py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div class="reveal-item" :class="{ revealed: isVisible }">
          <span
            class="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >Solutions</span
          >
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            解決方案
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"
          />
        </div>
      </div>

      <!-- Solutions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        <div
          v-for="(solution, index) in solutions"
          :key="solution.title"
          class="reveal-item group relative rounded-2xl bg-slate-900/50 border border-slate-800/50 p-6 sm:p-8 transition-all duration-500 hover:border-cyan-500/30 hover:bg-slate-900/80"
          :class="{ revealed: isVisible }"
          :style="{ transitionDelay: `${(index + 1) * 80}ms` }"
        >
          <!-- Number Badge -->
          <div
            class="absolute top-6 right-6 w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-sm font-bold transition-all duration-300 group-hover:bg-cyan-500/20"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </div>

          <!-- Left Accent -->
          <div
            class="absolute left-0 top-8 bottom-8 w-0.5 bg-gradient-to-b from-cyan-400/50 to-transparent rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <h3
            class="text-lg font-bold text-white mb-3 pr-14 group-hover:text-cyan-300 transition-colors duration-300"
          >
            {{ solution.title }}
          </h3>
          <p class="text-gray-400 text-sm leading-relaxed">
            {{ solution.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
