# 주문을 보내는 장바구니 (09-spec)

책의 23장 "AI Agent와 화면 완성하기"의 실습이다. 사용자 이야기에서 필요한 화면을 찾고, 프로토타입으로 시안을 고르고, 실제 화면으로 만든 뒤 Playwright로 테스트한다.

같은 앱을 Vue와 React로 만든 프로젝트가 하나씩 있다. 고른 프레임워크의 폴더에서 진행한다.

| 폴더 | 프레임워크 | 주소 |
|---|---|---|
| `vue/` | Vue 3.5 · Vite 8 · TypeScript · Vitest 5 · ESLint · Playwright | http://localhost:5206 |
| `react/` | React 19 · Vite 8 · TypeScript · Vitest 5 · oxlint · Playwright | http://localhost:5207 |

개발 서버를 켜면 목업 주문 API(`POST /api/stores/101/orders`)가 함께 켜진다(`vite.config.ts`). 응답의 모양은 `docs/api.md`를 따르고, **어묵은 메뉴판을 연 뒤에 품절된 메뉴**라서 담아 주문하면 409 `SOLD_OUT`이 온다.

## 상황

- 사장님의 요청: "손님이 장바구니에서 주문 누르면 주방으로 바로 가게 해 주세요. 그새 품절된 거 담았으면 알려 주고요."
- 장바구니(담기 · 수량 · 합계 · 새로 고침 뒤 유지)는 끝났고, 기록(`AGENTS.md` · `PROGRESS.md` · `DECISIONS.md` · `HISTORY.md`)은 정리되어 있다. 진행 기록의 다음 할 일 1번이 주문 보내기다.
- `specs/order-send/requirements.md`에는 사장님의 요청과 사용자 이야기만 있다.
- 이 장바구니는 주문을 보내는 중에도 메뉴를 담을 수 있다.

## 진행

1. 고른 프레임워크의 폴더로 이동해 설치한다. 테스트에 쓸 브라우저는 처음 한 번만 받는다.

   ```bash
   cd classroom/labs/09-spec/vue      # React를 고른 사람은 09-spec/react
   npm ci
   npx playwright install chromium    # WSL과 Linux는 npx playwright install --with-deps chromium
   npm run dev
   ```

2. Claude Code를 쓰면 연결 파일을 세션 킷에서 복사한다. Kiro는 `classroom/templates/ai-session-kit/README.md`의 설치 2번을 따르고, Codex는 복사할 파일이 없다.

   ```bash
   cp ../../../templates/ai-session-kit/CLAUDE.template.md CLAUDE.md
   ```

3. **이야기**: 새 터미널을 열어 같은 폴더에서 AI Agent를 실행한다. 손님이 "주문하기"를 누른 뒤에 겪을 일을 질문으로 받고 답해, `specs/order-send/requirements.md`의 빈 구역과 완료 기준을 채운다.
4. **프로토타입**: 서버에 연결하지 않은 시안 둘을 `prototype/`에 만들게 하고, 상태마다 비교해 하나를 고른다.
5. **구현**: 고른 시안을 실제 화면으로 만들게 한다. 이미 있는 컴포넌트를 쓰고, 응답은 `docs/api.md`를 따르게 한다.
6. **테스트**: 완료 기준마다 Playwright 테스트를 쓰게 하고 `npm run test:e2e`로 실행한다. 테스트의 예는 `e2e/cart.spec.ts`다.
7. 실패한 테스트는 원인을 먼저 묻고 고치게 한다. 직접 어묵을 담아 주문해 보고 커밋한다.

AI Agent가 화면을 직접 열어 보게 하려면 `mcp-examples/`의 설정을 자기 도구의 자리로 복사한다(`mcp-examples/README.md`).

## 검증 포인트

- 보내는 중 · 접수됨 · 품절 · 응답 없음의 화면이 프로토타입에 모두 있다
- 떡볶이를 담아 주문하면 응답의 `id`가 주문 번호로 표시된다
- 어묵을 담아 주문하면 서버의 안내 문구가 보이고 장바구니가 그대로 남는다
- 두 번 눌러도 요청은 한 번이고, 보내는 중에 담은 메뉴는 접수된 뒤에도 남고, 응답이 없으면 안내가 나온다
- `npm run check`와 `npm run test:e2e`가 통과한다

## 처음으로 되돌리기

실습을 다시 하려면 이 폴더의 변경을 되돌리고, 브라우저에 남은 장바구니를 지운다 (개발자 도구의 Application 탭 → Local storage → `ontable-cart-101` 삭제).

```bash
git restore .
git clean -fd .    # AI Agent가 새로 만든 파일과 복사한 연결 파일까지 지운다 - 먼저 git status로 확인
```
