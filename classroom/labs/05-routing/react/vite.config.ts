import react from '@vitejs/plugin-react'
import { randomBytes } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'

// 실습용 목업 API: 메뉴 목록 · 메뉴 하나 · 사장님의 로그인(세션 쿠키) - 고치지 않는다
function fakeApi(): Plugin {
  const menus = [
    { id: 1, name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000, soldOut: false },
    { id: 2, name: { ko: '김밥', en: 'Gimbap' }, price: 4000, soldOut: false },
    { id: 3, name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000, soldOut: false },
    { id: 4, name: { ko: '순대', en: 'Sundae (Korean Sausage)' }, price: 5000, soldOut: true },
    { id: 5, name: { ko: '식혜', en: 'Sikhye (Sweet Rice Drink)' }, price: 2000, soldOut: false },
  ]
  // 세션: 세션 번호 → 로그인한 사장님. 번호만 HttpOnly 쿠키로 보내고, 서버를 끄면 모두 사라짐
  const sessions = new Map<string, { id: string; name: string }>()
  const sidOf = (req: IncomingMessage) => /(?:^|; )sid=([^;]*)/.exec(req.headers.cookie ?? '')?.[1] ?? ''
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
            const sid = randomBytes(16).toString('hex')
            const owner = { id, name: '골목분식 사장님' }
            sessions.set(sid, owner)
            res.setHeader('Set-Cookie', `sid=${sid}; Path=/; HttpOnly; SameSite=Lax`)
            return send(res, 200, { owner })
          }
          send(res, 401, { code: 'LOGIN_FAILED', message: '아이디나 비밀번호가 맞지 않습니다' })
        })
      })
      // 로그인한 사장님 - 로그인하지 않았으면 owner가 null
      server.middlewares.use('/api/auth/me', (req, res) => {
        send(res, 200, { owner: sessions.get(sidOf(req)) ?? null })
      })
      // 로그아웃 - 서버의 세션과 브라우저의 쿠키를 지움
      server.middlewares.use('/api/auth/logout', (req, res) => {
        sessions.delete(sidOf(req))
        res.setHeader('Set-Cookie', 'sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0')
        send(res, 200, { owner: null })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), fakeApi()],
  // React 프로젝트는 5174번 - 포트가 쓰이고 있으면 앞 절의 예제 서버를 끈다
  server: { port: 5174, strictPort: true },
})
