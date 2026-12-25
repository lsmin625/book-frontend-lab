// 느린 휴대폰의 바쁜 화면을 흉내 낸다 - 고치지 않는다
// 담기를 누른 뒤 1초 동안, 0.12초 일하고 잠깐 쉬기를 되풀이한다
let until = 0
let working = false

function work() {
  const end = performance.now() + 120
  while (performance.now() < end);
  if (performance.now() < until) setTimeout(work, 20)
  else working = false
}

document.querySelector('#add').addEventListener('click', () => {
  until = performance.now() + 1000
  if (working) return
  working = true
  setTimeout(work, 50)
})
