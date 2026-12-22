# 빈 메뉴판 진단과 재지시 (01-diagnosis)

이 폴더에서 Part 1 실습을 진행한다. 결과물은 메뉴가 보이는 메뉴판(`public/` 폴더의 파일)이다.

## 상황

- 사장님의 연락: "손님들이 QR을 찍으면 메뉴판이 하얗게 나온대요."
- AI Agent가 만든 골목분식 메뉴판 페이지다. 가게 이름만 보이고 메뉴가 나오지 않는다.
- 서버의 메뉴 API(`GET /api/stores/101/menus`)는 정상이다. 고칠 곳은 화면 쪽 코드(`public/`)다.
- 제약: 코드를 직접 고치지 않고 AI Agent에게 지시한다.

## 질문

DevTools로 어느 단계에서 끊겼는지 찾고, 증상 · 증거 · 기대하는 결과를 담아 어떻게 다시 지시할까?

## 진행

1. 3000번 포트를 쓰는 다른 서버가 켜져 있으면 끈다(Ctrl+C). 실습 서버가 3000번 포트를 쓴다.
2. VS Code 터미널에서 이 폴더로 이동해 실습 서버를 켠다. 설치는 필요 없다.

   ```bash
   cd classroom/labs/01-diagnosis
   node server.mjs
   ```

3. 브라우저에서 <http://localhost:3000>을 열고 DevTools를 연다. Console · Sources · Network 탭으로 원인을 찾는다.
4. 새 터미널을 열어 같은 폴더에서 자신의 AI Agent를 실행하고, 직접 작성한 지시문을 입력한다.

   ```bash
   cd classroom/labs/01-diagnosis
   claude      # 또는 codex, kiro-cli
   ```

5. 브라우저를 새로 고침해 결과를 확인한다.

## 검증 포인트

- 메뉴 다섯 개가 가격과 함께 보이고, 품절인 순대가 구분되어 표시된다.
- Console에 빨간 오류가 없다.
- 메뉴 요청이 실패했을 때 빈 화면 대신 안내 문구가 보인다. 확인 방법은 AI Agent에게 묻는다.

## 선택 단계: 고쳤는데 화면이 그대로

1. 실습 서버를 끄고(Ctrl+C) 옵션을 붙여 다시 켠다. 스크립트 파일에 캐시 수명 1년이 붙는다.

   ```bash
   node server.mjs --long-cache
   ```

2. DevTools의 Disable cache를 끈 상태로 브라우저에서 <http://localhost:3000>을 한 번 연다.
3. AI Agent에게 작은 수정을 지시한다. 예: "품절 메뉴 이름 뒤에 (품절)을 붙여줘"
4. 새로 고침해도 화면이 그대로인지 확인하고, DevTools로 원인을 찾아 다시 지시한다.

## 파일

| 파일 | 역할 |
|---|---|
| `server.mjs` | 실습 서버: 메뉴 API와 `public/`의 화면 파일 제공 |
| `public/index.html` | 메뉴판 페이지 |
| `public/menu.js` | 메뉴를 불러와 목록으로 표시하는 스크립트 |
| `public/app.css` | 스타일 |
