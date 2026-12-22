// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Nuxt DevTools는 끔 - Network 탭에 실습의 요청만 보이게
  devtools: { enabled: false },
  css: ['~/assets/menu.css'],
  devServer: { port: 3000 },
})
