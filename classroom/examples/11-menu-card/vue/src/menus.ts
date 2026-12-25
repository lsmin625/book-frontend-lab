export type Menu = { id: number; name: { ko: string; en: string }; price: number }

// 서버 없이 화면만 보는 예제라 메뉴를 여기에 적어 둔다
export const menus: Menu[] = [
  { id: 1, name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000 },
  { id: 2, name: { ko: '김밥', en: 'Gimbap' }, price: 4000 },
  { id: 3, name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000 },
]

const formatter = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })
export const formatPrice = (price: number) => formatter.format(price)
