// API 서버의 확인 - npm test
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { openDb } from './db.mjs'
import { createApi } from './server.mjs'

let server, db, base
before(async () => {
  db = openDb({ file: ':memory:' })
  server = createApi({ db, delay: 0 })
  await new Promise((resolve) => server.listen(0, 'localhost', resolve))
  base = `http://localhost:${server.address().port}/api`
})
after(() => {
  server.closeAllConnections()
  server.close()
})

async function call(method, path, body, cookie) {
  const res = await fetch(base + path, {
    method,
    headers: { ...(body && { 'Content-Type': 'application/json' }), ...(cookie && { Cookie: cookie }) },
    body: body && JSON.stringify(body),
  })
  const raw = await res.text()
  return { status: res.status, body: raw ? JSON.parse(raw) : null, cookie: res.headers.get('set-cookie')?.split(';')[0] }
}
const login = async (id, password) => (await call('POST', '/auth/login', { id, password })).cookie
const order = (store = 101, items = [{ menuId: 1, qty: 2 }, { menuId: 5, qty: 1 }]) => call('POST', `/stores/${store}/orders`, { table: 3, items })
const age = (id, seconds) => db.prepare('UPDATE orders SET createdAt = createdAt - ? WHERE id = ?').run(seconds * 1000, id)

test('첫 주문은 2401번이고 합계는 서버가 계산한다', async () => {
  const { status, body } = await order()
  assert.deepEqual([status, body.id, body.total, body.status], [201, 2401, 12000, 'received'])
})

test('품절, 영업 전, 잘못된 주문을 거절한다', async () => {
  assert.equal((await order(101, [{ menuId: 4, qty: 1 }])).body.code, 'SOLD_OUT')
  assert.equal((await order(103, [{ menuId: 1, qty: 1 }])).body.code, 'STORE_CLOSED')
  for (const items of [[], [{ menuId: 99, qty: 1 }], [{ menuId: 1, qty: 21 }], [null]]) assert.equal((await order(101, items)).body.code, 'INVALID_ORDER')
  assert.equal((await order(999)).body.code, 'STORE_NOT_FOUND')
})

test('사장님이 바꾸지 않은 주문만 저절로 바뀐다', async () => {
  const cookie = await login('owner101', 'golmok!23')
  const auto = (await order()).body.id
  const mine = (await order()).body.id
  await call('PATCH', `/admin/stores/101/orders/${mine}`, { status: 'cooking' }, cookie)
  age(auto, 21)
  assert.equal((await call('GET', `/stores/101/orders/${auto}`)).body.status, 'cooking')
  age(auto, 40)
  age(mine, 61)
  assert.equal((await call('GET', `/stores/101/orders/${auto}`)).body.status, 'served')
  assert.equal((await call('GET', `/stores/101/orders/${mine}`)).body.status, 'cooking')
})

test('주문 상태는 순서대로만 바뀌고 취소한 주문은 바꿀 수 없다', async () => {
  const cookie = await login('owner101', 'golmok!23')
  const { id } = (await order()).body
  const change = async (status) => (await call('PATCH', `/admin/stores/101/orders/${id}`, { status }, cookie)).body
  assert.equal((await change('served')).code, 'INVALID_STATUS')
  assert.equal((await change('canceled')).status, 'canceled')
  assert.equal((await change('cooking')).code, 'ALREADY_CANCELED')
})

test('사장님은 자기 가게만 볼 수 있다', async () => {
  assert.equal((await call('GET', '/admin/stores/101/orders')).status, 401)
  assert.equal((await call('GET', '/admin/stores/102/orders', undefined, await login('owner101', 'golmok!23'))).status, 403)
  assert.equal((await call('POST', '/auth/login', { id: 'owner101', password: 'wrong' })).body.code, 'LOGIN_FAILED')
})

test('가입한 사장님이 가게와 메뉴를 등록하고 영업을 시작하면 주문을 받는다', async () => {
  const joined = await call('POST', '/auth/signup', { id: 'owner104', password: 'haetsal!23', name: '햇살분식 사장님' })
  assert.deepEqual([joined.status, joined.body.owner.storeId], [201, null])
  assert.equal((await call('POST', '/auth/signup', { id: 'owner104', password: 'haetsal!23', name: '다른 사람' })).body.code, 'DUPLICATE_ID')
  const store = await call('POST', '/admin/stores', { name: { ko: '햇살분식', en: 'Haetsal Bunsik' } }, joined.cookie)
  assert.deepEqual([store.status, store.body.id, store.body.open], [201, 104, false])
  assert.equal((await call('POST', '/admin/stores', { name: { ko: '둘째', en: 'Second' } }, joined.cookie)).body.code, 'STORE_EXISTS')
  assert.deepEqual((await call('GET', '/stores/104/menus')).body, [])
  const input = { category: 'snack', name: { ko: '라볶이', en: 'Rabokki' }, description: null, price: 6000 }
  assert.equal((await call('POST', '/admin/stores/104/menus', { ...input, price: 6050 }, joined.cookie)).body.field, 'price')
  assert.equal((await call('POST', '/admin/stores/104/menus', input, joined.cookie)).status, 201)
  assert.equal((await call('POST', '/admin/stores/104/menus', input, joined.cookie)).body.code, 'DUPLICATE_NAME')
  assert.equal((await order(104, [{ menuId: 1, qty: 1 }])).body.code, 'STORE_CLOSED')
  await call('PATCH', '/admin/stores/104', { open: true }, joined.cookie)
  assert.equal((await order(104, [{ menuId: 1, qty: 1 }])).body.total, 6000)
})

test('로그아웃하면 세션이 끝난다', async () => {
  const cookie = await login('owner102', 'halmae!23')
  assert.equal((await call('GET', '/auth/me', undefined, cookie)).status, 200)
  await call('POST', '/auth/logout', undefined, cookie)
  assert.equal((await call('GET', '/auth/me', undefined, cookie)).status, 401)
})
