<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const cases = [
  {
    title: 'ElanDEX',
    subtitle: '數位資產交易平台',
    description:
      'ElanDEX App 是由 BTCARD 數位資產交易所所推出，可以讓用戶簡單地管理數位資產、隨時隨地掌握數位資產脈動，讓你輕鬆做好數位資產管理。',
    tag: 'DeFi Platform',
  },
  {
    title: '長灣金融方案',
    subtitle: '不動產債券信託基金',
    description:
      '長灣為營運良好、財務穩健企業。其商店街進駐率近 100%，擁有穩定租金收入。不動產資產信託受益證券利息 4.x%，較市場上金融商品利息高。經此受益證券發行，將不動產轉變成平易近人之投資，可達活絡與擴大不動產市場目的。',
    tag: 'Real Estate',
  },
  {
    title: '商務品牌合作',
    subtitle: '策略夥伴生態系',
    description:
      '大羚羊致力於拓展市場規模與影響力，總是不斷地找尋合適的企業夥伴，以提供給廣大用戶最優質的服務。目前的合作夥伴，含括了頂尖的香港私募基金公司、BTCARD 財務顧問公司、以及其他供應鏈金融平台等；並陸續找尋其他優質的合作夥伴，開創更有效益的營業模式。',
    tag: 'Partnership',
  },
]
</script>

<template>
  <section id="portfolio" class="section-darker py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div class="reveal-item" :class="{ revealed: isVisible }">
          <span
            class="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >Portfolio</span
          >
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            應用案例
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"
          />
        </div>
      </div>

      <!-- Case Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div
          v-for="(item, index) in cases"
          :key="item.title"
          class="reveal-item group"
          :class="{ revealed: isVisible }"
          :style="{ transitionDelay: `${(index + 1) * 150}ms` }"
        >
          <div
            class="h-full rounded-2xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/40 overflow-hidden transition-all duration-500 hover:border-cyan-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5"
          >
            <!-- Card Top Gradient Bar -->
            <div
              class="h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
            />

            <div class="p-8">
              <!-- Tag -->
              <span
                class="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-wide mb-6"
              >
                {{ item.tag }}
              </span>

              <h3
                class="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300"
              >
                {{ item.title }}
              </h3>
              <p class="text-blue-300/60 text-sm font-medium mb-4">
                {{ item.subtitle }}
              </p>
              <p class="text-gray-400 text-sm leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
