import { Link, Outlet } from 'react-router'
import { selectCount, useCartStore } from '../stores/cart.ts'
import styles from './CustomerLayout.module.css'

export default function CustomerLayout() {
  const count = useCartStore(selectCount)

  return (
    <>
      <header className={styles.header}>
        <h1>
          <Link to="/stores/101/menu">골목분식</Link>
        </h1>
        <span className={styles.cart}>장바구니 {count}</span>
      </header>
      <Outlet />
      <p className="note">
        <Link to="/admin/login">사장님 로그인</Link>
      </p>
    </>
  )
}
