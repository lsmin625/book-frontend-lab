import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { formatPrice, getMenus, menuName } from '../api.ts'
import styles from './MenuBoard.module.css'

export default function MenuBoard() {
  const { data: menus, isPending, isError } = useQuery({ queryKey: ['menus', 101], queryFn: getMenus })

  if (isPending) return <p className="empty">메뉴를 불러오는 중…</p>
  if (isError) return <p className="empty">메뉴를 불러오지 못했습니다</p>

  return (
    <>
      {menus.map((menu) => (
        <Link key={menu.id} className={styles.card} to={`/stores/101/menu/${menu.id}`}>
          <span className={styles.name}>{menuName(menu)}</span>
          <span className={styles.price}>{formatPrice(menu.price)}</span>
          {menu.soldOut && <span className={styles.state}>품절</span>}
        </Link>
      ))}
    </>
  )
}
