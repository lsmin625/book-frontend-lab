export type Status = 'received' | 'cooking' | 'served'
export type Order = {
  id: number
  table: number
  status: Status
  items: { menuId: number; name: { ko: string; en: string }; price: number; qty: number }[]
  total: number
}

const URL = '/api/admin/stores/101/orders'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init)
  const body = await response.json()
  if (!response.ok) throw new Error(body.message)
  return body
}

export const getOrders = () => request<Order[]>(URL)

export const patchOrder = ({ id, status }: { id: number; status: Status }) =>
  request<Order>(`${URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })

export const columns: { status: Status; title: string; action?: { label: string; to: Status } }[] = [
  { status: 'received', title: '접수', action: { label: '조리 시작', to: 'cooking' } },
  { status: 'cooking', title: '조리 중', action: { label: '서빙 완료', to: 'served' } },
  { status: 'served', title: '서빙 완료' },
]
