// 실습 03-vanilla 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000
// 화면 파일(public/)과 골목분식(가게 번호 101)의 API를 제공 - 이 파일은 고치지 않음
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const PORT = 3000
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
}

// 메뉴: 순대는 품절. 어묵은 메뉴판을 연 뒤에 품절된 메뉴 - 목록에는 주문할 수 있다고 나오지만 주문하면 거절
const menus = [
  { id: 1, category: 'snack', name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000, soldOut: false },
  { id: 2, category: 'snack', name: { ko: '김밥', en: 'Gimbap' }, price: 4000, soldOut: false },
  { id: 3, category: 'snack', name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000, soldOut: false },
  { id: 4, category: 'snack', name: { ko: '순대', en: 'Sundae (Korean Sausage)' }, price: 5000, soldOut: true },
  { id: 5, category: 'drinks', name: { ko: '식혜', en: 'Sikhye (Sweet Rice Drink)' }, price: 2000, soldOut: false },
]
const justSoldOut = 3
let orders = 0 // 받은 주문 수
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const json = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(body))
}

async function api(req, res, url) {
  // 메뉴 목록
  if (req.method === 'GET' && url.pathname === '/api/stores/101/menus') {
    return json(res, 200, menus)
  }
  // 주문 등록: 1.5초 뒤에 응답 - 품절 메뉴가 들어 있으면 409로 거절. 합계는 서버가 메뉴의 가격으로 계산
  if (req.method === 'POST' && url.pathname === '/api/stores/101/orders') {
    let raw = ''
    for await (const chunk of req) raw += chunk
    await wait(1500)
    const items = JSON.parse(raw || '{}').items ?? []
    const ordered = items.map((item) => ({ menu: menus.find((menu) => menu.id === item.menuId), qty: Number(item.qty) }))
    const soldOut = ordered.find(({ menu }) => menu?.soldOut || menu?.id === justSoldOut)
    if (soldOut) return json(res, 409, { code: 'SOLD_OUT', message: `품절된 메뉴입니다: ${soldOut.menu.name.ko}` })
    orders = orders + 1
    const total = ordered.reduce((sum, { menu, qty }) => sum + (menu?.price ?? 0) * qty, 0)
    console.log(`  받은 주문 ${orders}건째 - 합계 ${total}원`)
    return json(res, 201, { id: orders, status: '접수', total })
  }
  // 받은 주문 수 보기 · 지우기 (확인용)
  if (url.pathname === '/api/stores/101/orders') {
    if (req.method === 'DELETE') orders = 0
    return json(res, 200, { count: orders })
  }
  return json(res, 404, { code: 'NOT_FOUND', message: '없는 주소입니다' })
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  console.log(req.method, url.pathname)
  if (url.pathname.startsWith('/api/')) return api(req, res, url)

  const path = url.pathname === '/' ? '/index.html' : url.pathname
  const file = normalize(join(root, path))
  if (!file.startsWith(root)) { res.writeHead(403); return res.end() }
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
