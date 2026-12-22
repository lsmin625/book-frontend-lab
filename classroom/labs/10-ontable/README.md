# 10-ontable 종합 실습

골목 식당의 테이블 주문 서비스 **OnTables**의 프론트엔드를 직접 구현한다.
이 폴더는 **서비스가 무엇인지**만 정한다. 어떻게 만들지는 AI Agent부터 프레임워크 · 목업 서버 · 테스트 · 배포하는 곳까지 모두 스스로 고른다.
코드는 주지 않는다. 아래 제공물을 바탕으로 프로젝트를 만들고, 목업 서버부터 배포까지 끝낸다.

| 파일 | 내용 |
|---|---|
| `requirements.md` | 요구사항 - 서비스 개요 · 화면과 주소 · 기능(손님 C-1 ~ C-6 · 사장님 A-1 ~ A-3) · 선택 과제(S-1 ~ S-4) · 비기능(N-1 ~ N-12) · 목업 서버 요구사항 · 제출물, 기능마다 완료 기준 |
| `screens/` | 화면 시안 - `index.html`을 브라우저로 열면 손님 화면 넷 · 사장님 화면 셋 · 상태마다의 모습(`states.html`)을 한눈에 봄 |
| `screens/ontable.css` | 표준 CSS - 디자인 토큰과 공통 부품(`ot-` 클래스), 시안이 이 파일 하나로 그려짐 |
| `screens/photos/` | 메뉴 사진 (그려서 만든 SVG) |
| `openapi.yaml` | API 명세 (OpenAPI 3.1) - 목업 서버를 이 명세로 직접 만듦 |
| `guide.md` | 정할 것과 진행 순서 - 기술 선택의 질문 · 진행 순서 · 기능 하나의 반복 · 막혔을 때 |

## 시작

1. `screens/index.html`을 브라우저로 열어 만들 서비스를 본다.
2. `requirements.md`를 읽는다.
3. `guide.md` 1장의 질문에 답하며 기술을 고른다.
4. 고른 기술로 이 저장소 밖의 내 폴더에 프로젝트를 만들고, 제공물을 프로젝트의 `docs/`에 복사한다.

```bash
cp -R requirements.md openapi.yaml guide.md screens <내 프로젝트>/docs/
```

5. AI 세션 킷을 설치한다 - `classroom/templates/ai-session-kit/README.md`의 설치 1 · 2.

그 뒤는 `guide.md` 2장의 진행 순서를 따른다.
