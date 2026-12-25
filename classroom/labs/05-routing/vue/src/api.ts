export type Menu = { id: number; name: { ko: string; en: string }; price: number; soldOut: boolean }
export type Owner = { id: string; name: string }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, init)
  return response.json()
}

export function getMenus() {
  return request<Menu[]>('/stores/101/menus')
}

export function getMenu(menuId: number) {
  return request<Menu>(`/stores/101/menus/${menuId}`)
}

export async function postLogin(id: string, password: string) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, password }),
  })
  if (!response.ok) return null
  return ((await response.json()) as { owner: Owner }).owner
}

// 세션 쿠키는 스크립트가 읽을 수 없으므로 로그인한 사람은 서버에 묻는다
export async function getMe() {
  const { owner } = await request<{ owner: Owner | null }>('/auth/me')
  return owner
}

export function postLogout() {
  return fetch('/api/auth/logout', { method: 'POST' })
}

// 화면은 한국어 이름만 쓴다
export const menuName = (menu: Menu) => menu.name?.ko

const formatter = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })
export const formatPrice = (price: number) => formatter.format(price)
