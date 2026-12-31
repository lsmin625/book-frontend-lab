# 10-ontable 종합 실습

> **여기서 실습을 시작하지 않는다.** 이 폴더는 자료를 받는 곳이다. 실습은 이 저장소 밖에 만든 **내 프로젝트 폴더**(`ontable`)에서 하고, `provided/`의 두 가지만 복사해 간다.

골목 식당의 테이블 주문 서비스 **OnTables**의 프론트엔드를 처음부터 직접 만든다. 코드는 주지 않는다. 요구사항 · 기술 선택 · 진행 순서는 AI Agent와 함께 직접 정한다.

| 폴더 | 내용 | 쓰는 방법 |
|---|---|---|
| `provided/openapi.yaml` | 백엔드 개발자가 전달한 API 명세(OpenAPI 3.1) | 내 프로젝트의 `docs/`로 **복사** |
| `provided/screens/` | 퍼블리셔가 전달한 화면 시안 - `index.html`을 브라우저로 열면 모든 화면이 보임. 표준 CSS(`ontable.css`)와 메뉴 사진(`photos/`)이 함께 있음 | 내 프로젝트의 `docs/`로 **복사** |
| `reference/requirements.md` | 요구사항의 예 - 기능마다의 요구와 완료 기준 | **복사하지 않음.** 내 요구사항을 만든 뒤에 사람이 열어 비교 |
| `reference/guide.md` | 정할 것과 진행 순서의 예, 막혔을 때의 방법 | **복사하지 않음.** 막혔을 때 사람이 열어 봄 |

`reference/`를 AI Agent에게 주면 직접 정해야 할 것까지 AI Agent가 그대로 옮겨 만든다. 정답이 아니라 예이므로, 내가 정한 것과 달라도 이유가 있으면 된다.

## 시작

1. 시연 사이트 <https://on-tables.web.app>에서 손님으로 주문하고 사장님으로 처리해 본다.
2. 이 저장소 밖에 내 프로젝트 폴더를 만든다. 책의 22장에서 만든 `ontable` 폴더가 있으면 이어서 쓴다. 새 폴더면 AI 세션 킷을 설치한다 - `classroom/templates/ai-session-kit/README.md`의 설치 1 · 2.
3. 받은 자료를 복사한다.

```bash
cd classroom/labs/10-ontable/provided
mkdir -p <내 프로젝트>/docs
cp -R openapi.yaml screens <내 프로젝트>/docs/
```

4. **내 프로젝트 폴더로 옮겨** AI Agent를 실행하고, 요구사항부터 함께 만든다.
