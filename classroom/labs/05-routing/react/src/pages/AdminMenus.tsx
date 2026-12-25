import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { formatPrice, getMenus, menuName } from '../api.ts'
import { useAuthStore } from '../stores/auth.ts'
import styles from './AdminMenus.module.css'

export default function AdminMenus() {
  const navigate = useNavigate()
  const owner = useAuthStore((state) => state.owner)
  const logout = useAuthStore((state) => state.logout)
  const { data: menus } = useQuery({ queryKey: ['menus', 101], queryFn: getMenus })

  async function leave() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <>
      <header className={styles.header}>
        <h1>{owner?.name} 메뉴 관리</h1>
        <button onClick={leave}>로그아웃</button>
      </header>
      {menus?.map((menu) => (
        <div key={menu.id} className={styles.row}>
          <span className={styles.name}>{menuName(menu)}</span>
          <span>{formatPrice(menu.price)}</span>
          <span className={menu.soldOut ? styles.state : `${styles.state} ${styles.on}`}>{menu.soldOut ? '품절' : '판매 중'}</span>
        </div>
      ))}
    </>
  )
}
