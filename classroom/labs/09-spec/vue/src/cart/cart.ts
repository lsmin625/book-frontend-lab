// 장바구니에 담긴 메뉴 한 줄과 담기 · 수량 · 합계
import type { Menu } from '../shared/menus.ts'

export type CartItem = { name: string; price: number; quantity: number }

// 이미 담긴 메뉴면 수량을 하나 늘리고, 처음 담는 메뉴면 한 줄을 더한 새 배열을 돌려줌
export function addToCart(items: CartItem[], menu: Menu): CartItem[] {
  if (items.some((item) => item.name === menu.name)) {
    return items.map((item) => (item.name === menu.name ? { ...item, quantity: item.quantity + 1 } : item))
  }
  return [...items, { name: menu.name, price: menu.price, quantity: 1 }]
}

// 이름이 같은 줄의 수량을 바꾼 새 배열 - 1 아래로는 내려가지 않음 (DECISIONS.md의 D1)
export function changeQuantity(items: CartItem[], name: string, delta: number): CartItem[] {
  return items.map((item) => (item.name === name ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))
}

// 담은 메뉴의 수 - 수량을 모두 더한 값
export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

// 합계 - 줄마다 가격 × 수량을 모두 더한 값
export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}
