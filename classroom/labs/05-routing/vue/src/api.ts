export type Menu = { id: number; name: string; price: number; soldOut: boolean }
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
  return (await response.json()) as { token: string; owner: Owner }
}

const formatter = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })
export const formatPrice = (price: number) => formatter.format(price)
