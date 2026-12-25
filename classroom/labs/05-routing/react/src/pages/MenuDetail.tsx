import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { formatPrice, getMenu, menuName } from '../api.ts'
import { useCartStore } from '../stores/cart.ts'
import styles from './MenuDetail.module.css'

export default function MenuDetail() {
  const menuId = Number(useParams().menuId)
  const add = useCartStore((state) => state.add)
  const { data: menu, isPending } = useQuery({ queryKey: ['menu', 101, menuId], queryFn: () => getMenu(menuId) })

  return (
    <>
      {isPending ? (
        <p className="empty">메뉴를 불러오는 중…</p>
      ) : (
        menu && (
          <section className={styles.detail}>
            <h2 className={styles.name}>{menuName(menu)}</h2>
            <p className={styles.price}>{formatPrice(menu.price)}</p>
            {menu.soldOut ? (
              <p className={styles.state}>품절</p>
            ) : (
              <button className={styles.add} onClick={() => add(menu.id)}>
                담기
              </button>
            )}
          </section>
        )
      )}
      <p className="note">
        <Link to="/stores/101/menu">메뉴판으로</Link>
      </p>
    </>
  )
}
