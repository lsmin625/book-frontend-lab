// 실습 04-contract 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000
//       node server.mjs --short-session → 선택 단계: 사장님의 로그인이 30초 뒤에 풀림
// 서버 API는 이미 구현되어 있다고 가정 - 명세는 openapi.yaml, 이 파일은 고치지 않음
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { randomBytes } from 'node:crypto'

const PORT = 3000
const SESSION_SECONDS = process.argv.includes('--short-session') ? 30 : null // null: 서버를 끌 때까지 유지
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.yaml': 'text/yaml; charset=utf-8',
}

// 골목분식(가게 번호 101)의 메뉴 - 가격과 품절 여부는 서버가 가진 값이 기준
const menus = [
  { id: 1, category: 'snack', name: { ko: '떡볶이', en: 'Tteokbokki' }, description: { ko: '매콤달콤한 국물 떡볶이', en: 'Spicy-sweet rice cakes in broth' }, price: 5000, soldOut: false },
  { id: 2, category: 'snack', name: { ko: '김밥', en: 'Gimbap' }, description: null, price: 4000, soldOut: false },
  { id: 3, category: 'snack', name: { ko: '어묵', en: 'Fish Cake Skewers' }, description: null, price: 3000, soldOut: false },
  { id: 4, category: 'snack', name: { ko: '순대', en: 'Sundae (Korean Sausage)' }, description: null, price: 5000, soldOut: true },
  { id: 5, category: 'drinks', name: { ko: '식혜', en: 'Sikhye (Sweet Rice Drink)' }, description: null, price: 2000, soldOut: false },
]
const tableKeys = { 3: 'k3x9', 7: 'p7q2' } // 테이블 QR에 담아 둔 확인 값
const orders = [] // 서버에 기록된 주문 (서버를 끄면 사라짐)
const handled = new Map() // 멱등성: 이미 처리한 멱등 키 → 그때 만든 주문
const owners = [
  { id: 'owner101', password: 'golmok!23', name: '골목분식 사장님', storeId: 101 },
  { id: 'owner102', password: 'halmae!23', name: '할매국밥 사장님', storeId: 102 },
]
const sessions = new Map() // 세션 번호 → { owner, expires }

function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store', ...headers })
  res.end(JSON.stringify(data))
}
// 에러 응답의 형식 (openapi.yaml의 Error): 화면이 유형을 나누는 code + 사람이 읽는 message
const sendError = (res, status, code, message) => sendJson(res, status, { code, message })
async function readBody(req) {
  let text = ''
  for await (const chunk of req) text += chunk
  try { return JSON.parse(text || '{}') } catch { return null }
}
const cookies = (req) => Object.fromEntries((req.headers.cookie ?? '').split('; ').filter(Boolean).map((c) => c.split('=')))
// 로그인한 사장님 찾기: 세션이 없거나 수명이 지났으면 null
function ownerOf(req) {
  const session = sessions.get(cookies(req).sid)
  if (!session || (session.expires && session.expires < Date.now())) return null
  return session.owner
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  console.log(req.method, url.pathname)

  // 메뉴 목록
  if (url.pathname === '/api/stores/101/menus' && req.method === 'GET') return sendJson(res, 200, menus)

  // 주문 생성: 화면이 보낸 값을 믿지 않고 다시 확인, 합계는 서버가 가진 가격으로 계산
  if (url.pathname === '/api/stores/101/orders' && req.method === 'POST') {
    const body = await readBody(req)
    await new Promise((done) => setTimeout(done, 1000)) // 주문 처리에 걸리는 시간
    if (!body || !Array.isArray(body.items) || body.items.length === 0) return sendError(res, 400, 'EMPTY_ORDER', '주문할 메뉴가 없습니다')
    if (tableKeys[body.table] === undefined || tableKeys[body.table] !== body.key) return sendError(res, 403, 'TABLE_MISMATCH', '테이블 확인에 실패했습니다')
    // 멱등성: 같은 멱등 키로 다시 온 요청은 새로 만들지 않고 처음 만든 주문을 그대로 돌려줌
    const idemKey = req.headers['idempotency-key']
    if (idemKey && handled.has(idemKey)) return sendJson(res, 200, handled.get(idemKey))
    let total = 0
    for (const item of body.items) {
      const menu = menus.find((m) => m.id === item.menuId)
      if (!menu) return sendError(res, 400, 'UNKNOWN_MENU', '없는 메뉴입니다')
      if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 20) return sendError(res, 400, 'INVALID_QTY', '수량은 1개 이상 20개 이하입니다')
      if (menu.soldOut) return sendError(res, 409, 'SOLD_OUT', `품절된 메뉴입니다: ${menu.name.ko}`)
      total += menu.price * item.qty
    }
    const order = { id: orders.length + 1, table: body.table, items: body.items, total, status: 'received', orderedAt: new Date().toISOString() }
    orders.push(order)
    if (idemKey) handled.set(idemKey, order)
    return sendJson(res, 201, order)
  }

  // 사장님 로그인: 세션 번호를 HttpOnly 쿠키로 심음
  if (url.pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req)
    const owner = owners.find((o) => o.id === body?.id && o.password === body?.password)
    if (!owner) return sendError(res, 401, 'WRONG_PASSWORD', '아이디 또는 비밀번호가 다릅니다')
    const sid = randomBytes(16).toString('hex')
    sessions.set(sid, { owner, expires: SESSION_SECONDS && Date.now() + SESSION_SECONDS * 1000 })
    return sendJson(res, 200, { name: owner.name, storeId: owner.storeId }, { 'Set-Cookie': `sid=${sid}; Path=/; HttpOnly; SameSite=Lax` })
  }
  // 사장님의 주문 목록: 로그인했는지(401) → 그 가게의 사장님인지(403) 순서로 확인
  const board = url.pathname.match(/^\/api\/admin\/stores\/(\d+)\/orders$/)
  if (board && req.method === 'GET') {
    const owner = ownerOf(req)
    if (!owner) return sendError(res, 401, 'LOGIN_REQUIRED', '로그인이 필요합니다')
    if (owner.storeId !== Number(board[1])) return sendError(res, 403, 'FORBIDDEN_STORE', '이 가게의 사장님이 아닙니다')
    return sendJson(res, 200, { orders })
  }
  if (url.pathname.startsWith('/api/')) return sendError(res, 404, 'NOT_FOUND', '없는 주소입니다')

  // 화면 파일: public/
  const path = url.pathname === '/' ? '/index.html' : url.pathname
  const file = normalize(join(root, path))
  if (!file.startsWith(root)) return sendError(res, 403, 'FORBIDDEN', '접근할 수 없습니다')
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}/?table=3&key=k3x9${SESSION_SECONDS ? ' (로그인 수명 30초)' : ''}`))
