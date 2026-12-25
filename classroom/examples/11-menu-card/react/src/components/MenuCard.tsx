import { useState } from 'react'
import { formatPrice, type Menu } from '../menus.ts'

type Props = { menu: Menu }

export default function MenuCard({ menu }: Props) {
  const [quantity, setQuantity] = useState(0)
  const subtotal = menu.price * quantity

  function increase() {
    setQuantity(quantity + 1)
  }
  function decrease() {
    if (quantity > 0) setQuantity(quantity - 1)
  }

  return (
    <section className="card">
      <b className="name">
        {menu.name.ko}
        <small>{formatPrice(menu.price)}</small>
      </b>
      <button aria-label={`${menu.name.ko} 빼기`} onClick={decrease}>
        −
      </button>
      <output>{quantity}</output>
      <button aria-label={`${menu.name.ko} 더하기`} onClick={increase}>
        +
      </button>
      <span className="subtotal">소계 {formatPrice(subtotal)}</span>
    </section>
  )
}
