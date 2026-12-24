// 실습 서버 - OnTables API를 대신함. 화면의 서버(npm run dev)를 켜면 4000번 포트에 함께 켜짐
// 받은 요청을 터미널에 [API] 줄로 찍고 누가 보냈는지(← 서버 · ← 브라우저)를 붙임
// 이 파일은 고치지 않는다
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'

const PORT = 4000

type Menu = { id: number; name: string; price: number; soldOut: boolean }
const stores: Record<string, { name: string; description: string; menus: Menu[] }> = {
  101: {
    name: '골목분식',
    description: '골목 어귀의 분식집 - 테이블에서 바로 주문',
    menus: [
      { id: 1, name: '떡볶이', price: 5000, soldOut: false },
      { id: 2, name: '김밥', price: 4000, soldOut: false },
      { id: 3, name: '어묵', price: 3000, soldOut: false },
      { id: 4, name: '순대', price: 5000, soldOut: true },
    ],
  },
  102: {
    name: '할매국밥',
    description: '삼십 년 끓인 국물 - 테이블에서 바로 주문',
    menus: [
      { id: 1, name: '돼지국밥', price: 9000, soldOut: false },
      { id: 2, name: '순대국밥', price: 9000, soldOut: false },
      { id: 3, name: '내장국밥', price: 10000, soldOut: false },
    ],
  },
}

let count = 0
const send = (res: ServerResponse, status: number, body: unknown) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(body))
}

function handle(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`)
  // 브라우저가 보낸 요청에는 User-Agent에 Mozilla가 들어 있음 - 화면을 그리는 서버(Node.js)가 보낸 요청에는 없음
  const from = /Mozilla/.test(req.headers['user-agent'] ?? '') ? '브라우저' : '서버'
  console.log(`[API] ${String(++count).padStart(3)}  ${req.method} ${url.pathname}  ← ${from}`)

  const list = url.pathname.match(/^\/api\/stores\/(\d+)\/menus$/)
  if (list && req.method === 'GET') {
    const store = stores[list[1]!]
    if (!store) return send(res, 404, { code: 'STORE_NOT_FOUND', message: '가게를 찾을 수 없습니다' })
    return send(res, 200, store.menus)
  }

  const info = url.pathname.match(/^\/api\/stores\/(\d+)$/)
  if (info && req.method === 'GET') {
    const store = stores[info[1]!]
    if (!store) return send(res, 404, { code: 'STORE_NOT_FOUND', message: '가게를 찾을 수 없습니다' })
    return send(res, 200, { id: Number(info[1]), name: store.name, description: store.description })
  }

  send(res, 404, { code: 'NOT_FOUND', message: 'Not Found' })
}

// 다른 출처의 요청을 허용하는 헤더(CORS)를 주지 않음 - 브라우저가 직접 부르면 막힘
export function startApiServer() {
  const server = createServer(handle)
  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') console.log(`[API] ${PORT}번 포트의 서버가 이미 켜져 있음 - 다른 예제 · 실습의 서버를 끄고 다시 켠다`)
    else throw error
  })
  server.listen(PORT, () => console.log(`[API] OnTables API를 대신하는 실습 서버 http://localhost:${PORT}`))
  return server
}
