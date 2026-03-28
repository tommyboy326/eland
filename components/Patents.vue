<script setup lang="ts">
const { target, isVisible } = useScrollReveal()

const patents = [
  {
    title: '具備合意精神的區塊鏈交易系統專利',
    subtitle:
      'Patented Blockchain-Based Transaction System features spirit of mutual agreement',
    description:
      '區塊鏈創造出由演算法衍伸而來的可靠性，但是相對於電腦代碼，人們更願意相信現實的法律系統，我們看到了這一點，因而提供一個協議溝通系統，讓記錄在區塊鏈上的交易或合約經由當事多方的簽名而完成。這個協議溝通系統讓不信任的各方能夠達成協議並讓區塊鏈來執行並記錄，使得現行的法律可以介入仲裁。透過這個協議溝通系統，消除了人們對法人機構與區塊鏈技術之間的信任差距。如此，我們既可以享受到區塊鏈的信任成本降低，又可以掌控實務面的發展，滿足了在區塊鏈系統外能進行現實管理的需求。',
  },
  {
    title: '相容於借貸法則的區塊鏈交易系統專利',
    subtitle:
      'Patented Blockchain-Based Transaction System compatible with rules of debit and credit',
    description:
      '區塊鏈的流水帳本紀錄方式與現實會計法則所使用的複式簿記是不一致的。利用一個獨立第三方將任一個交易行為轉譯成複式簿記的形式並記錄到區塊鏈上，這正是我們解決上述隔閡的獨特方法。我們提供一個協議溝通系統，各方透過這個協議溝通系統批准同一個交易行為後，由這個系統基於借貸法則建立數個相關聯的交易項目並即時地記錄在區塊鏈上。在我們的方法中，區塊鏈上具有複式簿記的痕跡，並可以經由協議溝通系統還原出來，再加上由於區塊鏈公開、即時記錄以及不可竄改的特性，讓未來的現實金融得以對接區塊鏈做為應用手段，審計流程可以大幅的簡化。',
  },
  {
    title: '具私鑰遺失補救程序的區塊鏈交易系統專利',
    subtitle:
      'Patented Blockchain-Based Transaction System capable of remedying private key loss',
    description:
      '在區塊鏈中如果私鑰遺失了，等於失去主張其中資產的能力，而沒有任何的方法可以解決資產回復的問題。我們提供一種特殊的解決方案，用戶能夠以個人的身分獲得預備的新私鑰和新帳戶地址，並使舊帳戶的資產歸零並凍結，同時讓新帳戶擁有與歸零數值相等的資產。某種程度上，我們讓用戶以自己的身分重新取得在區塊鏈上主張權利的能力，而且這個救濟程序是和現行社會的作法是相當類似的。',
  },
]

const patentImages = [
  { src: '/images/patent-japan-blockchain.jpg', alt: '日本區塊鏈信用卡支付專利證書' },
  { src: '/images/patent-geothermal.jpg', alt: '嵌入式地熱發電專利證書' },
  { src: '/images/patent-low-temp-power.jpg', alt: '低溫氣體發電專利證書' },
  { src: '/images/patent-us-embedded.jpg', alt: '美國嵌入式專利證書' },
]
</script>

<template>
  <section id="patents" class="section-dark py-24 sm:py-32">
    <div ref="target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16 sm:mb-20">
        <div class="reveal-item" :class="{ revealed: isVisible }">
          <span
            class="inline-block text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4"
            >Patents</span
          >
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            專利佈局
          </h2>
          <div
            class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"
          />
        </div>
      </div>

      <!-- Patent Cards -->
      <div class="space-y-8 mb-20">
        <div
          v-for="(patent, index) in patents"
          :key="patent.title"
          class="reveal-item"
          :class="{ revealed: isVisible }"
          :style="{ transitionDelay: `${(index + 1) * 150}ms` }"
        >
          <div
            class="relative rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/40 p-8 sm:p-10 transition-all duration-500 hover:border-blue-500/30"
          >
            <!-- Patent Number -->
            <div
              class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
            >
              <svg
                class="w-4 h-4 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span class="text-blue-300 text-xs font-semibold"
                >Patent {{ String(index + 1).padStart(2, '0') }}</span
              >
            </div>

            <h3 class="text-xl sm:text-2xl font-bold text-white mb-2">
              {{ patent.title }}
            </h3>
            <p
              class="text-blue-300/70 text-sm italic mb-6"
            >
              {{ patent.subtitle }}
            </p>
            <p class="text-gray-400 leading-relaxed text-sm sm:text-base">
              {{ patent.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- Patent Certificate Images -->
      <div
        class="reveal-item"
        :class="{ revealed: isVisible }"
        style="transition-delay: 600ms"
      >
        <h3 class="text-xl font-bold text-white text-center mb-8">
          專利證書
        </h3>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="img in patentImages"
            :key="img.src"
            class="group relative aspect-[3/4] rounded-xl overflow-hidden border border-slate-700/50 transition-all duration-500 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
            >
              <span class="text-white text-xs font-medium">{{
                img.alt
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
