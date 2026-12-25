// 담기를 누를 때마다 점 하나를 장바구니로 날린다
const center = (element) => {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2 - 10, y: box.top + box.height / 2 - 10 }
}

document.querySelector('#add').addEventListener('click', (event) => {
  const from = center(event.currentTarget)
  const to = center(document.querySelector('#cart'))
  const dot = document.createElement('span')
  dot.className = 'dot'
  dot.style.setProperty('--from-x', `${from.x}px`)
  dot.style.setProperty('--from-y', `${from.y}px`)
  dot.style.setProperty('--to-x', `${to.x}px`)
  dot.style.setProperty('--to-y', `${to.y}px`)
  dot.addEventListener('animationend', () => dot.remove())
  document.body.append(dot)
})
