// 3장 예제 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000/stores/101/menu?table=3
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'

const PORT = 3000
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
}

// 골목분식(가게 번호 101)
const store = { id: 101, name: { ko: '골목분식', en: 'Golmok Bunsik' } }
const menus = [
  { id: 1, category: 'snack', name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000, soldOut: false },
  { id: 2, category: 'snack', name: { ko: '김밥', en: 'Gimbap' }, price: 4000, soldOut: false },
  { id: 3, category: 'snack', name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000, soldOut: false },
  { id: 4, category: 'snack', name: { ko: '순대', en: 'Sundae (Korean Sausage)' }, price: 5000, soldOut: true },
  { id: 5, category: 'drinks', name: { ko: '식혜', en: 'Sikhye (Sweet Rice Drink)' }, price: 2000, soldOut: false },
]

// 장면을 보려고 일부러 늦게 보내는 파일 (밀리초)
const delays = { '/slow-menu.js': 3000, '/tteokbokki.svg': 2000 }

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(data))
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`)
  console.log(req.method, req.url)

  if (pathname === '/api/stores/101') return sendJson(res, 200, store)
  if (pathname === '/api/stores/101/menus') return sendJson(res, 200, menus)
  if (pathname.startsWith('/api/')) return sendJson(res, 404, { message: 'Not Found' })

  // 가게 번호가 무엇이든 메뉴판 페이지는 같다. 어느 가게인지는 페이지의 스크립트가 주소에서 읽는다
  const path = /^\/stores\/\d+\/menu$/.test(pathname) ? '/menu.html' : pathname
  const file = normalize(join(root, path))
  if (!file.startsWith(root)) return sendJson(res, 403, { message: 'Forbidden' })
  try {
    const body = await readFile(file)
    if (delays[path]) await wait(delays[path])
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}/stores/101/menu?table=3`))
