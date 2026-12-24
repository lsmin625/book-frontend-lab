// 사장님의 주문 보드 - 로그인하고 주문 목록을 표시
const store = new URLSearchParams(location.search).get('store') ?? '101'
document.querySelector('#store').textContent = store

async function loadOrders() {
  const res = await fetch(`/api/admin/stores/${store}/orders`)
  const data = await res.json()
  const orders = data.orders ?? []
  document.querySelector('#orders').innerHTML = orders.length
    ? orders.map((o) => `<li>주문 ${o.id}번 · 테이블 ${o.table} · ${o.total.toLocaleString('ko-KR')}원</li>`).join('')
    : '<li>주문이 없습니다</li>'
}

document.querySelector('#login').addEventListener('click', async () => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: document.querySelector('#id').value, password: document.querySelector('#password').value }),
  })
  const owner = await res.json()
  document.querySelector('#who').textContent = owner.name ?? ''
  loadOrders()
})
document.querySelector('#reload').addEventListener('click', loadOrders)
