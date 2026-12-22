import { formatPrice } from '../shared/menus.ts'
import { cartCount, cartTotal, type CartItem } from './cart.ts'

type Props = { items: CartItem[]; onChange: (name: string, delta: number) => void }

export default function CartPanel({ items, onChange }: Props) {
  return (
    <>
      <h2 className="section-title">장바구니</h2>
      {items.length === 0 ? (
        <p className="empty">담은 메뉴가 없습니다</p>
      ) : (
        <ul className="cart">
          {items.map((item) => (
            <li key={item.name}>
              <span className="name">{item.name}</span>
              <button type="button" aria-label={`${item.name} 하나 빼기`} onClick={() => onChange(item.name, -1)}>
                −
              </button>
              <output>{item.quantity}</output>
              <button type="button" aria-label={`${item.name} 하나 더`} onClick={() => onChange(item.name, 1)}>
                +
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="cart-bar">
        장바구니 {cartCount(items)}개 · 합계 {formatPrice(cartTotal(items))}
      </p>
    </>
  )
}
