// 메뉴: 서버에서 받아 와 분류별로 그림
export async function loadMenus() {
  const response = await fetch('/api/stores/101/menus')
  return response.json()
}

export function drawMenus(menus, category) {
  const list = document.querySelector('#menus')
  list.replaceChildren(...menus.filter((menu) => menu.category === category).map((menu) => {
    const li = document.createElement('li')
    if (menu.soldOut) li.className = 'soldout'

    const name = document.createElement('span')
    name.className = 'name'
    name.textContent = menu.name.ko

    const price = document.createElement('span')
    price.textContent = `${menu.price}원`

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'add'
    button.dataset.id = menu.id
    button.textContent = menu.soldOut ? '품절' : '담기'
    button.disabled = menu.soldOut

    li.append(name, price, button)
    return li
  }))
}
