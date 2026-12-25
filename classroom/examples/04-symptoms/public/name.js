// 담기: 개수를 세고 화면에만 알린다
let count = 0
document.querySelector('.add').addEventListener('click', () => {
  count = count + 1
  document.querySelector('.toast').textContent = `장바구니에 담았습니다 - ${count}개`
})
