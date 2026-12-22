import { formatPrice, menus, type Menu } from '../shared/menus.ts'

type Props = { onAdd: (menu: Menu) => void }

export default function MenuBoard({ onAdd }: Props) {
  return (
    <>
      <h2 className="section-title">메뉴</h2>
      {menus.map((menu) => (
        <article key={menu.id} className="card">
          <img src={menu.photo} alt="" />
          <div className="info">
            <p className="name">{menu.name}</p>
            <p className="price">{formatPrice(menu.price)}</p>
          </div>
          <button type="button" aria-label={`${menu.name} 담기`} onClick={() => onAdd(menu)}>
            담기
          </button>
        </article>
      ))}
    </>
  )
}
