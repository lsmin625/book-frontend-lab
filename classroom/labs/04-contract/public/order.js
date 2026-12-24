// 골목분식 주문 화면 - 메뉴를 고르고 주문
const MENUS = [
  { id: 1, name: '떡볶이', price: 4500 },
  { id: 2, name: '김밥', price: 4000 },
  { id: 3, name: '어묵', price: 3000 },
  { id: 4, name: '순대', price: 5000 },
  { id: 5, name: '식혜', price: 2000 },
]
const won = (value) => `${value.toLocaleString('ko-KR')}원`
const query = new URLSearchParams(location.search)
const table = Number(query.get('table'))
const key = query.get('key')
document.querySelector('#table').textContent = table

const list = document.querySelector('#menu')
list.innerHTML = MENUS.map((m) => `<li>${m.name} ${won(m.price)} <input type="number" min="0" max="20" value="0" data-id="${m.id}"> 개</li>`).join('')

// 고른 메뉴와 화면의 합계
function cart() {
  return [...list.querySelectorAll('input')].map((input) => ({ menuId: Number(input.dataset.id), qty: Number(input.value) })).filter((item) => item.qty > 0)
}
function total() {
  return cart().reduce((sum, item) => sum + MENUS.find((m) => m.id === item.menuId).price * item.qty, 0)
}
list.addEventListener('input', () => { document.querySelector('#total').textContent = won(total()) })

// 주문하기
document.querySelector('#order').addEventListener('click', async () => {
  await fetch('/api/stores/101/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ table, key, items: cart() }),
  })
  document.querySelector('#result').textContent = `주문이 접수되었습니다 - 합계 ${won(total())}`
})
