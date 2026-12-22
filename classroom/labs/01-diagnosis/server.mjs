// 실습 01-diagnosis 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000
//       node server.mjs --long-cache → 선택 단계: 스크립트에 캐시 수명 1년을 붙여 응답
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const PORT = 3000
const LONG_CACHE = process.argv.includes('--long-cache')
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
}

// 서버 API는 이미 구현되어 있다고 가정 - 골목분식(가게 번호 101)의 메뉴
const menus = [
  { id: 1, category: 'snack', name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000, soldOut: false },
  { id: 2, category: 'snack', name: { ko: '김밥', en: 'Gimbap' }, price: 4000, soldOut: false },
  { id: 3, category: 'snack', name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000, soldOut: false },
  { id: 4, category: 'snack', name: { ko: '순대', en: 'Sundae (Korean Sausage)' }, price: 5000, soldOut: true },
  { id: 5, category: 'drinks', name: { ko: '식혜', en: 'Sikhye (Sweet Rice Drink)' }, price: 2000, soldOut: false },
]

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(data))
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  console.log(req.method, url.pathname)

  // 메뉴 API: GET /api/stores/101/menus - 그 밖의 /api 주소는 404
  if (url.pathname === '/api/stores/101/menus' && req.method === 'GET') return sendJson(res, 200, menus)
  if (url.pathname.startsWith('/api/')) return sendJson(res, 404, { message: 'Not Found' })

  // 화면 파일: public/
  const path = url.pathname === '/' ? '/index.html' : url.pathname
  const file = normalize(join(root, path))
  if (!file.startsWith(root)) return sendJson(res, 403, { message: 'Forbidden' })
  try {
    const body = await readFile(file)
    // 기본: 저장하지 않음 / --long-cache: 스크립트만 1년 동안 저장 (선택 단계)
    const cache = LONG_CACHE && extname(file) === '.js' ? 'max-age=31536000' : 'no-store'
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': cache })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}${LONG_CACHE ? ' (스크립트 캐시 수명 1년)' : ''}`))
