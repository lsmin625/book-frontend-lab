import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// 개발 서버에서만 도는 목업 주문 API (docs/api.md의 주문 보내기) - 빌드 결과물에는 들어가지 않는다
//   본문의 메뉴 번호와 수량으로 서버가 합계를 계산해 201
//   어묵(menuId 3)은 메뉴판을 연 뒤에 품절됨 - 담겨 있으면 409 SOLD_OUT
//   본문의 모양이 맞지 않으면 400
const prices = new Map([
  [1, { name: '떡볶이', price: 5000 }],
  [2, { name: '김밥', price: 4000 }],
  [3, { name: '어묵', price: 3000 }],
])
const soldOut = new Set([3])

function readJson(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve) => {
    let raw = ''
    req.on('data', (chunk) => (raw += chunk))
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw))
      } catch {
        resolve(undefined)
      }
    })
  })
}

function fakeOrderApi(): Plugin {
  let nextId = 2501
  const send = (res: ServerResponse, status: number, body: unknown) =>
    setTimeout(() => {
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(body))
    }, 800)
  return {
    name: 'ontable-fake-order-api',
    configureServer(server) {
      server.middlewares.use('/api/stores/101/orders', async (req, res, next) => {
        if (req.method !== 'POST' || (req.url ?? '/') !== '/') return next()
        const body = (await readJson(req)) as { table?: unknown; items?: { menuId?: unknown; qty?: unknown }[] } | undefined
        const items = Array.isArray(body?.items) ? body.items : []
        const valid =
          Number.isInteger(body?.table) &&
          items.length > 0 &&
          items.every((item) => prices.has(item.menuId as number) && Number.isInteger(item.qty) && (item.qty as number) > 0)
        if (!valid) return send(res, 400, { code: 'INVALID_ORDER', message: '주문 내용이 올바르지 않습니다' })
        const gone = items.filter((item) => soldOut.has(item.menuId as number))
        if (gone.length > 0) {
          const names = gone.map((item) => prices.get(item.menuId as number)!.name).join(', ')
          return send(res, 409, { code: 'SOLD_OUT', message: `품절된 메뉴입니다: ${names}` })
        }
        const lines = items.map((item) => ({
          menuId: item.menuId as number,
          name: prices.get(item.menuId as number)!.name,
          qty: item.qty as number,
        }))
        const total = lines.reduce((sum, line) => sum + prices.get(line.menuId)!.price * line.qty, 0)
        send(res, 201, { id: nextId++, table: body!.table, items: lines, total, status: 'received', createdAt: new Date().toISOString() })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), fakeOrderApi()],
  // 포트를 고정 - 이미 쓰이고 있으면 다른 번호로 넘어가지 않고 오류로 알림
  server: { port: 5207, strictPort: true },
  test: { include: ['src/**/*.test.ts'] },
})
