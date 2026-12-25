import AppHeader from './components/AppHeader.tsx'
import CartBar from './components/CartBar.tsx'
import MenuCard from './components/MenuCard.tsx'
import { menus } from './menus.ts'

export default function App() {
  return (
    <>
      <AppHeader />
      {menus.map((menu) => (
        <MenuCard key={menu.id} menu={menu} />
      ))}
      <CartBar count={0} total={0} />
    </>
  )
}
