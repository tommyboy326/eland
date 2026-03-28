<template>
  <footer class="bg-slate-950 border-t border-slate-800/50 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <!-- Logo & Company -->
        <div class="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Eland Blockchain Fintech"
            class="h-8 w-auto"
          />
          <span class="text-gray-400 text-sm font-medium">
            Eland Blockchain Fintech Inc.
          </span>
        </div>

        <!-- Nav Links -->
        <nav class="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <a
            href="#services"
            class="hover:text-white transition-colors duration-300"
            >服務項目</a
          >
          <a
            href="#solutions"
            class="hover:text-white transition-colors duration-300"
            >解決方案</a
          >
          <a
            href="#patents"
            class="hover:text-white transition-colors duration-300"
            >專利佈局</a
          >
          <a
            href="#about"
            class="hover:text-white transition-colors duration-300"
            >關於我們</a
          >
          <a
            href="#contact"
            class="hover:text-white transition-colors duration-300"
            >聯絡我們</a
          >
        </nav>

        <!-- Copyright -->
        <p class="text-gray-600 text-sm">
          &copy; {{ new Date().getFullYear() }} Eland Blockchain Fintech Inc.
          All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
