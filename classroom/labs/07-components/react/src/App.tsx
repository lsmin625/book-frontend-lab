import { useEffect, useState } from 'react'
import { deleteMenu, fetchMenus, updateSoldOut, type Menu } from './api.ts'

const categories = [
  { id: 'snack', name: '분식' },
  { id: 'drinks', name: '음료' },
]

export default function App() {
  // 서버에 저장된 메뉴 - 손님의 메뉴판 미리보기는 이 값으로 그린다
  const [menus, setMenus] = useState<Menu[]>([])
  // 저장하기 전의 품절 표시
  const [draft, setDraft] = useState<Record<number, boolean>>({})
  const [keyword, setKeyword] = useState('')
  const [opened, setOpened] = useState<Record<string, boolean>>({ snack: true })
  const [deleting, setDeleting] = useState<Menu | null>(null)
  const [message, setMessage] = useState('')

  async function load() {
    const list = await fetchMenus()
    setMenus(list)
    setDraft(Object.fromEntries(list.map((menu) => [menu.id, menu.soldOut])))
  }
  useEffect(() => {
    load()
  }, [])

  const found = menus.filter((menu) => menu.name.includes(keyword.trim()))
  const menusOf = (category: string) => found.filter((menu) => menu.category === category)
  const changed = menus.filter((menu) => draft[menu.id] !== menu.soldOut)

  async function save() {
    for (const menu of changed) await updateSoldOut(menu.id, draft[menu.id])
    await load()
    setMessage('저장했습니다')
    setTimeout(() => setMessage(''), 2000)
  }

  async function remove() {
    if (!deleting) return
    await deleteMenu(deleting.id)
    setDeleting(null)
    await load()
  }

  return (
    <>
      <header className="top">
        <b>골목분식</b>
        <span>메뉴 관리</span>
      </header>
      <main className="layout">
        <section>
          <h1>메뉴 관리</h1>
          <input
            className="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="메뉴 이름으로 찾기"
            aria-label="메뉴 이름으로 찾기"
          />
          <div className="list">
            {categories.map(
              (category) =>
                menusOf(category.id).length > 0 && (
                  <div key={category.id} className="category">
                    <div
                      className="category-head"
                      onClick={() => setOpened({ ...opened, [category.id]: !opened[category.id] })}
                    >
                      {category.name} <span>{opened[category.id] ? '▾' : '▸'}</span>
                    </div>
                    {opened[category.id] && (
                      <ul>
                        {menusOf(category.id).map((menu) => (
                          <li key={menu.id}>
                            <span>{menu.name}</span>
                            <span className="price">{menu.price.toLocaleString()}원</span>
                            <label className="soldout">
                              <input
                                type="checkbox"
                                checked={draft[menu.id] ?? false}
                                onChange={(event) => setDraft({ ...draft, [menu.id]: event.target.checked })}
                              />{' '}
                              품절
                            </label>
                            <button className="danger" onClick={() => setDeleting(menu)}>
                              삭제
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ),
            )}
          </div>
          <div className="actions">
            <span className="message">{message}</span>
            <button className="primary" disabled={changed.length === 0} onClick={save}>
              저장
            </button>
          </div>
        </section>
        <aside className="preview">
          <h2>손님의 메뉴판 미리보기</h2>
          <ul>
            {menus.map((menu) => (
              <li key={menu.id} className={menu.soldOut ? 'off' : ''}>
                <span>{menu.name}</span>
                <span>{menu.soldOut ? '품절' : menu.price.toLocaleString() + '원'}</span>
              </li>
            ))}
          </ul>
          <p className="hint">서버에 저장된 값으로 그린 화면</p>
        </aside>
      </main>
      {deleting && (
        <div className="backdrop" onClick={() => setDeleting(null)}>
          <div className="dialog" onClick={(event) => event.stopPropagation()}>
            <p>
              <b>{deleting.name}</b> 메뉴를 삭제할까요?
            </p>
            <div className="dialog-actions">
              <button onClick={() => setDeleting(null)}>취소</button>
              <button className="danger" onClick={remove}>
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
