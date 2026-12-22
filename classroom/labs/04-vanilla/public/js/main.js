// 골목분식 메뉴판 - 시작 파일
import { loadMenus, drawMenus } from './menu.js'
import { addToCart, restoreCart, drawCart } from './cart.js'
import { order } from './order.js'

const menus = await loadMenus()
drawMenus(menus, 'snack')

// 분류 탭: 누른 분류의 메뉴를 다시 그림
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((other) => other.setAttribute('aria-pressed', String(other === tab)))
    drawMenus(menus, tab.dataset.category)
  })
})

// 담기: 메뉴의 버튼을 누르면 장바구니에 담음
document.querySelectorAll('.add').forEach((button) => {
  button.addEventListener('click', () => {
    const menu = menus.find((item) => item.id === Number(button.dataset.id))
    addToCart(menu)
  })
})

document.querySelector('#order').addEventListener('click', order)

restoreCart()
drawCart()
