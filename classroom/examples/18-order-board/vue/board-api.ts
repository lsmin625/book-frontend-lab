import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'

// 예제용 목업 API: 주문 목록 · 주문 상태 바꾸기 - 고치지 않는다
// 상태 변경은 2초 뒤에 응답한다. 2404번은 다른 화면에서 이미 취소한 주문이라 거절한다
type Status = 'received' | 'cooking' | 'served' | 'canceled'
const next: Partial<Record<Status, Status>> = { received: 'cooking', cooking: 'served' }

export function boardApi(): Plugin {
  const tteokbokki = { menuId: 1, name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000 }
  const gimbap = { menuId: 2, name: { ko: '김밥', en: 'Gimbap' }, price: 4000 }
  const eomuk = { menuId: 3, name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000 }
  const orders: { id: number; table: number; status: Status; items: unknown[]; total: number }[] = [
    { id: 2400, table: 1, status: 'served', items: [{ ...gimbap, qty: 2 }], total: 8000 },
    { id: 2402, table: 5, status: 'cooking', items: [{ ...eomuk, qty: 2 }], total: 6000 },
    { id: 2403, table: 2, status: 'received', items: [{ ...tteokbokki, qty: 1 }], total: 5000 },
    { id: 2404, table: 7, status: 'received', items: [{ ...gimbap, qty: 2 }], total: 8000 },
  ]
  const send = (res: ServerResponse, status: number, body: unknown, delay: number) =>
    setTimeout(() => {
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(body))
    }, delay)
  const readBody = async (req: IncomingMessage) => {
    let text = ''
    for await (const chunk of req) text += chunk
    return JSON.parse(text || '{}') as { status?: Status }
  }

  return {
    name: 'ontable-board-api',
    configureServer(server) {
      server.middlewares.use('/api/admin/stores/101/orders', async (req, res, pass) => {
        const path = new URL(req.url ?? '/', 'http://localhost').pathname
        // 주문 목록: 취소된 주문은 빼고 보낸다
        if (req.method === 'GET' && path === '/') {
          return send(res, 200, orders.filter((order) => order.status !== 'canceled'), 200)
        }
        if (req.method !== 'PATCH') return pass()
        const order = orders.find((item) => `/${item.id}` === path)
        if (!order) return send(res, 404, { code: 'ORDER_NOT_FOUND', message: '없는 주문입니다' }, 200)
        const { status } = await readBody(req)
        // 이 화면이 목록을 받은 뒤에 다른 화면에서 2404번을 취소한 것으로 친다
        if (order.id === 2404) order.status = 'canceled'
        if (order.status === 'canceled') {
          return send(res, 409, { code: 'ALREADY_CANCELED', message: '다른 화면에서 이미 취소한 주문입니다' }, 2000)
        }
        if (!status || next[order.status] !== status) {
          return send(res, 409, { code: 'INVALID_STATUS', message: '순서에 맞지 않는 변경입니다' }, 2000)
        }
        order.status = status
        send(res, 200, order, 2000)
      })
    },
  }
}
