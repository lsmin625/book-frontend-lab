# 주문을 보내는 장바구니 (09-spec)

이 폴더에서 Part 9의 명세와 지시 · 결과의 검증 절의 실습을 진행한다. 결과물은 사람이 쓴 주문 보내기의 명세(`specs/order-send/requirements.md`)와, 그 명세로 AI Agent가 쓰고 사람이 점검한 설계 초안 · 작업 목록이다. 코드는 선택 단계에서만 쓴다.

같은 앱을 Vue와 React로 만든 프로젝트가 하나씩 있다. 고른 프레임워크의 폴더에서 진행한다.

| 폴더 | 프레임워크 | 주소 |
|---|---|---|
| `vue/` | Vue 3.5 · Vite 8 · TypeScript · Vitest 5 · ESLint | http://localhost:5206 |
| `react/` | React 19 · Vite 8 · TypeScript · Vitest 5 · oxlint | http://localhost:5207 |

개발 서버를 켜면 목업 주문 API(`POST /api/stores/101/orders`)가 함께 켜진다(`vite.config.ts`). 응답의 모양은 `docs/api.md`를 따르고, **어묵은 메뉴판을 연 뒤에 품절된 메뉴**라서 담아 주문하면 409 `SOLD_OUT`이 온다.

## 상황

- 사장님의 요청: "손님이 장바구니에서 주문 누르면 주방으로 바로 가게 해 주세요. 그새 품절된 거 담았으면 알려 주고요."
- 장바구니(담기 · 수량 · 합계 · 새로 고침 뒤 유지)는 끝났고, 기록(`AGENTS.md` · `PROGRESS.md` · `DECISIONS.md` · `HISTORY.md`)은 정리되어 있다. 진행 기록의 다음 할 일 1번이 주문 보내기다.
- `specs/order-send/requirements.md`에는 사장님의 요청과 사용자 이야기만 있다.
- 제약: 명세는 사람이 쓴다. AI Agent에게는 빈칸 찾기와 계획까지만 시키고, 계획을 승인하기 전에는 코드를 쓰지 않게 한다.

## 질문

명세에 무엇을 적고, AI Agent의 계획에서 무엇을 점검할까?

## 진행

1. 앞 절의 개발 서버가 켜져 있으면 끈다(Ctrl+C).
2. 고른 프레임워크의 폴더로 이동해 설치하고 개발 서버를 켠다. 떡볶이 · 어묵을 담아 본다.

   ```bash
   cd classroom/labs/09-spec/vue      # React를 고른 사람은 09-spec/react
   npm ci
   npm run dev
   ```

3. 자기 도구의 연결 파일을 세션 킷에서 복사한다 (`classroom/templates/ai-session-kit/README.md`의 설치 2번 - Codex는 복사할 파일이 없다).

   ```bash
   cp ../../../templates/ai-session-kit/CLAUDE.template.md CLAUDE.md          # Claude Code
   ```

4. `specs/order-send/requirements.md`의 빈 구역(범위 밖 · 화면과 데이터 · 상태 · 예외 상황 · 접근성 · 완료 기준)을 직접 채운다. 틀의 설명은 `specs/_template/requirements.md`, 응답의 모양은 `docs/api.md`에 있다.
5. 새 터미널을 열어 같은 폴더에서 자신의 AI Agent를 실행하고, 파일을 고치지 않게 한 채 **빈칸 찾기**를 지시한다. 돌아온 질문을 사람이 정할 것(범위 · 손님이 보는 것 → 명세 · 결정 기록)과 설계로 넘길 것으로 나눠 반영한다.
6. 명세가 끝났다고 알리고 **설계 초안**(`design.md`)과 **작업 목록**(`tasks.md`)만 쓰게 한다 - 코드는 아직 쓰지 않게 한다.
7. 받은 계획을 리뷰 체크리스트로 점검한다: 명세의 완료 기준이 작업 · 확인 방법으로 모두 옮겨졌는가, 실패 경로(품절 · 보내지 못함 · 두 번 누르기)가 있는가, 새 패키지 · 범위 밖의 일이 끼었는가, 서버의 일(합계 · 품절 판정)을 화면이 다시 하려 하지 않는가.
8. 어긋난 곳을 고치게 하는 지시문을 직접 써서 계획을 다듬게 한다.

## 선택 단계: 작업 하나를 끝까지

계획을 승인한 뒤 시간이 남으면, 작업 목록의 첫 작업부터 주문 보내기를 끝까지 만들게 한다. 어묵을 담아 주문하는 장면을 AI Agent가 직접 화면에서 확인하게 하려면 `mcp-examples/`의 설정을 자기 도구의 자리로 복사한다 (`mcp-examples/README.md`). 연결이 어려우면 DevTools의 Network 탭에서 직접 확인한다.

## 검증 포인트

- `requirements.md`의 상태 · 예외 상황 · 접근성 · 완료 기준이 채워졌고, 완료 기준이 사람이 확인할 수 있는 문장(WHEN … THEN …)이다
- 빈칸 찾기에서 사람이 정한 답이 명세나 `DECISIONS.md`(정한 사람: 사람 지정)에 들어 있다
- `design.md` · `tasks.md`가 있고, 작업마다 확인 방법이 붙어 있다 - 완료 기준 한 줄마다 그것을 확인하는 작업이 있다
- 계획을 승인하기 전에는 `src/`에 변경이 없다 (`git status`)
- 선택 단계를 했다면: 어묵을 담아 주문하면 서버의 안내 문구가 보이고 장바구니가 그대로 남으며, `npm run check`가 통과한다

## 처음으로 되돌리기

실습을 다시 하려면 이 폴더의 변경을 되돌리고, 브라우저에 남은 장바구니를 지운다 (DevTools의 Application 탭 → Local storage → `ontable-cart-101` 삭제).

```bash
git restore .
git clean -fd .    # AI Agent가 새로 만든 파일(design.md · tasks.md)과 복사한 연결 파일까지 지운다 - 먼저 git status로 확인
```
