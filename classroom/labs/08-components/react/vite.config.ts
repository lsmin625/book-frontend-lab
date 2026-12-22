import react from '@vitejs/plugin-react'
import type { ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'

// 실습용 목업 API: 메뉴 목록 · 품절 수정 · 메뉴 삭제 - 고치지 않는다
// 값은 서버의 메모리에 있어 개발 서버를 다시 켜면 처음으로 돌아간다
function fakeApi(): Plugin {
  const menus = [
    { id: 1, category: 'snack', name: '떡볶이', price: 5000, soldOut: false },
    { id: 2, category: 'snack', name: '김밥', price: 4000, soldOut: false },
    { id: 3, category: 'snack', name: '어묵', price: 3000, soldOut: false },
    { id: 4, category: 'snack', name: '순대', price: 5000, soldOut: true },
    { id: 5, category: 'drinks', name: '식혜', price: 2000, soldOut: false },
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
      server.middlewares.use('/api/stores/101/menus', (req, res) => {
        const path = new URL(req.url ?? '/', 'http://localhost').pathname
        // 메뉴 목록
        if (req.method === 'GET' && path === '/') return send(res, 200, menus)
        const index = menus.findIndex((item) => `/${item.id}` === path)
        if (index < 0) return send(res, 404, { code: 'MENU_NOT_FOUND', message: '없는 메뉴입니다' })
        // 메뉴 삭제
        if (req.method === 'DELETE') {
          menus.splice(index, 1)
          return send(res, 200, { ok: true })
        }
        // 품절 수정 - 본문 { soldOut }
        if (req.method === 'PATCH') {
          let text = ''
          req.on('data', (chunk) => (text += chunk))
          req.on('end', () => {
            const { soldOut } = JSON.parse(text || '{}')
            menus[index].soldOut = Boolean(soldOut)
            send(res, 200, menus[index])
          })
          return
        }
        send(res, 405, { code: 'METHOD_NOT_ALLOWED', message: '지원하지 않는 요청입니다' })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), fakeApi()],
  // React 프로젝트는 5209번 - 포트가 쓰이고 있으면 그 서버를 끈다
  server: { port: 5209, strictPort: true },
})
