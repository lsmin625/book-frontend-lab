// 장바구니: 담은 메뉴와 합계
import type { Menu } from './api.ts'

const items: Menu[] = []
const won = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })

export function add(menu: Menu) {
  items.push(menu)
  const total = items.reduce((sum, item) => sum + item.cost, 0)
  document.querySelector('#count')!.textContent = String(items.length)
  document.querySelector('#total')!.textContent = won.format(total)
}
