// 골목분식 메뉴판 - 메뉴를 불러와 목록으로 표시
async function loadMenus() {
  const res = await fetch('/api/stores/101/menu')
  const menus = await res.json()
  const items = menus.map((m) => `<li${m.soldOut ? ' class="sold-out"' : ''}>${m.name.ko} ${m.price.toLocaleString('ko-KR')}원</li>`)
  document.querySelector('#menu').innerHTML = items.join('')
}

loadMenus()
