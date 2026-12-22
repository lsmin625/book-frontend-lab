import { expect, test } from 'vitest'
import { menus } from '../shared/menus.ts'
import { addToCart, cartCount, cartTotal, changeQuantity } from './cart.ts'

const [tteokbokki, gimbap] = menus

test('처음 담는 메뉴는 수량 1로 한 줄이 생김', () => {
  const items = addToCart([], tteokbokki!)

  expect(items).toEqual([{ name: '떡볶이', price: 5000, quantity: 1 }])
})

test('이미 담긴 메뉴를 다시 담으면 줄이 늘지 않고 수량이 늘어남', () => {
  const items = addToCart(addToCart([], tteokbokki!), tteokbokki!)

  expect(items).toEqual([{ name: '떡볶이', price: 5000, quantity: 2 }])
})

test('담은 메뉴의 수는 수량을 모두 더한 값', () => {
  const items = addToCart(addToCart(addToCart([], tteokbokki!), tteokbokki!), gimbap!)

  expect(cartCount(items)).toBe(3)
})

test('수량은 1 아래로 내려가지 않음 (D1)', () => {
  const items = changeQuantity(addToCart([], tteokbokki!), '떡볶이', -1)

  expect(items[0]!.quantity).toBe(1)
})

test('합계는 줄마다 가격 × 수량을 더한 값', () => {
  const items = changeQuantity(addToCart(addToCart([], tteokbokki!), gimbap!), '떡볶이', 1)

  expect(cartTotal(items)).toBe(14000)
})
