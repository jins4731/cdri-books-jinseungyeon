# CERTICOS BOOKS

카카오 도서 검색 API를 활용한 도서 검색 / 찜하기 서비스입니다. (CDRI 프론트엔드 사전과제)

## 실행 방법

```bash
npm install
cp .env.example .env   # VITE_KAKAO_REST_API_KEY 에 카카오 REST API 키 입력
npm run dev
```

- Node.js 18 이상
- `.env` 는 `.gitignore` 에 포함되어 저장소에 올라가지 않습니다.

## 기술 스택

| 구분 | 선택 | 이유 |
|---|---|---|
| 프레임워크 | React 19 + TypeScript + Vite | 과제 필수 스택, 빠른 개발 서버 |
| 서버 상태 | TanStack Query v5 | 캐싱·요청 취소·무한스크롤(`useSuspenseInfiniteQuery`)·Suspense 연동을 선언적으로 처리 |
| 클라이언트 상태 | Context + localStorage 커스텀 훅 | 찜 목록·검색 기록은 규모가 작아 별도 상태 라이브러리 없이 충분 |
| 스타일링 | styled-components | props 기반 variant, ThemeProvider 로 디자인 토큰 공유 |
| 가상 스크롤 | @tanstack/react-virtual | React Query 와 같은 TanStack 제품군, 가변 높이(펼침/접힘) 측정과 window 스크롤 지원 |

## 폴더 구조

```
src/
├── api/            # fetch 래퍼(ApiError), 도서 검색 API 함수
├── queries/        # QueryClient 설정, queryKey 팩토리, useSuspenseBookSearch
├── hooks/          # useLocalStorage, useSearchHistory, useClientPagination, useOutsideClick
├── contexts/       # WishlistContext (찜 목록)
├── containers/     # [Container] 상태·데이터·비즈니스 로직 → props 주입
│   ├── SearchContainer.tsx         # 검색어/검색 조건/검색 기록, 전체·상세 검색 규칙
│   ├── SearchResultsContainer.tsx  # 검색 결과 조회(Suspense) + 찜 상태 연결
│   └── WishlistContainer.tsx       # 찜 목록 + 10개씩 페이지네이션
├── components/     # [Presentational] props 로 받은 데이터를 그리기만 함
│   ├── common/     # Button, EmptyState, ErrorMessage, Spinner, Icons, ErrorBoundary, AsyncBoundary
│   ├── layout/     # Header, PageSection
│   ├── search/     # SearchToolbar, SearchBar(검색 기록), DetailSearch(상세검색), TargetSelect
│   └── book/       # BookResults(총 N건 + 목록), BookList(가상 스크롤), BookItem(펼침/접힘)
├── pages/          # 레이아웃 + Container 조합
├── styles/         # theme(디자인 토큰), GlobalStyle
├── types/          # 카카오 API 응답 타입
└── utils/          # 가격 포맷
```

## 주요 구현

### Container / Presentational 패턴
- **Container** (`containers/`): 상태를 소유하고 데이터를 가져오며(React Query, Context), 비즈니스 규칙을 처리한 뒤 결과를 props 로 내려줍니다.
  - 예: "전체 검색 시 상세검색 조건 초기화 / 상세검색 시 전체 검색어 초기화" 규칙은 `SearchContainer` 에만 존재
- **Presentational** (`components/`): props 만으로 화면을 그립니다. 포커스·펼침·가상화처럼 **UI 자체에 속한 상태**만 내부에 둡니다.
  - `BookItem` 은 `useWishlist` 를 직접 호출하지 않고 `wished`, `onToggleWish` 를 props 로 받습니다.
- **재사용 효과**: 검색 결과와 찜 목록이 같은 `BookResults` → `BookList` → `BookItem` 을 쓰고, 데이터 출처만 각 Container 가 다르게 주입합니다.
- **Page** (`pages/`): 레이아웃(`PageSection`)과 Container 를 조합만 합니다.

### Suspense + ErrorBoundary 로 로딩/에러 분리
- `useSuspenseInfiniteQuery` 는 로딩 중엔 Promise, 실패 시엔 에러를 throw 하므로 Container 에서 `isPending` / `isError` 분기가 사라지고 성공 케이스만 남습니다.
- `AsyncBoundary` = `QueryErrorResetBoundary` + 커스텀 `ErrorBoundary` + `Suspense`. "다시 시도" 시 실패한 쿼리 상태까지 초기화해 재요청합니다.
- 검색 조건이 바뀌면 `key` 로 경계를 새로 마운트해 이전 에러·펼침 상태를 초기화합니다.
- Suspense 쿼리는 `enabled` 옵션이 없으므로 "검색 전" 상태는 결과 Container 를 렌더링하지 않는 방식으로 처리했습니다.

### 서버 상태와 클라이언트 상태 분리
- 검색 결과(서버 상태)는 React Query 캐시, 찜 목록·검색 기록(클라이언트 상태)은 Context/localStorage 로 관리합니다.

### 무한스크롤 (`useSuspenseInfiniteQuery`)
- 카카오 API의 `meta.is_end` 로 `getNextPageParam` 을 계산합니다.
- `select` 로 페이지 배열을 한 번만 평탄화해 컴포넌트에서는 `books` 배열만 사용합니다.

### 가상 스크롤 (`@tanstack/react-virtual`)
- 무한스크롤로 아이템이 계속 쌓여도 화면에 보이는 아이템 + overscan(5개)만 DOM 에 렌더링합니다.
  (예: 120개를 불러온 상태에서 실제 DOM 에는 18개만 존재)
- 접힘(100px) / 펼침(344px) 으로 높이가 달라지므로 `measureElement` 로 실제 높이를 측정합니다.
- 페이지 전체가 스크롤되는 레이아웃이라 `useWindowVirtualizer` 를 사용하고, `scrollMargin` 으로 목록 시작 위치를 보정합니다.
- 화면 밖 아이템은 언마운트되므로 펼침 상태를 `BookItem` 이 아닌 `BookList` 에서 `Set` 으로 관리해, 스크롤 후 돌아와도 유지됩니다.
- 별도의 IntersectionObserver 없이 "마지막 가상 아이템이 렌더링 범위에 들어오면" 다음 페이지를 요청합니다.

### 검색
- 검색 기록: 최근 검색어 최대 8개, 중복 제거, 개별 삭제, localStorage 저장
- 상세검색: 제목/저자명/출판사(`target`) 지정 검색, 실행 시 전체 검색 입력값 초기화

## 성능 최적화
- **캐싱**: `staleTime` 5분 — 같은 검색어 재검색 시 네트워크 요청 없음
- **요청 취소**: queryFn 의 `signal` 을 fetch 에 전달해 검색어 변경 시 이전 요청 중단
- **재시도 정책**: 4xx 에러는 재시도하지 않음
- **가상 스크롤**: 불러온 아이템 수와 관계없이 DOM 노드 수를 일정하게 유지
- **리렌더링 최소화**: `BookItem` 을 `memo` 로 감싸고 펼침 토글 콜백을 `useCallback` + 함수형 업데이트로 고정, Context value `useMemo`
- **찜 여부 조회**: `Set` 으로 O(1) 조회
- **이미지**: `loading="lazy"`

## 강조하고 싶은 점

### 1. 상태의 성격에 맞는 도구 선택

| 상태 | 원본 위치 | 필요한 것 | 선택 |
|---|---|---|---|
| 검색 결과 | 카카오 서버 | 캐싱, 재요청, 로딩·에러 처리 | **React Query** |
| 찜 목록, 검색 기록 | 브라우저 | 즉시 읽기/쓰기, 새로고침 후 유지 | **Context + localStorage** |

서버 상태와 클라이언트 상태를 나누니 Redux 같은 전역 상태 라이브러리 없이도 각 상태의 책임이 명확해졌습니다.

### 2. Container / Presentational 패턴으로 목록 재사용

```
SearchContainer ─┐                      (데이터 조회, 검색 규칙)
                 ├─▶ BookResults ─▶ BookList ─▶ BookItem
WishlistContainer┘                      (props 로 받아 그리기만)
```

- **재사용**: 검색 결과와 찜 목록이 같은 목록 컴포넌트를 쓰고, 데이터만 각 Container 가 넣어줍니다.
- **규칙은 한 곳에**: "전체 검색과 상세검색은 동시에 진행할 수 없다"는 규칙은 `SearchContainer` 에만 있습니다.
- **로딩·에러 분리**: Suspense + ErrorBoundary 가 로딩과 에러를 맡아서, Container 에는 성공한 경우의 코드만 남습니다.

### 3. 무한스크롤 + 가상 스크롤

스크롤할수록 항목이 쌓여도 **화면에 보이는 항목만 DOM 에 그립니다.**

> 120개를 불러온 상태에서 실제 DOM 에는 약 18개만 존재

구현하면서 해결한 문제:

| 문제 | 해결 |
|---|---|
| 접힘(100px)·펼침(344px)으로 항목마다 높이가 다름 | `measureElement` 로 그려진 뒤 실제 높이를 측정 |
| 화면 밖 항목이 사라지면서 펼침 상태도 초기화됨 | 펼침 상태를 `BookItem` 이 아닌 `BookList` 에서 관리
