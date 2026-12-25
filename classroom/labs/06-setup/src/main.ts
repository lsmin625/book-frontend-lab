// 골목분식 메뉴판
import './style.css'
import { fetchMenus } from './api.ts'
import { add } from './cart.ts'

const list = document.querySelector('#menus')!
const won = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })

async function draw() {
  try {
    const menus = await fetchMenus()
    list.replaceChildren(...menus.map((menu) => {
      const li = document.createElement('li')
      const name = document.createElement('span')
      name.textContent = `${menu.name.ko} ${won.format(menu.price)}`
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = '담기'
      button.addEventListener('click', () => add(menu))
      li.append(name, button)
      return li
    }))
  } catch (error) {
    console.error('메뉴를 불러오지 못함:', error)
    list.textContent = '메뉴를 불러오지 못했습니다'
  }
}

draw()
