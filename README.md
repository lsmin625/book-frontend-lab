# AI로 구현하는 프론트엔드 애플리케이션 - 실습 저장소

책 《AI Agent로 구현하는 프론트엔드》의 실습 저장소입니다. 실습 폴더와 환경 점검 스크립트, AI Agent와 세션을 이어 가는 기록의 템플릿이 들어 있습니다.

실습은 상황을 읽고 **지시문을 직접 써서 AI Agent에게 맡긴 뒤 결과를 확인**하는 방식입니다. AI Agent는 Claude Code · Codex · Kiro 가운데 하나를 사용합니다.

## 시작하기

1. 책의 부록 A "실습 환경 준비"를 따라 실습 환경을 준비합니다 (Node.js · Git · 편집기 · AI Agent).
2. 이 저장소를 받고 원본과의 연결을 끊습니다.

   ```bash
   git clone https://github.com/lsmin625/book-frontend-lab.git frontend-lab
   cd frontend-lab
   git remote remove origin
   ```

3. 환경을 점검합니다.

   ```bash
   node classroom/check-env.mjs
   ```

4. 실습마다 그 폴더의 `README.md`를 읽고 진행합니다. AI Agent는 실습 폴더 안에서 실행합니다.

## 폴더

| 경로 | 내용 |
|---|---|
| `classroom/SETUP.md` | 실습 환경 구성 가이드 |
| `classroom/check-env.mjs` | 환경 점검 스크립트 |
| `classroom/labs/` | 실습 폴더 - 실습마다 하나 |
| `classroom/examples/` | 책의 본문에서 따라 하는 예제 - 폴더 번호는 예제를 처음 여는 책의 장 |
| `classroom/templates/ai-session-kit/` | 세션 진행 관리 킷 - 요구사항 · 아키텍처 문서 · 지침 파일 · 진행 기록 · 결정 기록 · 작업 이력 · 명세의 템플릿 |

## 실습

| 폴더 | 실습 | Part |
|---|---|---|
| [`00-introduction`](classroom/labs/00-introduction) | 첫 웹 페이지 지시 | 0 오리엔테이션 |
| [`01-diagnosis`](classroom/labs/01-diagnosis) | 빈 메뉴판 진단과 재지시 | 1 브라우저와 웹 |
| [`02-layout`](classroom/labs/02-layout) | 내 모니터에서만 맞는 메뉴판 | 3 HTML · CSS |
| [`03-vanilla`](classroom/labs/03-vanilla) | 한 번만 맞는 장바구니 | 4 JavaScript |
| [`04-contract`](classroom/labs/04-contract) | 명세와 어긋난 주문 화면 | 2 프론트엔드와 백엔드 |
| [`05-routing`](classroom/labs/05-routing) | 눌러서 갈 때만 멀쩡한 주문 앱 (`vue` · `react`) | 6 프레임워크 핵심 개념 |
| [`06-setup`](classroom/labs/06-setup) | 개발 서버에서만 되는 프로젝트 | 5 프론트엔드 구현 방식 |
| [`07-components`](classroom/labs/07-components) | 이름 없이 적힌 사장님의 메모 (`vue` · `react`) | 8 UI 컴포넌트와 인터랙션 |
| [`08-ssr`](classroom/labs/08-ssr) | 화면에서는 멀쩡한 메뉴판 (`nuxt` · `next`) | 7 프레임워크 실전 |
| [`09-spec`](classroom/labs/09-spec) | 주문을 보내는 장바구니 (`vue` · `react`) | 9 AI Agent와 협업하기 |
| [`10-ontable`](classroom/labs/10-ontable) | 종합 실습 - 화면 시안과 API 명세, API 서버를 받아 내 프로젝트에서 요구사항부터 구현(이 폴더에서는 API 서버만 실행) | 10 종합 실습 |

- 폴더 이름 앞의 번호는 책 《AI Agent로 구현하는 프론트엔드》에서 실습이 나오는 순서입니다. 강의의 Part는 표의 마지막 칸으로 찾습니다.
- Part 6 이후의 실습은 Vue와 React(Part 7은 Nuxt와 Next.js) 가운데 고른 쪽 폴더에서만 `npm ci`를 실행합니다.
- 실습을 처음 상태로 되돌리는 방법은 실습 폴더마다의 `README.md`에 있습니다.

## 예제 서비스

실습의 장면은 모두 골목 식당의 테이블 주문 서비스 **OnTables**(온테이블)입니다. 손님은 테이블의 QR 코드로 주문하고 사장님은 주문 보드에서 주문을 처리합니다. 종합 실습 `10-ontable`에서 이 서비스의 프론트엔드를 처음부터 만듭니다.

- 시연 사이트: <https://on-tables.web.app> - 서비스를 직접 사용해 볼 수 있습니다.
- 시연 사이트의 화면은 실습 폴더와 교재의 예시 화면과 일치하지 않습니다. 실습의 화면은 개념을 설명하려고 따로 만든 것이고, 종합 실습의 기준은 `10-ontable/provided`의 화면 시안과 API 명세, 그리고 직접 만든 요구사항입니다.

## 라이선스

Copyright (c) 2026 이상민

| 대상 | 라이선스 |
|---|---|
| 실습 코드 · 세션 킷의 템플릿 · 화면 시안과 표준 CSS · 메뉴 그림 · API 명세 · 점검 스크립트 | [MIT](LICENSE) - 자기 프로젝트에 자유롭게 가져다 쓸 수 있습니다. |
| 설명 문서 - 이 `README.md` · `classroom/SETUP.md` · 실습 폴더 첫머리의 `README.md` · `10-ontable/reference`의 `requirements.md`와 `guide.md` | [CC BY-NC-SA 4.0](LICENSE-docs.md) - 출처를 밝히고 비영리로 쓸 수 있으며, 고쳐서 배포할 때는 같은 조건으로 밝히면 됩니다. |
