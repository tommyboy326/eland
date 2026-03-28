我需要使用 Nuxt 3 建立一個現代化的一頁式網站 (SPA)。請根據我提供的設計稿結構（金融科技與區塊鏈顧問公司）來進行開發。
最後透過github push 到 Cloudflare page 去
技術與樣式要求：

框架：使用 Nuxt 3 架構。

CSS 框架：使用 Tailwind CSS 進行切版，確保 RWD (手機/平板/桌面) 完美適配。
網站內容請使用：dev_data/eland-website.md
logo:請使用dev_data/loge.png
現代化動畫：請幫我在區塊捲動時加入平滑的進場動畫 (Scroll-triggered animations)。可以使用 @vueuse/core 的 useIntersectionObserver 搭配 Tailwind 的過渡效果，或是整合 GSAP 實作 fade-in-up、卡片 hover 浮動等現代化樣式。

組件化開發：請將一頁式網站拆分為清楚的 Components，包含 <Hero />, <About />, <Services />, <Portfolio />, <Team />, <Contact />，並在 app.vue 中組合。

平滑滾動：請實作導覽列點擊後，平滑滾動 (Smooth Scrolling) 到對應區塊的功能。

表單驗證：在 <Contact /> 聯絡我們區塊中，使用簡單的 Vue state 幫我做基礎的表單驗證（必填欄位檢查）。

Cloudflare 部署準備：請幫我在 nuxt.config.ts 中設定 Nitro preset 為 cloudflare-pages。

請一步一步帶我建立這些元件，並提供完整的程式碼。