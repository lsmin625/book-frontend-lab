import react from '@vitejs/plugin-react'
import type { ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'

// 실습용 목업 API: 메뉴 목록 · 메뉴 하나 · 사장님 로그인 - 고치지 않는다
function fakeApi(): Plugin {
  const menus = [
    { id: 1, name: '떡볶이', price: 5000, soldOut: false },
    { id: 2, name: '김밥', price: 4000, soldOut: false },
    { id: 3, name: '어묵', price: 3000, soldOut: false },
    { id: 4, name: '순대', price: 5000, soldOut: true },
    { id: 5, name: '식혜', price: 2000, soldOut: false },
  ]
  return {
    name: 'ontable-lab-api',
    configureServer(server) {
      const send = (res: ServerResponse, status: number, body: unknown) =>
        setTimeout(() => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(body))
        }, 200)
      // 메뉴 목록과 메뉴 하나 - 없는 번호는 404
      server.middlewares.use('/api/stores/101/menus', (req, res, next) => {
        if (req.method !== 'GET') return next()
        const path = new URL(req.url ?? '/', 'http://localhost').pathname
        if (path === '/') return send(res, 200, menus)
        const menu = menus.find((item) => `/${item.id}` === path)
        if (menu) return send(res, 200, menu)
        send(res, 404, { code: 'MENU_NOT_FOUND', message: '없는 메뉴입니다' })
      })
      // 사장님 로그인 - 연습용 계정 owner101 / golmok!23
      server.middlewares.use('/api/auth/login', (req, res) => {
        let text = ''
        req.on('data', (chunk) => (text += chunk))
        req.on('end', () => {
          const { id, password } = JSON.parse(text || '{}')
          if (id === 'owner101' && password === 'golmok!23') {
            return send(res, 200, { token: 'owner101-practice-token', owner: { id, name: '골목분식 사장님' } })
          }
          send(res, 401, { code: 'LOGIN_FAILED', message: '아이디나 비밀번호가 맞지 않습니다' })
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), fakeApi()],
  // React 프로젝트는 5174번 - 포트가 쓰이고 있으면 앞 절의 예제 서버를 끈다
  server: { port: 5174, strictPort: true },
})
