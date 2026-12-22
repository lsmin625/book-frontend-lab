// 장바구니를 브라우저 저장소에 남기고 다시 불러옴 - 탭을 닫아도 남김 (DECISIONS.md의 D3)
import type { CartItem } from './cart.ts'

const KEY = 'ontable-cart-101'

type Store = Pick<Storage, 'getItem' | 'setItem'>

export function saveCart(items: CartItem[], store: Store = localStorage) {
  store.setItem(KEY, JSON.stringify(items))
}

export function loadCart(store: Store = localStorage): CartItem[] {
  const saved = store.getItem(KEY)
  return saved ? (JSON.parse(saved) as CartItem[]) : []
}
