// 주문할 수 있는 메뉴 - 품절인 순대(4번)는 목록에 없다
const menus = [
  { id: 1, name: '떡볶이', price: 5000 },
  { id: 2, name: '김밥', price: 4000 },
]
let total = 0

function addToCart(menuId) {
  const menu = menus.find((m) => m.id === menuId)
  total += menu.price
  document.querySelector('#total').textContent = `${total.toLocaleString('ko-KR')}원`
}

document.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => addToCart(Number(button.dataset.id)))
})
