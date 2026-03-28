export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  ssr: false,

  modules: ['@nuxtjs/tailwindcss'],

  nitro: {
    preset: 'cloudflare-pages',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-TW' },
      title: '大羚羊區塊鏈金融科技 | Eland Blockchain Fintech',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '大羚羊區塊鏈金融科技 - 鏈上金融的領航者。提供資產通證化、技術諮詢、區塊鏈解決方案、系統整合等專業服務。',
        },
        { name: 'theme-color', content: '#0a0e1a' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+TC:wght@300;400;500;700&display=swap',
        },
      ],
    },
  },
})
