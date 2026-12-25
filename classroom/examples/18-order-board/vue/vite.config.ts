import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { boardApi } from './board-api.ts'

export default defineConfig({
  plugins: [vue(), boardApi()],
  server: { port: 5173, strictPort: true },
})
