import './style.css'

import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.ts'
import { useAuthStore } from './stores/auth.ts'

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })

const app = createApp(App).use(createPinia())

// 라우터가 첫 화면을 정하기 전에 로그인한 사람을 안다
await useAuthStore().restore()
app.use(router).use(VueQueryPlugin, { queryClient }).mount('#app')
