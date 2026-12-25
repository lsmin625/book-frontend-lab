import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { boardApi } from './board-api.ts'

export default defineConfig({
  plugins: [react(), boardApi()],
  server: { port: 5174, strictPort: true },
})
