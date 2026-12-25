# 컴포넌트로 나눈 메뉴판 (11장 예제)

같은 화면을 Vue와 React로 만든 프로젝트가 하나씩 있다. 고른 프레임워크의 폴더에서 설치하고 개발 서버를 켠다(Node 24). 끌 때는 Ctrl + C를 누른다.

```bash
cd vue      # React를 고른 사람은 react
npm ci
npm run dev
```

| 폴더 | 주소 |
|---|---|
| `vue/` | http://localhost:5173 |
| `react/` | http://localhost:5174 |

`App` 안에 `AppHeader`, `MenuCard` 셋, `CartBar`가 있다. 수량은 `MenuCard`마다 따로 있다.

- 떡볶이의 "+"를 두 번 누르면 카드의 수량은 2, 소계는 ₩10,000이다.
- 장바구니 바는 "0개 · 합계 ₩0" 그대로다. 책에서 AI Agent에게 고치게 하는 재료라 일부러 남겨 둔 문제다.

처음 상태로 되돌리려면 이 폴더에서 `git checkout -- .`를 실행한다.
