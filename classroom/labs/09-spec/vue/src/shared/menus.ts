// 골목분식(가게 번호 101)의 메뉴 - OnTables 예제 세계관의 메뉴 데이터
export const store = { id: 101, name: '골목분식' }

export type Menu = { id: number; name: string; price: number; photo: string }

export const menus: Menu[] = [
  { id: 1, name: '떡볶이', price: 5000, photo: '/photos/tteokbokki.svg' },
  { id: 2, name: '김밥', price: 4000, photo: '/photos/gimbap.svg' },
  { id: 3, name: '어묵', price: 3000, photo: '/photos/eomuk.svg' },
]

// 금액 표시 (Part 4 표준 내장 기능 절의 Intl)
const formatter = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })

export function formatPrice(price: number) {
  return formatter.format(price)
}
