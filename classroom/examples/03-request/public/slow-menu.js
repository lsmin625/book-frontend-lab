// 서버가 이 파일을 일부러 3초 늦게 보낸다. 문서를 다 읽은 뒤에 메뉴를 넣는다
function showMenu() {
  document.querySelector('#menu').innerHTML =
    '<li><span>떡볶이</span><span>5,000원</span></li><li><span>김밥</span><span>4,000원</span></li>'
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showMenu)
else showMenu()
