// 장바구니: 담기 · 수량 · 합계 · 저장
const KEY = 'cart:101'
export let cart = { items: [] }

export function addToCart(menu) {
  const found = cart.items.find((item) => item.menuId === menu.id)
  if (found) {
    found.quantity = found.quantity + 1
  } else {
    cart.items.push({ menuId: menu.id, name: menu.name, price: menu.price, quantity: 1 })
  }
  saveCart()
  drawCart()
}

export function clearCart() {
  cart = { items: [] }
  saveCart()
  drawCart()
}

function changeQuantity(item, value) {
  item.quantity = value
  saveCart()
  drawCart()
}

function saveCart() {
  localStorage.setItem(KEY, cart)
}

export function restoreCart() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) cart.items = saved.items ?? []
  } catch {}
}

export function drawCart() {
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  document.querySelector('#items').replaceChildren(...cart.items.map((item) => {
    const li = document.createElement('li')

    const name = document.createElement('span')
    name.className = 'name'
    name.textContent = item.name

    const quantity = document.createElement('input')
    quantity.type = 'number'
    quantity.min = 1
    quantity.value = item.quantity
    quantity.setAttribute('aria-label', `${item.name} 수량`)
    quantity.addEventListener('change', () => changeQuantity(item, quantity.value))

    li.append(name, quantity)
    return li
  }))
  document.querySelector('#count').textContent = count
  document.querySelector('#total').textContent = `${total}원`
}
