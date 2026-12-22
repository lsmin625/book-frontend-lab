// 주문: 장바구니를 서버로 보냄
import { cart, clearCart } from './cart.js'

export async function order() {
  const message = document.querySelector('#message')
  if (cart.items.length === 0) {
    message.textContent = '장바구니가 비어 있습니다'
    return
  }
  const response = await fetch('/api/stores/101/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ table: 3, items: cart.items.map((item) => ({ menuId: item.menuId, quantity: item.quantity })) }),
  })
  await response.json()
  clearCart()
  message.textContent = '주문 완료'
}
