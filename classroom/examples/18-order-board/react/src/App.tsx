import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { columns, getOrders, patchOrder } from './api.ts'

export default function App() {
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const { data: orders } = useQuery({ queryKey: ['orders', 101], queryFn: getOrders })
  const { mutate, isPending, variables } = useMutation({
    mutationFn: patchOrder,
    onMutate: () => setNotice(''),
    onError: (error, { id }) => setNotice(`${id}번: ${error.message}`),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['orders', 101] }),
  })
  const isChanging = (id: number) => isPending && variables.id === id

  return (
    <>
      <h1>골목분식 · 주문 보드</h1>
      {notice && (
        <p className="notice" role="status">
          ⚠ {notice}
        </p>
      )}
      <main className="board">
        {columns.map(({ status, title, action }) => (
          <section key={status} className="column">
            <h2>{title}</h2>
            {orders
              ?.filter((order) => order.status === status)
              .map((order) => (
                <article key={order.id} className="card">
                  <b>{order.id}번</b> {order.table}번 테이블
                  {order.items.map((item) => (
                    <p key={item.menuId}>
                      {item.name.ko} {item.qty}
                    </p>
                  ))}
                  {action && (
                    <button disabled={isPending} onClick={() => mutate({ id: order.id, status: action.to })}>
                      {isChanging(order.id) ? '바꾸는 중…' : action.label}
                    </button>
                  )}
                </article>
              ))}
          </section>
        ))}
      </main>
    </>
  )
}
