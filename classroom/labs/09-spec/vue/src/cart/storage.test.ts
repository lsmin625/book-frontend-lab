import { expect, test } from 'vitest'
import { loadCart, saveCart } from './storage.ts'

function memoryStore() {
  const data = new Map<string, string>()
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => void data.set(key, value) }
}

test('저장한 장바구니를 다시 불러옴', () => {
  const store = memoryStore()
  saveCart([{ name: '떡볶이', price: 5000, quantity: 2 }], store)

  expect(loadCart(store)).toEqual([{ name: '떡볶이', price: 5000, quantity: 2 }])
})

test('저장한 적이 없으면 빈 장바구니', () => {
  expect(loadCart(memoryStore())).toEqual([])
})
