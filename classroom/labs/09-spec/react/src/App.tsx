import { useEffect, useState } from 'react'
import { addToCart, changeQuantity, type CartItem } from './cart/cart.ts'
import CartPanel from './cart/CartPanel.tsx'
import { loadCart, saveCart } from './cart/storage.ts'
import MenuBoard from './menu/MenuBoard.tsx'
import { store, type Menu } from './shared/menus.ts'

export default function App() {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    saveCart(items)
  }, [items])

  function add(menu: Menu) {
    setItems(addToCart(items, menu))
  }

  function change(name: string, delta: number) {
    setItems(changeQuantity(items, name, delta))
  }

  return (
    <>
      <header className="header">
        <h1>{store.name}</h1>
        <span className="table">3번 테이블</span>
      </header>
      <MenuBoard onAdd={add} />
      <CartPanel items={items} onChange={change} />
    </>
  )
}
