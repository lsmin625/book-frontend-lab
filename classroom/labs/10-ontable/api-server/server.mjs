// OnTables API 서버 - ../provided/openapi.yaml대로 응답한다. 고치지 않고 실행만 한다
// 실행: npm start → http://localhost:4000/api
//   --manual   주문 상태를 저절로 바꾸지 않음 (사장님 화면을 만든 뒤)
//   --empty    시험용 가게 없이 시작 (배포할 때)
//   --delay=N  응답을 늦추는 시간(ms, 기본 500)
// 환경 변수: PORT(기본 4000) · HOST(기본 localhost) · DB_FILE(기본 ./data.db)
import { randomBytes, randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { setTimeout as sleep } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import { checkPassword, hashPassword, openDb } from './db.mjs'

const CATEGORIES = ['snack', 'drinks', 'soup', 'side', 'coffee', 'food']
const STATUSES = ['received', 'cooking', 'served', 'canceled']
const COOKING_AFTER = 20_000
const SERVED_AFTER = 60_000
const MAX_JSON = 100_000
const MAX_PHOTO = 2 * 1024 * 1024
const PHOTO_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

class ApiError extends Error {
  constructor(status, code, message, field) {
    super(message)
    Object.assign(this, { status, code, field })
  }
}
const fail = (...args) => {
  throw new ApiError(...args)
}

export function createApi({ db, manual = false, delay = 500 }) {
  const streams = new Set()

  // ── 데이터를 응답의 모양으로 ──
  const toStore = (row) => ({ id: row.id, name: { ko: row.ko, en: row.en }, open: !!row.open })
  const toMenu = (row) => ({
    id: row.id,
    category: row.category,
    name: { ko: row.ko, en: row.en },
    description: row.descKo === null ? null : { ko: row.descKo, en: row.descEn },
    price: row.price,
    soldOut: !!row.soldOut,
    photo: row.photo,
  })
  const toOrder = (row) => ({
    id: row.id,
    storeId: row.storeId,
    table: row.tableNo,
    status: row.status,
    items: JSON.parse(row.items),
    total: row.total,
    createdAt: new Date(row.createdAt).toISOString(),
  })

  // ── 찾기 ──
  const findStore = (id) =>
    db.prepare('SELECT * FROM stores WHERE id = ?').get(id) ?? fail(404, 'STORE_NOT_FOUND', '없는 가게입니다')
  const findMenu = (storeId, id) =>
    db.prepare('SELECT * FROM menus WHERE storeId = ? AND id = ?').get(storeId, id) ??
    fail(404, 'MENU_NOT_FOUND', '없는 메뉴입니다')
  const findOrder = (storeId, id) => {
    autoProgress()
    return (
      db.prepare('SELECT * FROM orders WHERE storeId = ? AND id = ?').get(storeId, id) ??
      fail(404, 'ORDER_NOT_FOUND', '없는 주문입니다')
    )
  }

  // 사장님이 손대지 않은 주문은 시간이 지나면 저절로 바뀐다(연습용)
  function autoProgress() {
    if (manual) return
    const now = Date.now()
    db.prepare(`UPDATE orders SET status = CASE WHEN createdAt <= ? THEN 'served' ELSE 'cooking' END
      WHERE touched = 0 AND status IN ('received', 'cooking') AND createdAt <= ?`).run(now - SERVED_AFTER, now - COOKING_AFTER)
  }

  // ── 로그인 ──
  const sidOf = (req) => /(?:^|;\s*)sid=([^;]+)/.exec(req.headers.cookie ?? '')?.[1]
  function requireOwner(req) {
    const sid = sidOf(req)
    const owner = sid && db.prepare('SELECT o.* FROM sessions s JOIN owners o ON o.id = s.ownerId WHERE s.sid = ?').get(sid)
    return owner || fail(401, 'UNAUTHORIZED', '다시 로그인해 주세요')
  }
  function requireStore(req, storeId) {
    if (requireOwner(req).storeId !== storeId) fail(403, 'FORBIDDEN', '이 가게의 사장님만 볼 수 있습니다')
  }
  const loginResult = (owner) => ({ owner: { id: owner.id, name: owner.name, storeId: owner.storeId } })
  const cookie = (req, value, extra = '') =>
    `sid=${value}; Path=/; HttpOnly; SameSite=Lax${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}${extra}`
  function startSession(req, ownerId) {
    const sid = randomBytes(24).toString('hex')
    db.prepare('INSERT INTO sessions (sid, ownerId) VALUES (?, ?)').run(sid, ownerId)
    return { 'Set-Cookie': cookie(req, sid) }
  }

  // ── 입력 값 확인 ──
  const text = (value) => (typeof value === 'string' ? value.trim() : '')
  function localized(value, field, label, code) {
    const ko = text(value?.ko)
    const en = text(value?.en)
    if (!ko) fail(400, code, `${label}을 입력해 주세요`, `${field}.ko`)
    if (!en) fail(400, code, `영문 ${label}을 입력해 주세요`, `${field}.en`)
    return { ko, en }
  }
  // 등록은 모든 값을, 수정은 보낸 값만 확인한다
  function menuValues(body, storeId, menuId) {
    const values = {}
    const has = (key) => menuId === undefined || key in body
    if (has('category')) {
      if (!CATEGORIES.includes(body.category)) fail(400, 'INVALID_MENU', '분류를 선택해 주세요', 'category')
      values.category = body.category
    }
    if (has('name')) {
      const name = localized(body.name, 'name', '이름', 'INVALID_MENU')
      const same = db.prepare('SELECT 1 FROM menus WHERE storeId = ? AND ko = ? AND id <> ?').get(storeId, name.ko, menuId ?? -1)
      if (same) fail(409, 'DUPLICATE_NAME', '같은 이름의 메뉴가 이미 있습니다', 'name')
      Object.assign(values, name)
    }
    if (has('description')) {
      const none = body.description === null || body.description === undefined
      const description = none ? { ko: null, en: null } : localized(body.description, 'description', '설명', 'INVALID_MENU')
      Object.assign(values, { descKo: description.ko, descEn: description.en })
    }
    if (has('price')) {
      const { price } = body
      if (!Number.isInteger(price) || price < 0 || price > 100_000 || price % 100)
        fail(400, 'INVALID_MENU', '가격은 0원 ~ 100,000원, 100원 단위입니다', 'price')
      values.price = price
    }
    if (menuId !== undefined && 'soldOut' in body) {
      if (typeof body.soldOut !== 'boolean') fail(400, 'INVALID_MENU', '품절 여부가 맞지 않습니다', 'soldOut')
      values.soldOut = Number(body.soldOut)
    }
    return values
  }
  // 열의 이름은 위의 함수들이 정한 것만 들어온다
  function update(table, values, where, ...ids) {
    const keys = Object.keys(values)
    db.prepare(`UPDATE ${table} SET ${keys.map((key) => `${key} = ?`).join(', ')} WHERE ${where}`).run(...Object.values(values), ...ids)
  }

  // ── API: [메서드, 주소, 처리] ──
  const routes = [
    ['GET', '/stores/:storeId', ({ storeId }) => [200, toStore(findStore(storeId))]],

    ['GET', '/stores/:storeId/menus', ({ storeId }) => {
      findStore(storeId)
      const menus = db.prepare('SELECT * FROM menus WHERE storeId = ? ORDER BY id').all(storeId).map(toMenu)
      return [200, menus.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.id - b.id)]
    }],

    ['POST', '/stores/:storeId/orders', ({ storeId, body }) => {
      const store = findStore(storeId)
      const invalid = (message, field) => fail(400, 'INVALID_ORDER', message, field)
      const { table, items } = body
      if (!Number.isInteger(table) || table < 1 || table > 12) invalid('테이블 번호는 1 ~ 12입니다', 'table')
      if (!Array.isArray(items) || !items.length) invalid('주문할 메뉴를 담아 주세요', 'items')
      const lines = items.map((item) => {
        const menu = Number.isInteger(item?.menuId) && db.prepare('SELECT * FROM menus WHERE storeId = ? AND id = ?').get(storeId, item.menuId)
        if (!menu) invalid('없는 메뉴가 들어 있습니다', 'items')
        if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 20) invalid('수량은 1 ~ 20입니다', 'items')
        return { menu, qty: item.qty }
      })
      if (!store.open) fail(409, 'STORE_CLOSED', '지금은 주문을 받지 않습니다')
      const soldOut = lines.filter(({ menu }) => menu.soldOut).map(({ menu }) => menu.ko)
      if (soldOut.length) fail(409, 'SOLD_OUT', `품절된 메뉴입니다: ${soldOut.join(', ')}`)

      const saved = lines.map(({ menu, qty }) => ({ menuId: menu.id, name: { ko: menu.ko, en: menu.en }, price: menu.price, qty }))
      const total = saved.reduce((sum, line) => sum + line.price * line.qty, 0)
      const row = db.prepare('INSERT INTO orders (storeId, tableNo, items, total, createdAt) VALUES (?, ?, ?, ?, ?) RETURNING *')
        .get(storeId, table, JSON.stringify(saved), total, Date.now())
      const order = toOrder(row)
      for (const stream of streams) if (stream.storeId === storeId) stream.res.write(`event: order\ndata: ${JSON.stringify(order)}\n\n`)
      return [201, order]
    }],

    ['GET', '/stores/:storeId/orders/:orderId', ({ storeId, orderId }) => [200, toOrder(findOrder(storeId, orderId))]],

    ['POST', '/auth/signup', ({ req, body }) => {
      const invalid = (message, field) => fail(400, 'INVALID_SIGNUP', message, field)
      const name = text(body.name)
      if (typeof body.id !== 'string' || !/^[a-z0-9]{4,20}$/.test(body.id)) invalid('아이디는 영문 소문자와 숫자 4 ~ 20자입니다', 'id')
      if (typeof body.password !== 'string' || body.password.length < 8) invalid('비밀번호는 8자 이상입니다', 'password')
      if (!name) invalid('이름을 입력해 주세요', 'name')
      if (db.prepare('SELECT 1 FROM owners WHERE id = ?').get(body.id)) fail(409, 'DUPLICATE_ID', '이미 쓰고 있는 아이디입니다', 'id')
      const owner = db.prepare('INSERT INTO owners (id, name, password) VALUES (?, ?, ?) RETURNING *').get(body.id, name, hashPassword(body.password))
      return [201, loginResult(owner), startSession(req, owner.id)]
    }],

    ['POST', '/auth/login', ({ req, body }) => {
      const owner = db.prepare('SELECT * FROM owners WHERE id = ?').get(String(body.id ?? ''))
      if (!owner || !checkPassword(String(body.password ?? ''), owner.password))
        fail(401, 'LOGIN_FAILED', '아이디나 비밀번호가 맞지 않습니다')
      return [200, loginResult(owner), startSession(req, owner.id)]
    }],

    ['GET', '/auth/me', ({ req }) => [200, loginResult(requireOwner(req))]],

    ['POST', '/auth/logout', ({ req }) => {
      db.prepare('DELETE FROM sessions WHERE sid = ?').run(sidOf(req) ?? '')
      return [204, null, { 'Set-Cookie': cookie(req, '', '; Max-Age=0') }]
    }],

    ['POST', '/admin/stores', ({ req, body }) => {
      const owner = requireOwner(req)
      if (owner.storeId !== null) fail(409, 'STORE_EXISTS', '이미 등록한 가게가 있습니다')
      const name = localized(body.name, 'name', '가게 이름', 'INVALID_STORE')
      const store = db.prepare('INSERT INTO stores (ko, en) VALUES (?, ?) RETURNING *').get(name.ko, name.en)
      db.prepare('UPDATE owners SET storeId = ? WHERE id = ?').run(store.id, owner.id)
      return [201, toStore(store)]
    }],

    ['PATCH', '/admin/stores/:storeId', ({ req, storeId, body }) => {
      requireStore(req, storeId)
      const values = {}
      if ('name' in body) Object.assign(values, localized(body.name, 'name', '가게 이름', 'INVALID_STORE'))
      if ('open' in body) {
        if (typeof body.open !== 'boolean') fail(400, 'INVALID_STORE', '영업 여부가 맞지 않습니다', 'open')
        values.open = Number(body.open)
      }
      if (!Object.keys(values).length) fail(400, 'INVALID_STORE', '바꿀 값이 없습니다')
      update('stores', values, 'id = ?', storeId)
      return [200, toStore(findStore(storeId))]
    }],

    ['GET', '/admin/stores/:storeId/orders', ({ req, storeId, url }) => {
      requireStore(req, storeId)
      autoProgress()
      const wanted = (url.searchParams.get('status') ?? '').split(',').filter((status) => STATUSES.includes(status))
      const statuses = wanted.length ? wanted : STATUSES
      const limit = Math.min(Math.max(Math.trunc(Number(url.searchParams.get('limit') ?? 50)) || 50, 1), 100)
      const rows = db.prepare(`SELECT * FROM orders WHERE storeId = ? AND status IN (${statuses.map(() => '?').join(', ')}) ORDER BY id DESC LIMIT ?`)
        .all(storeId, ...statuses, limit)
      return [200, rows.map(toOrder)]
    }],

    ['PATCH', '/admin/stores/:storeId/orders/:orderId', ({ req, storeId, orderId, body }) => {
      requireStore(req, storeId)
      const { status } = findOrder(storeId, orderId)
      if (status === 'canceled') fail(409, 'ALREADY_CANCELED', '다른 화면에서 이미 취소한 주문입니다')
      if (status === 'served') fail(409, 'INVALID_STATUS', '서빙 완료된 주문은 바꿀 수 없습니다')
      const next = { received: ['cooking', 'canceled'], cooking: ['served', 'canceled'] }[status]
      if (!next.includes(body.status)) fail(409, 'INVALID_STATUS', '접수, 조리 중, 서빙 완료의 순서로만 바꿀 수 있습니다')
      update('orders', { status: body.status, touched: 1 }, 'id = ?', orderId)
      return [200, toOrder(findOrder(storeId, orderId))]
    }],

    ['POST', '/admin/stores/:storeId/menus', ({ req, storeId, body }) => {
      requireStore(req, storeId)
      const values = menuValues(body, storeId)
      // 지운 메뉴의 번호를 다시 쓰지 않는다 - 손님의 장바구니가 다른 메뉴를 가리키지 않게
      const { id } = db.prepare('UPDATE stores SET nextMenuId = nextMenuId + 1 WHERE id = ? RETURNING nextMenuId - 1 AS id').get(storeId)
      db.prepare('INSERT INTO menus (storeId, id, category, ko, en, descKo, descEn, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(storeId, id, values.category, values.ko, values.en, values.descKo, values.descEn, values.price)
      return [201, toMenu(findMenu(storeId, id))]
    }],

    ['PATCH', '/admin/stores/:storeId/menus/:menuId', ({ req, storeId, menuId, body }) => {
      requireStore(req, storeId)
      findMenu(storeId, menuId)
      const values = menuValues(body, storeId, menuId)
      if (!Object.keys(values).length) fail(400, 'INVALID_MENU', '바꿀 값이 없습니다')
      update('menus', values, 'storeId = ? AND id = ?', storeId, menuId)
      return [200, toMenu(findMenu(storeId, menuId))]
    }],

    ['DELETE', '/admin/stores/:storeId/menus/:menuId', ({ req, storeId, menuId }) => {
      requireStore(req, storeId)
      findMenu(storeId, menuId)
      db.prepare('DELETE FROM menus WHERE storeId = ? AND id = ?').run(storeId, menuId)
      return [204, null]
    }],

    ['POST', '/admin/stores/:storeId/menus/:menuId/photo', async ({ req, storeId, menuId }) => {
      requireStore(req, storeId)
      findMenu(storeId, menuId)
      const tooLarge = () => fail(413, 'FILE_TOO_LARGE', '사진은 2MB까지 올릴 수 있습니다', 'photo')
      const wrongType = () => fail(415, 'UNSUPPORTED_TYPE', 'jpg · png · webp 사진만 올릴 수 있습니다', 'photo')
      const raw = await readBody(req, MAX_PHOTO + 10_000, tooLarge)
      const form = await new Response(raw, { headers: { 'Content-Type': req.headers['content-type'] ?? '' } }).formData().catch(wrongType)
      const file = form.get('photo')
      if (!(file instanceof File) || !PHOTO_TYPES[file.type]) wrongType()
      if (file.size > MAX_PHOTO) tooLarge()
      const name = `${randomUUID()}.${PHOTO_TYPES[file.type]}`
      db.prepare('INSERT INTO photos (name, type, data) VALUES (?, ?, ?)').run(name, file.type, new Uint8Array(await file.arrayBuffer()))
      update('menus', { photo: `/api/photos/${name}` }, 'storeId = ? AND id = ?', storeId, menuId)
      return [200, toMenu(findMenu(storeId, menuId))]
    }],
  ].map(([method, path, handle]) => ({
    method,
    handle,
    names: [...path.matchAll(/:(\w+)/g)].map((match) => match[1]),
    pattern: new RegExp(`^/api${path.replace(/:\w+/g, '(\\d+)')}$`),
  }))

  async function readBody(req, limit, tooLarge) {
    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      if (size <= limit) chunks.push(chunk)
    }
    if (size > limit) tooLarge()
    return Buffer.concat(chunks)
  }
  async function readJson(req) {
    const raw = await readBody(req, MAX_JSON, () => fail(413, 'BODY_TOO_LARGE', '보낸 내용이 너무 큽니다'))
    try {
      const body = JSON.parse(raw)
      if (body && typeof body === 'object' && !Array.isArray(body)) return body
    } catch {}
    return fail(400, 'INVALID_JSON', '보낸 내용이 JSON 객체가 아닙니다')
  }

  async function sendPhoto(res, name) {
    const saved = db.prepare('SELECT * FROM photos WHERE name = ?').get(name)
    const sample = !saved && /^[a-z]+\.svg$/.test(name) && (await readFile(new URL(`../provided/screens/photos/${name}`, import.meta.url)).catch(() => null))
    if (!saved && !sample) fail(404, 'PHOTO_NOT_FOUND', '없는 사진입니다')
    res.writeHead(200, { 'Content-Type': saved ? saved.type : 'image/svg+xml', 'X-Content-Type-Options': 'nosniff' })
    res.end(saved ? saved.data : sample)
  }

  function openStream(req, res, storeId) {
    requireStore(req, storeId)
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' })
    res.write(': connected\n\n')
    const stream = { storeId, res }
    streams.add(stream)
    res.on('close', () => streams.delete(stream))
  }

  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    const started = Date.now()
    res.on('finish', () => delay && console.log(`${req.method} ${url.pathname}${url.search} → ${res.statusCode}`))
    const send = async (status, body, headers = {}) => {
      await sleep(Math.max(0, delay - (Date.now() - started)))
      res.writeHead(status, { ...(body && { 'Content-Type': 'application/json; charset=utf-8' }), 'Cache-Control': 'no-store', ...headers })
      res.end(body ? JSON.stringify(body) : undefined)
    }
    try {
      const photo = /^\/api\/photos\/([\w-]+\.\w+)$/.exec(url.pathname)
      if (photo && req.method === 'GET') return await sendPhoto(res, photo[1])
      const stream = /^\/api\/admin\/stores\/(\d+)\/orders\/stream$/.exec(url.pathname)
      if (stream && req.method === 'GET') return openStream(req, res, Number(stream[1]))

      const matched = routes.filter(({ pattern }) => pattern.test(url.pathname))
      const route = matched.find(({ method }) => method === req.method)
      if (!route) {
        if (matched.length) fail(405, 'METHOD_NOT_ALLOWED', '이 주소에는 쓸 수 없는 메서드입니다')
        fail(404, 'NOT_FOUND', '없는 API입니다')
      }
      const values = route.pattern.exec(url.pathname).slice(1).map(Number)
      const params = Object.fromEntries(route.names.map((name, index) => [name, values[index]]))
      const needsJson = ['POST', 'PATCH'].includes(req.method) && !/\/(photo|logout)$/.test(url.pathname)
      const body = needsJson ? await readJson(req) : undefined
      await send(...(await route.handle({ req, url, body, ...params })))
    } catch (error) {
      if (!(error instanceof ApiError)) console.error(error)
      const { status, code, message, field } = error instanceof ApiError ? error : new ApiError(500, 'SERVER_ERROR', '서버에 문제가 생겼습니다')
      if (res.headersSent) return res.end()
      await send(status, { code, message, ...(field && { field }) })
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  const manual = args.includes('--manual')
  const delay = Number(args.find((arg) => arg.startsWith('--delay='))?.slice(8) ?? 500)
  const port = Number(process.env.PORT || 4000)
  const db = openDb({ seed: !args.includes('--empty') })
  const server = createApi({ db, manual, delay })
  server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE' ? `${port}번 포트를 다른 프로그램이 쓰고 있습니다. 이미 켠 API 서버가 있는지 확인해 주세요.` : error)
    process.exit(1)
  })
  server.listen(port, process.env.HOST || 'localhost', () => {
    console.log(`OnTables API 서버 http://localhost:${port}/api`)
    console.log(manual ? '주문 상태: 사장님이 바꿀 때만 바뀜' : '주문 상태: 사장님이 바꾸지 않으면 20초 뒤 조리 중, 60초 뒤 서빙 완료')
    console.log('멈추기: Ctrl + C')
  })
}
