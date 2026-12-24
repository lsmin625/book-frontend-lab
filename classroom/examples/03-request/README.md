# 웹 페이지가 열리는 과정 (3장 예제)

이 폴더에서 서버를 켠다. 설치할 것은 없다(Node 20.11 이상). 끌 때는 Ctrl + C를 누른다.

```bash
node server.mjs
```

| 주소 | 장면 |
|---|---|
| <http://localhost:3000/stores/101/menu?table=3> | 정상 메뉴판. `table` · `lang` · 가게 번호를 바꿔 본다 |
| <http://localhost:3000/slow-script.html> | 스크립트가 3초 늦게 와서 그동안 빈 화면 |
| <http://localhost:3000/late-photo.html> | 사진이 2초 늦게 와서 버튼이 밀림 |
| <http://localhost:3000/add.html> | "순대 담기"를 누르면 Console에 오류 |

아래 세 장면은 책에서 AI Agent에게 고치게 하는 재료라 일부러 문제를 남겨 두었다.
