# <기능 이름> — 설계

> 어떻게 만드는가. AI에게 초안을 받고 사람이 검토한다.

## 화면 구성

- 페이지/라우트: <예: /stores/:storeId/menu>
- 컴포넌트: <예: MenuBoardPage → CategoryTabs, MenuCard, CartButton>

## 상태와 데이터

| 이름 | 위치 (컴포넌트 / 전역 / 서버) | 설명 |
|---|---|---|
| <menus> | <서버 데이터 (TanStack Query)> | <가게 메뉴 목록> |

## API

| 메서드 | 경로 | 요청 | 응답 |
|---|---|---|---|
| GET | <`/api/stores/:storeId/menus`> | — | <`Menu[]`> |

## 예외 상황

- 로딩 중 / 빈 목록 / 에러 / 권한 없음
