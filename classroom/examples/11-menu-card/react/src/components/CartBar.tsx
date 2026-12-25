import { formatPrice } from '../menus.ts'

type Props = { count: number; total: number }

export default function CartBar({ count, total }: Props) {
  return (
    <p className="cart-bar">
      장바구니 {count}개 · 합계 {formatPrice(total)}
    </p>
  )
}
