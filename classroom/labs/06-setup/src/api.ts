// 메뉴 API 호출
import querystring from 'querystring'

const API = 'http://localhost:3000'

export interface Menu {
  id: number
  name: { ko: string; en: string }
  price: number
}

export async function fetchMenus(): Promise<Menu[]> {
  const query = querystring.stringify({ lang: 'ko' })
  const response = await fetch(`${API}/api/stores/101/menus?${query}`)
  if (!response.ok) throw new Error(`메뉴 응답 ${response.status}`)
  return response.json()
}
