// 실습용 목업 API를 부르는 함수 - 주소와 응답의 모양은 README의 표
export interface Menu {
  id: number
  category: 'snack' | 'drinks'
  name: string
  price: number
  soldOut: boolean
}

const base = '/api/stores/101/menus'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(base + path, init)
  if (!response.ok) throw new Error((await response.json()).message)
  return response.json()
}

export const fetchMenus = () => request<Menu[]>('')

export const updateSoldOut = (id: number, soldOut: boolean) =>
  request<Menu>(`/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ soldOut }),
  })

export const deleteMenu = (id: number) => request<{ ok: true }>(`/${id}`, { method: 'DELETE' })
