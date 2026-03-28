<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const milestones = [
  {
    year: '2017',
    title: '公司成立',
    description: '大羚羊區塊鏈金融科技成立，致力於推廣全球化數位資產。',
  },
  {
    year: '2018',
    title: '數位資產平台開發',
    description:
      '因應客戶與市場發展趨勢，開始著手規劃與開發數位資產交易平台技術。',
  },
  {
    year: '2019+',
    title: '專利佈局與技術授權',
    description: '取得多項區塊鏈交易系統相關專利，成為技術開發商和區塊鏈技術專利授權商。',
  },
]

const projectHighlights = [
  '古文物資本化資本一條龍作業，完成文物公權力確真，確權，確值，並登記成公司實收資本成為公司資產',
  '按銀行內規，按公司資產價值的 2～5 倍取得銀行融資',
  '將簽證後的資產及融資在香港與國際資金合資成立資產文物 RWA 管理公司，以去中心化金融 De-Fi 運作',
  '在新加坡成立 AI De-Fi 運作中心',
]
</script>

<template>
  <section id="about" class="section-dark py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div class="reveal-item" :class="{ revealed: isVisible }">
          <span
            class="inline-block text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >About Us</span
          >
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            關於我們
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"
          />
        </div>
      </div>

      <!-- Company Intro -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
        <div
          class="reveal-item"
          :class="{ revealed: isVisible }"
          style="transition-delay: 100ms"
        >
          <h3 class="text-2xl sm:text-3xl font-bold text-white mb-6 leading-snug">
            大羚羊區塊鏈金融科技為<span class="text-gradient">技術開發商</span
            >和<span class="text-gradient">區塊鏈技術專利授權商</span>
          </h3>
          <div class="space-y-4 text-gray-400 leading-relaxed">
            <p>
              大羚羊區塊鏈金融科技成立於 2017
              年，團隊致力於推廣全球化數位資產，為提供顧客全方位的優質服務與品牌承諾而努力。而我們的期許是能讓數位資產的交易更容易、使用更方便、應用更全面。
            </p>
            <p>
              2018
              年中因應客戶與市場發展趨勢，大羚羊團隊開始著手規劃與開發數位資產交易平台技術，希望能滿足如藝術品價值記錄、商業共同賬本的簿記法則需求。
            </p>
          </div>
        </div>

        <!-- Timeline -->
        <div
          class="reveal-item"
          :class="{ revealed: isVisible }"
          style="transition-delay: 250ms"
        >
          <div class="space-y-8">
            <div
              v-for="milestone in milestones"
              :key="milestone.year"
              class="flex gap-6"
            >
              <div class="flex flex-col items-center">
                <div
                  class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-bold shrink-0"
                >
                  {{ milestone.year }}
                </div>
                <div class="flex-1 w-px bg-slate-700/50 mt-3" />
              </div>
              <div class="pb-8">
                <h4 class="text-lg font-bold text-white mb-2">
                  {{ milestone.title }}
                </h4>
                <p class="text-gray-400 text-sm leading-relaxed">
                  {{ milestone.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Project Highlight -->
      <div
        class="reveal-item"
        :class="{ revealed: isVisible }"
        style="transition-delay: 400ms"
      >
        <div
          class="rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/20 p-8 sm:p-10"
        >
          <div class="flex items-start gap-4 mb-6">
            <div
              class="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0"
            >
              <svg
                class="w-6 h-6 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-white">大羚羊項目</h3>
              <p class="text-blue-300/60 text-sm">
                龍翔基金會 RWA 文化資產管理的技術方案商
              </p>
            </div>
          </div>

          <ul class="space-y-4">
            <li
              v-for="(item, index) in projectHighlights"
              :key="index"
              class="flex items-start gap-3"
            >
              <svg
                class="w-5 h-5 text-blue-400 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4"
                />
              </svg>
              <span class="text-gray-300 text-sm leading-relaxed">{{
                item
              }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
