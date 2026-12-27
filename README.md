# HyungChul Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://char1-es.github.io/introduce-webpage/
- **저장소**: https://github.com/Char1-es/introduce-webpage
- **평가 항목별 답변**: [바로 가기](#평가-항목별-답변)

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| 마크업 | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`, `figure`) |
| 스타일 | CSS3, CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid, 미디어 쿼리 (모바일 퍼스트) |
| 스크립트 | JavaScript (ES6+), DOM API, Intersection Observer, Fetch API, async/await, localStorage |
| API | GitHub REST API: `https://api.github.com/users/Char1-es/repos` |
| 허용 외부 리소스 | Google Fonts (Noto Sans KR, JetBrains Mono), Font Awesome 아이콘 |
| 배포 | GitHub Pages |

## 폴더 구조

```
introduce-webpage/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 전체 스타일 (변수, 다크 모드, 반응형)
├── js/                 # 기능별로 나눈 스크립트 (모두 defer로 연결)
│   ├── theme.js        # 다크 모드 + localStorage + 시스템 설정 감지
│   ├── nav.js          # 햄버거 메뉴, 부드러운 스크롤, 헤더 배경, 스크롤 탑
│   ├── typing.js       # Hero 타이핑 효과
│   ├── animation.js    # Intersection Observer 스크롤 애니메이션
│   ├── projects.js     # GitHub API 연동 + 로딩/에러/빈 상태 + 언어 필터
│   └── form.js         # 문의 폼 유효성 검사
└── images/
    ├── profile.svg     # 프로필 일러스트
    ├── favicon.svg
    └── screenshots/    # README 스크린샷
```

### 파일별 책임

HTML은 **구조**, CSS는 **모양**, JS는 **동작**만 맡습니다. JS는 기능 하나당 파일 하나로 나눴습니다. 그래서 한 기능을 고칠 때 다른 파일을 열 필요가 없습니다. 각 파일은 즉시 실행 화살표 함수 `(() => { ... })()`로 감싸서, 파일끼리 변수 이름이 겹쳐도 충돌하지 않습니다.

| 파일 | 책임 | 가진 상태 | 다루는 이벤트 |
| --- | --- | --- | --- |
| `index.html` | 섹션 구조, 접근성 속성, 외부 리소스 연결 | — | — |
| `css/style.css` | 디자인 변수, 라이트/다크 테마, 반응형 레이아웃, hover·전환 효과 | — | — |
| `js/theme.js` | 테마 결정·저장·적용 | `theme` | `click`, 시스템 테마 `change` |
| `js/nav.js` | 모바일 메뉴, 앵커 이동, 스크롤 위치에 따른 헤더·탑 버튼 표시, 푸터 연도 | `menuOpen` | `click`, `scroll`, `keydown`(ESC) |
| `js/typing.js` | Hero 문구 타이핑 애니메이션 | `wordIndex`, `charIndex`, `deleting` | 타이머 (`setTimeout`) |
| `js/animation.js` | 화면에 들어온 요소에 `.show` 클래스 추가 | — (Observer가 관리) | 교차(intersection) 감지 |
| `js/projects.js` | GitHub API 요청, 상태별 화면, 언어 필터 | `status`, `repos`, `filter`, `errorMessage` | `click`(재시도·필터) |
| `js/form.js` | 입력값 검증, 에러·성공 메시지 | `values`, `errors`, `touched`, `submitted` | `input`, `submit` |

## 주요 기능

### 섹션
Hero(인사말, CTA 버튼) · About(자기소개, 프로필 이미지) · Skills(기술 스택) · Projects(GitHub API 카드) · Contact(문의 폼) · Footer(저작권, 소셜 링크)

### 인터랙션
| 기능 | 동작 | 구현 |
| --- | --- | --- |
| 햄버거 메뉴 | 모바일(768px 미만)에서 버튼 클릭 시 메뉴 열기/닫기, ESC·메뉴 클릭 시 닫기 | `classList.toggle('active')` |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 | `preventDefault()` + `scrollIntoView({ behavior: 'smooth' })` |
| 네비게이션 배경 변경 | **스크롤 60px 이상**에서 헤더 배경색·그림자 적용 | `scroll` 이벤트 + `.scrolled` 클래스 |
| 스크롤 탑 버튼 | **스크롤 300px 이상**에서 버튼 표시, 클릭 시 맨 위로 이동 | `scroll` 이벤트 + `.visible` 클래스 |
| 다크 모드 | 토글 시 테마 전환, 새로고침 후에도 유지 | `data-theme` 속성 + `localStorage` |
| 스크롤 애니메이션 | 요소가 화면에 **20%(threshold 0.2)** 이상 보이면 나타남 | `IntersectionObserver` |
| 폼 검증 | 빈 값·이메일 형식·최소 글자수 검증, 필드 바로 아래 에러 메시지, 제출 성공 메시지 | `input`/`submit` 이벤트 + `preventDefault()` |

### 기준값 정리
| 항목 | 값 | 위치 |
| --- | --- | --- |
| 네비게이션 배경 변경 | 60px | `js/nav.js` `HEADER_SCROLL_THRESHOLD` |
| 스크롤 탑 버튼 표시 | 300px | `js/nav.js` `SCROLL_TOP_THRESHOLD` |
| Intersection Observer threshold | 0.2 | `js/animation.js` `THRESHOLD` |
| 반응형 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) | `css/style.css` |
| 메시지 최소 길이 | 10자 | `js/form.js` `MESSAGE_MIN_LENGTH` |

### 다크 모드: 테마 결정 우선순위

페이지를 열 때 아래 순서로 테마를 정합니다. (`js/theme.js`)

1. **localStorage에 저장된 값**: 사용자가 토글 버튼을 한 번이라도 눌렀다면 그 선택이 항상 이깁니다. 그래서 새로고침해도 유지됩니다.
2. **시스템 설정** (`prefers-color-scheme: dark`): 저장된 값이 없을 때만 OS 설정을 따릅니다.
3. **라이트 모드**: 위 둘 다 해당하지 않을 때의 기본값입니다.

```js
theme: localStorage.getItem(STORAGE_KEY) ?? (systemDark.matches ? 'dark' : 'light'),
```

페이지를 연 상태에서 OS 테마가 바뀌면, **저장된 값이 없을 때만** 따라갑니다. 이 경우에는 저장하지 않습니다(`save: false`). 사용자가 직접 고른 테마를 시스템 설정이 덮어쓰지 않게 하려는 것입니다.

### 스크롤 애니메이션 적용 범위

`.reveal` 클래스가 붙은 요소만 애니메이션됩니다. 처음에는 `opacity: 0`과 `translateY(40px)` 상태로 숨어 있습니다. 화면에 **20% 이상** 들어오면 `.show`가 붙고, 0.7초 동안 제자리로 올라오며 나타납니다.

| 섹션 | 나타나는 요소 |
| --- | --- |
| About | 섹션 제목, 프로필 이미지, 소개 글 |
| Skills | 섹션 제목, 스킬 카드 6개 (카드마다 화면에 들어오는 순간 따로 나타남) |
| Projects | 섹션 제목, 부제목 |
| Contact | 섹션 제목, 부제목, 문의 폼 |

- **한 번만 실행**: 나타난 요소는 `observer.unobserve()`로 관찰을 끝냅니다. 위로 다시 스크롤해도 반복되지 않고, 불필요한 감지도 줄어듭니다.
- **제외한 요소**: Hero는 첫 화면이라 바로 보여야 해서 제외했습니다. 프로젝트 카드는 API 응답 뒤에 생기고 필터를 누를 때마다 다시 그려지므로, 매번 깜빡이지 않도록 제외했습니다.
- **접근성**: OS에서 "동작 줄이기"를 켠 사용자(`prefers-reduced-motion: reduce`)에게는 애니메이션 없이 바로 보여 줍니다.

### GitHub API 상태 처리
`fetch` + `async/await` + `try/catch`로 저장소를 가져오고, 상태(`status`)에 따라 화면을 다르게 그립니다.

| 상태 | 언제 | 화면 |
| --- | --- | --- |
| `loading` | 요청을 보낸 직후 (첫 로드, 재시도) | 스피너 + "로딩 중..." |
| `success` | 정상 응답(2xx) + 표시할 저장소 1개 이상 | 저장소 카드 리스트 + 언어 필터 버튼 |
| 빈 상태 | 정상 응답인데 저장소가 0개이거나, 필터 결과가 0개 | "표시할 프로젝트가 없습니다" |
| `error` | 응답 실패 또는 네트워크 오류 | "프로젝트를 불러올 수 없습니다" + 원인 + **다시 시도** 버튼 |

에러 화면의 제목은 항상 같고, 그 아래 **원인 메시지**만 상황에 따라 바뀝니다.

| 원인 | 판단 기준 | 원인 메시지 |
| --- | --- | --- |
| 레이트 리밋 | `response.status`가 403 또는 429 (비인증 시 시간당 60회 초과) | "GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요." |
| 사용자 없음 | `response.status === 404` | "GitHub 사용자를 찾을 수 없습니다." |
| 기타 서버 오류 | 그 밖의 `!response.ok` | "서버 응답 오류 (HTTP 상태코드)" |
| 네트워크 오류 | `fetch` 자체가 실패해 `TypeError` 발생 (오프라인, 차단 등) | "네트워크 연결을 확인해주세요." |

**성공했을 때의 흐름**

1. `fetchRepos()`가 `setState({ status: 'loading' })`를 호출해 스피너를 먼저 보여 줍니다.
2. `await fetch()` → `response.ok`를 확인한 뒤 `await response.json()`으로 배열을 받습니다.
3. `data.filter(({ fork }) => !fork)`로 포크한 저장소를 제외합니다.
4. `setState({ status: 'success', repos, filter: 'All' })`로 상태를 한 번에 바꿉니다.
5. `render()`가 언어 필터 버튼을 만듭니다. 그다음 현재 필터에 맞는 저장소를 `map(createCard)`로 카드 HTML로 바꿔 Grid에 넣습니다.

API에서 받은 문자열(저장소 이름, 설명 등)은 `innerHTML`에 넣기 전에 `escapeHTML()`로 이스케이프해서, 악성 HTML이 실행되지 않게 했습니다.

### 폼 검증 규칙과 표시 시점

| 필드 | 규칙 | 에러 메시지 |
| --- | --- | --- |
| 이름 | 필수, 2자 이상 | "이름을 입력해주세요." / "이름은 2자 이상 입력해주세요." |
| 이메일 | 필수, `아이디@도메인.최상위도메인` 형식 | "이메일을 입력해주세요." / "올바른 이메일 형식이 아닙니다." |
| 메시지 | 필수, 10자 이상 | "메시지를 입력해주세요." / "메시지는 10자 이상… (현재 N자)" |

에러를 **언제 보여 주는지**는 두 시점으로 나눴습니다.

- **입력 중 (`input` 이벤트)**: 사용자가 **건드린 필드만** 그 자리에서 검증합니다(`touched[field] = true`). 아직 손대지 않은 필드에는 처음부터 빨간 에러를 띄우지 않습니다. 고치는 즉시 에러가 사라지고 초록 테두리로 바뀝니다.
- **제출 시 (`submit` 이벤트)**: `event.preventDefault()`로 새로고침을 막습니다. 그다음 `submitted = true`로 바꿔 **모든 필드**의 에러를 한꺼번에 보여 주고, 첫 번째로 잘못된 필드에 포커스를 옮깁니다.
- **제출 성공 후**: 성공 메시지를 띄우고, 폼 값과 상태(`values`, `errors`, `touched`, `submitted`)를 모두 처음으로 되돌립니다. 다시 입력을 시작하면 성공 메시지는 사라집니다.

### 보너스
- **언어별 필터**: 저장소 언어 목록으로 버튼을 동적으로 만들고, `array.filter()`로 목록을 거릅니다.
- **타이핑 효과**: Hero 문구가 한 글자씩 입력·삭제됩니다.
- **시스템 다크 모드 감지**: 저장된 설정이 없으면 `prefers-color-scheme`를 따릅니다. 우선순위는 위의 [테마 결정 우선순위](#다크-모드-테마-결정-우선순위)를 참고하세요.

## 상태 → 렌더링 흐름

각 기능은 **상태 객체 + 상태 변경 함수 + `render()`** 구조로 작성했습니다. 이벤트는 상태만 바꾸고, 화면은 항상 `render()`가 상태를 보고 다시 그립니다. (React의 `useState` → 리렌더링 흐름과 같은 구조)

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 테마 버튼 `click` | `state.theme = 'dark' \| 'light'` + localStorage 저장 | `<html data-theme>` 변경 → CSS 변수로 전체 색상 전환, 아이콘 변경 |
| 2 | 페이지 로드 / 재시도 `click` | `state.status = loading → success \| error` | 스피너 / 카드 목록 / 에러+재시도 / 빈 상태 렌더링 |
| 3 | 폼 `input`, `submit` | `state.errors[field]` 갱신 | 필드 아래 에러 메시지 표시·숨김, 테두리 색 변경, 성공 메시지 |
| 4 | 필터 버튼 `click` | `state.filter = 'Python'` 등 | 필터 버튼 활성화 + 해당 언어 카드만 렌더링 |
| 5 | 햄버거 `click` | `state.menuOpen` 토글 | 메뉴 `.active`, `aria-expanded` 갱신 |

```js
// js/projects.js
const setState = (partial) => {
  Object.assign(state, partial); // 1. 상태 변경
  render();                      // 2. 상태를 보고 화면을 다시 그림
};

filterEl.addEventListener('click', (event) => {   // 0. 사용자 이벤트
  const button = event.target.closest('.filter__btn');
  if (!button) return;
  setState({ filter: button.dataset.lang });
});
```

### 모든 모듈에 공통된 패턴

`projects.js`뿐 아니라 상태가 있는 모든 파일이 같은 3단계를 따릅니다.

| 단계 | theme.js | nav.js (메뉴) | projects.js | form.js |
| --- | --- | --- | --- | --- |
| ① 상태 | `state.theme` | `state.menuOpen` | `state.status / repos / filter` | `state.values / errors / touched` |
| ② 상태 변경 함수 | `setTheme()` | `setMenuOpen()` | `setState()` | `validateField()` |
| ③ 렌더링 | `render()` | `renderMenu()` | `render()` | `render()` |

**이 구조로 얻는 것 (예측 가능성)**

- **화면은 상태의 결과일 뿐입니다.** "지금 화면이 왜 이렇지?"가 궁금하면 `state` 객체 하나만 보면 됩니다. 클래스나 텍스트를 여기저기서 직접 바꾸면, 어느 코드가 마지막으로 바꿨는지 추적하기 어렵습니다.
- **상태를 화면에 반영하는 곳이 렌더 함수 한 군데입니다.** 예를 들어 메뉴는 햄버거 클릭, 메뉴 링크 클릭, ESC 키, 화면 확대라는 네 곳에서 닫힙니다. 네 곳 모두 `setMenuOpen()`을 거치기 때문에, `.active` 클래스와 `aria-expanded`가 서로 어긋날 일이 없습니다.
- **같은 상태면 항상 같은 화면입니다.** 재시도 버튼은 `fetchRepos()`를 다시 부르기만 합니다. 로딩 → 성공/실패 화면 전환은 첫 로드 때와 똑같은 `render()`가 처리합니다.
- React에서는 `useState`가 ①②를, 컴포넌트 함수가 ③을 대신해 줍니다. 이 프로젝트는 그 동작을 직접 구현해 본 것입니다.

## 설계 메모

### 시맨틱 구조

페이지 뼈대는 `header > nav`, `main > section × 5`, `footer`로 나눴습니다. 스크린 리더와 검색 엔진이 구조를 이해할 수 있고, 코드를 읽을 때도 영역이 바로 보입니다.

| 태그 | 사용한 곳 | 선택 이유 |
| --- | --- | --- |
| `header` / `nav` | 상단 바 / 메뉴 | 사이트 전체에 반복되는 머리말과 주요 이동 링크. `nav`에 `aria-label="주요 메뉴"`를 붙였습니다 |
| `main` | Hero ~ Contact | 페이지의 핵심 콘텐츠. 한 페이지에 하나만 둡니다 |
| `section` | Hero, About, Skills, Projects, Contact | 각각 `h1`/`h2` 제목을 가진 주제 단위입니다. `id`가 있어 메뉴 앵커의 목적지가 됩니다 |
| `article` | 프로젝트 카드 | 카드 하나를 떼어 다른 곳에 옮겨도 의미가 통하는 **독립 콘텐츠**입니다(저장소 이름, 설명, 링크) |
| `figure` | About 프로필 이미지 | 본문 흐름에서 떼어 낼 수 있는 **삽화**입니다. `div`로 감싸는 대신 "이것은 그림"이라는 의미를 줍니다 |
| `ul` / `li` | 메뉴, 스킬 목록, 소셜 링크 | 순서가 중요하지 않은 **같은 종류 항목의 목록**입니다. 스크린 리더가 "목록, 6개 항목"처럼 개수를 알려 줍니다 |
| `footer` | 저작권, 소셜 링크 | 페이지의 맺음말 영역입니다 |
| `button` vs `a` | 테마·햄버거·필터·재시도 = `button`, 메뉴·CTA = `a` | **동작**은 `button`, **이동**은 `a`로 구분했습니다. 키보드(Enter/Space) 접근성이 자동으로 맞춰집니다 |

### CSS 변수 활용

색상, 폰트, 간격, 그림자, 전환 시간을 모두 `:root`에 변수로 정의했습니다. 컴포넌트 CSS는 대부분 `var(--...)`로 값을 가져옵니다. 버튼 글자색과 Hero 배경의 반투명 색처럼 일부만 직접 적었습니다.

```css
:root              { --color-bg: #ffffff; --color-surface: #ffffff; --color-primary: #4f46e5; }
[data-theme="dark"] { --color-bg: #0f172a; --color-surface: #1e293b; --color-primary: #818cf8; }

.project-card { background-color: var(--color-surface); box-shadow: var(--shadow); }
```

- **다크 모드는 변수 값만 바꿉니다.** `[data-theme="dark"]`에서 변수 14개만 다시 정의하면 카드, 버튼, 폼, 푸터가 모두 함께 바뀝니다. 예외는 네 곳뿐입니다. 다크 모드의 밝은 버튼 위에서 글자가 잘 보이도록 글자색만 따로 지정했습니다.
- **반응형에서도 변수를 다시 정의합니다.** `768px` 이상에서 `--header-height`를 64px에서 72px로 바꾸면, 이 값을 쓰는 헤더 높이, Hero 위쪽 여백, 앵커 이동 여백(`scroll-margin-top`)이 함께 맞춰집니다.
- **간격 체계**: `--space-xs`부터 `--space-2xl`까지 6단계만 써서, 섹션마다 여백이 제각각이 되지 않게 했습니다.

### Flexbox vs Grid

- **Flexbox (1차원: 한 줄 정렬)**: 네비게이션(로고 왼쪽, 메뉴 오른쪽 `justify-content: space-between`), CTA 버튼 그룹, 카드 내부의 세로 배치, 푸터에 썼습니다. 요소 개수만큼 한 방향으로 늘어놓고 정렬할 때 적합합니다.
- **Grid (2차원: 행과 열)**: 스킬 목록, 프로젝트 카드 목록에 썼습니다. 여러 줄에 걸쳐 칸을 맞춰야 할 때 적합합니다.
- **Projects에 `auto-fit` + `minmax`를 쓴 이유**: `repeat(auto-fit, minmax(260px, 1fr))`는 "카드 최소 260px을 지키면서 들어가는 만큼 열을 만들고, 남는 공간은 똑같이 나눠라"라는 뜻입니다.
  - 카드 수가 API 결과에 따라 달라지기 때문에, 열 수를 미디어 쿼리로 고정하지 않고 브라우저가 계산하게 했습니다.
  - 모바일 1열 → 태블릿 2열 → 데스크톱 3열이 브레이크포인트 없이 자동으로 정해집니다.
  - `auto-fill`을 쓰면 카드가 적을 때 빈 열이 자리를 차지합니다. `auto-fit`은 빈 열을 접어서 있는 카드가 폭을 채웁니다. 그래서 저장소가 몇 개 안 되는 지금 상황에 맞습니다.
- **스킬 목록은 고정 열**(2 → 3 → 6)로 했습니다. 항목이 6개로 정해져 있어서, 줄마다 개수가 딱 떨어지도록 직접 정했습니다.

### 배열 메서드 사용 흐름

GitHub 데이터는 아래 순서로 가공됩니다. 원본 배열은 바꾸지 않고 매번 새 배열을 만듭니다(불변성). 그래서 필터를 바꿔도 `state.repos` 원본은 그대로 남습니다.

```
API 응답 data
  → filter(({ fork }) => !fork)              포크 제외: 조건에 맞는 것만 남김 → state.repos
  → map(({ language }) => language ?? 'etc') 언어만 뽑아 new Set으로 중복 제거 → 필터 버튼 목록
  → filter(({ language }) => ... === filter) 선택한 언어만 남김 → visibleRepos
  → map(createCard).join('')                 객체 → 카드 HTML 문자열로 변환 → innerHTML
```

| 메서드 | 선택 이유 |
| --- | --- |
| `filter` | "몇 개를 남길지"가 목적일 때 씁니다. 반환값이 새 배열이라 원본 `repos`를 지키면서 필터를 몇 번이든 바꿀 수 있습니다 |
| `map` | "개수는 같고 모양만 바꿀 때" 씁니다. 저장소 객체 N개가 카드 HTML N개가 됩니다 |
| `forEach` | 반환값 없이 **동작만** 반복할 때 씁니다. 앵커 링크마다 이벤트를 연결하거나, 폼 필드마다 에러를 표시할 때 사용했습니다 |
| 구조분해 할당 | `({ name, language, html_url })`처럼 카드에 필요한 필드만 꺼내서, 템플릿 리터럴 안의 `repo.`가 반복되지 않게 했습니다 |

### 이벤트 위임

필터 버튼과 재시도 버튼은 `render()`가 `innerHTML`로 **매번 새로 만듭니다.** 버튼 하나하나에 리스너를 붙이면 다시 그릴 때마다 다시 붙여야 하고, 빠뜨리면 버튼이 동작하지 않습니다.

그래서 항상 존재하는 부모(`#project-filter`, `#projects-status`)에 리스너를 **한 번만** 등록했습니다. 그리고 `event.target.closest('.filter__btn')`로 어떤 버튼이 눌렸는지 찾습니다.

- **유지보수**: 클릭 처리 코드가 한 곳에만 있어서, 동작을 바꿀 때 그 한 곳만 고치면 됩니다.
- **안정성**: 필터 버튼이 1개든 10개든, 다시 그려지든 아니든 리스너 수는 항상 1개입니다. 중복 등록이나 누락이 생기지 않습니다.
- **렌더링과 분리**: `render()`는 HTML만 그리고 이벤트는 신경 쓰지 않아도 됩니다.

### 접근성과 코드 규칙

- **접근성**: 모든 이미지에 `alt`를 넣었고, `label for`와 `input id`를 연결했습니다. `aria-expanded`, `aria-live`, `aria-invalid`를 사용하고, `prefers-reduced-motion` 설정도 반영했습니다.
- **코드 규칙**: `var`, HTML `onclick`, 인라인 `style` 속성을 쓰지 않았습니다. 스크립트는 모두 `defer`로 연결했습니다.

## 반응형 설계 (모바일 퍼스트)

### 브레이크포인트별 레이아웃

CSS의 기본 규칙(미디어 쿼리 밖)이 곧 **모바일 레이아웃**입니다. 화면이 넓어질 때만 `min-width` 미디어 쿼리로 규칙을 **추가**합니다.

| 요소 | 모바일 (기본, ~767px) | 태블릿 (`min-width: 768px`) | 데스크톱 (`min-width: 1024px`) |
| --- | --- | --- | --- |
| 네비게이션 | 메뉴 숨김 + 햄버거 버튼, 메뉴는 위에서 내려오는 세로 목록 | 햄버거 숨김, 메뉴를 가로로 펼침 | 메뉴 간격 넓힘 |
| 헤더 높이 | 64px | 72px | 72px |
| Hero 제목 | 2rem | 2.75rem | 3.5rem |
| About | 이미지 위, 글 아래 (세로) | 이미지 왼쪽, 글 오른쪽 (가로) | 이미지 220px에서 280px로 확대, 간격 넓힘 |
| Skills | 2열 | 3열 | 6열 (한 줄) |
| Projects | `auto-fit`이 자동 계산 (1열) | 자동 (2열) | 자동 (3열) |
| 문의 폼 | 최대 폭 600px 중앙 정렬, 안쪽 여백 작게 | 안쪽 여백 넓게 | 태블릿과 같음 |
| 푸터 | 소셜 링크와 저작권을 세로 배치 | 좌우 배치 | 태블릿과 같음 |
| 섹션 여백 | 4rem | 4rem | 6rem |

**전환 기준 한 줄 요약**
- **768px**: 가로 메뉴를 모두 펼쳐도 로고와 겹치지 않는 폭입니다. 여기서 햄버거가 가로 메뉴로 바뀌고 About이 가로 배치가 됩니다.
- **1024px**: 스킬 카드 6개를 한 줄에 놓을 수 있는 폭입니다. 스킬을 6열로 바꾸고 글자 크기와 여백을 키웁니다.

### 왜 모바일 퍼스트로 작성했는가

**1. 성능: 가장 느린 기기가 가장 적은 일을 하도록**

- 모바일 기기는 CPU와 네트워크가 데스크톱보다 약한 경우가 많습니다. 모바일 퍼스트에서는 모바일 브라우저가 **기본 규칙만 적용**하고 끝납니다. `min-width` 블록은 조건이 맞지 않아 건너뜁니다.
- 반대로 데스크톱 퍼스트(`max-width`)로 짜면, 모바일이 데스크톱용 규칙을 먼저 적용한 뒤 `max-width` 블록으로 **다시 덮어써야** 합니다. 성능이 가장 약한 기기가 계산을 가장 많이 하게 됩니다.
- 이 프로젝트에서는 덮어쓰는 방향이 항상 "작은 화면 → 큰 화면"입니다. 그래서 무거운 효과는 큰 화면에서만 켜는 식으로 비용을 나눌 수 있습니다.
- 초기 로딩을 가볍게 하려고 함께 적용한 것들:
  - **이미지**: 프로필과 파비콘을 SVG로 만들었습니다. 각각 1KB 안팎이고, 화면 크기와 상관없이 선명합니다.
  - **스크립트**: 모두 `defer`로 연결해 HTML을 그리는 동안 다운로드만 하고, 실행은 파싱이 끝난 뒤에 합니다. 렌더링을 막지 않습니다.
  - **웹 폰트**: `display=swap`을 써서, 폰트를 받는 동안에도 기본 글꼴로 글자가 먼저 보입니다.
  - **스크롤 처리**: `scroll` 리스너를 `{ passive: true }`로 등록해 스크롤을 막지 않습니다. 애니메이션은 `scroll` 계산 대신 `IntersectionObserver`에 맡겼습니다.

**2. 유지보수: 규칙을 더하기만 하면 됨**

- 모바일 레이아웃은 대부분 **세로 한 줄 쌓기**라서, 블록 요소의 기본 동작과 같습니다. 기본 CSS가 짧고 단순해집니다.
- 화면이 커질 때 `min-width` 안에 "늘어나는 것"(가로 배치, 열 추가, 큰 글자)만 **추가**합니다. 데스크톱 퍼스트처럼 `display: none`이나 `flex-direction: column`으로 되돌리는 규칙이 줄어듭니다.
- 새 섹션을 추가할 때도 순서가 정해져 있습니다. ① 모바일에서 동작하게 기본 규칙 작성 → ② 필요하면 768px 블록에 추가 → ③ 필요하면 1024px 블록에 추가. 덮어쓴 규칙끼리 충돌하는 일이 적습니다.

**3. 콘텐츠 우선순위**

- 좁은 화면에서는 꼭 필요한 것만 보여 줄 수 있습니다. 그래서 무엇이 핵심인지(인사말, CTA, 프로젝트, 연락 수단) 먼저 정하게 되고, 그 순서가 그대로 HTML 구조가 됐습니다.

## 평가 항목별 답변

각 답변은 **결론 → 근거 코드** 순서로 적었습니다. 코드 링크를 누르면 해당 줄로 이동합니다.

| 구분 | 질문 |
| --- | --- |
| 구조와 스타일 | [Q1. 파일 분리](#q1-html-css-javascript를-왜-파일로-분리했나) · [Q2. 시맨틱 태그](#q2-시맨틱-태그를-어떤-기준으로-골랐나) · [Q3. CSS 변수](#q3-css-변수로-관리하면-무엇이-좋은가) · [Q4. Flexbox와 Grid](#q4-flexbox와-grid를-어디에-왜-썼나) · [Q5. 모바일 퍼스트](#q5-왜-모바일-퍼스트로-작성했나) |
| 동작과 데이터 | [Q6. addEventListener](#q6-onclick-대신-addeventlistener를-쓴-이유는) · [Q7. 이벤트 → 상태 → 화면](#q7-이벤트--상태-변경--화면-업데이트는-코드에서-어떻게-이어지나) · [Q8. 상태 객체](#q8-상태를-왜-객체로-관리했나-그냥-변수로는-안-되나) · [Q9. async/await](#q9-api-호출의-성공과-실패를-어떻게-나눴나) · [Q10. 배열 메서드](#q10-github-데이터는-어떻게-카드가-되나) |

### Q1. HTML, CSS, JavaScript를 왜 파일로 분리했나

**역할이 서로 다르기 때문입니다.** 나눠 두면 고칠 파일이 바로 정해지고, 한쪽을 고칠 때 다른 쪽을 건드릴 일이 줄어듭니다.

| 파일 | 역할 | 다크 모드를 예로 들면 |
| --- | --- | --- |
| `index.html` | 구조: 무엇이 있는가 | 토글 버튼이 있다 |
| `css/style.css` | 모양: 어떻게 보이는가 | `data-theme="dark"`일 때의 색을 정한다 |
| `js/*.js` | 동작: 언제 무엇이 바뀌는가 | 버튼을 누르면 `data-theme` 값을 바꾼다 |

- JS는 색상 값을 모르고, CSS는 클릭을 모릅니다. 다크 모드 색을 바꿀 때 JS는 고치지 않아도 됩니다.
- CSS와 JS가 별도 파일이면 브라우저가 따로 캐시합니다. HTML만 바뀌었을 때 나머지를 다시 받지 않아도 됩니다.
- JS는 기능별로 6개로 한 번 더 나눴습니다. 각 파일의 역할은 [파일별 책임](#파일별-책임)에 있습니다.

### Q2. 시맨틱 태그를 어떤 기준으로 골랐나

**모양이 아니라 콘텐츠의 의미를 기준으로 골랐습니다.** 아래 질문을 위에서부터 차례로 던졌습니다.

1. 페이지에서 맡은 역할이 정해져 있는가? → `header`, `nav`, `main`, `footer`
2. 제목을 붙일 수 있는 하나의 주제인가? → `section` (Hero, About, Skills, Projects, Contact)
3. 따로 떼어 놓아도 뜻이 통하는가? → `article` (프로젝트 카드)
4. 어디에도 해당하지 않고 배치만을 위한 묶음인가? → `div` (`.container` 등)

`div`로만 만들어도 화면은 똑같습니다. 하지만 시맨틱 태그를 쓰면 스크린 리더 사용자가 메뉴나 본문으로 바로 건너뛸 수 있고, 검색 엔진과 개발자도 영역을 쉽게 구분합니다. 태그별 이유는 [시맨틱 구조](#시맨틱-구조)에 있습니다.

### Q3. CSS 변수로 관리하면 무엇이 좋은가

**값을 한 곳에서 바꾸면 그 값을 쓰는 모든 곳에 반영됩니다.** 색상, 폰트, 간격은 [`:root`](css/style.css#L4)에 정의했습니다.

- **한 번에 수정**: `--color-primary` 한 줄을 바꾸면 버튼, 링크, 아이콘, 필터의 색이 함께 바뀝니다.
- **다크 모드**: [`[data-theme="dark"]`](css/style.css#L49)에서 같은 이름의 변수 14개를 다른 값으로 다시 정의합니다. `var(--color-bg)`를 쓰는 쪽은 그대로입니다.
- **의미 있는 이름**: `#dc2626`보다 `--color-error`가 용도를 바로 알려 줍니다.
- **실행 중에 변경**: Sass 변수는 빌드할 때 값이 고정되지만, CSS 변수는 브라우저에서 바뀝니다. 그래서 JS가 속성 하나만 바꿔도 테마가 전환됩니다.

### Q4. Flexbox와 Grid를 어디에, 왜 썼나

**한 방향으로 늘어놓을 때는 Flexbox, 행과 열을 함께 맞출 때는 Grid를 썼습니다.**

| | Flexbox | Grid |
| --- | --- | --- |
| 적용한 곳 | [네비게이션](css/style.css#L202), CTA 버튼, About, 카드 내부, 푸터 | [Skills](css/style.css#L430), [Projects 카드 목록](css/style.css#L504) |
| 상황 | 로고는 왼쪽, 메뉴는 오른쪽에 한 줄로 배치 | 개수가 변하는 카드를 여러 줄에 같은 폭으로 배치 |
| 선택 이유 | `justify-content: space-between` 한 줄로 양 끝 정렬 | `repeat(auto-fit, minmax(260px, 1fr))`로 열 수를 자동 계산 |
| 반대로 썼다면 | Projects에 쓰면 마지막 줄 카드만 넓게 늘어나 위 카드와 폭이 어긋날 수 있음 | 네비게이션에 써도 되지만, 한 줄 정렬에 열 정의까지 필요해짐 |

### Q5. 왜 모바일 퍼스트로 작성했나

**단순한 화면에서 시작해 필요한 것만 더하는 편이 관리하기 쉽고, 모바일에 불필요한 덮어쓰기가 줄기 때문입니다.** 기본 CSS가 모바일 스타일이고, [`min-width: 768px`](css/style.css#L824)와 [`1024px`](css/style.css#L879)에서 규칙을 더합니다.

- **유지보수**: 모바일은 대부분 세로로 쌓는 구조라 기본 규칙이 짧습니다. 큰 화면에서는 가로 배치와 열 추가만 적으면 됩니다.
- **성능**: 모바일에서는 `min-width` 블록이 적용되지 않으므로, 데스크톱용 규칙을 적용했다가 되돌리는 일이 줄어듭니다. 다만 CSS 파일 자체는 모바일도 전부 내려받습니다. 줄어드는 것은 다운로드 용량이 아니라 스타일 덮어쓰기입니다.
- **우선순위**: 좁은 화면부터 설계하면 꼭 필요한 콘텐츠를 먼저 정하게 됩니다.

### Q6. onclick 대신 addEventListener를 쓴 이유는

**HTML과 동작을 분리하고, 한 요소에 여러 동작을 안전하게 연결하기 위해서입니다.**

```html
<!-- 쓰지 않은 방식 -->
<button onclick="toggleTheme()">테마</button>
```

```js
// 사용한 방식 (js/theme.js)
toggleBtn.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});
```

| 비교 | `onclick` 속성 | `addEventListener` |
| --- | --- | --- |
| 코드 위치 | HTML 안에 JS가 섞임 | JS 파일에만 있음 |
| 같은 이벤트에 여러 함수 | 핸들러 하나만 가능 | 여러 개 등록 가능 |
| 함수의 범위 | 전역 함수여야 호출 가능 | 파일 안에만 있는 함수도 사용 가능 |
| 세부 옵션 | 없음 | `passive`, `once`, `capture` 지정 가능 |

이 프로젝트의 JS는 전역 변수를 만들지 않으려고 파일마다 함수로 감쌌습니다. 그래서 `onclick="setTheme()"`이라고 쓰면 함수를 찾지 못합니다. 옵션은 [스크롤 이벤트](js/nav.js)의 `{ passive: true }`에서 실제로 사용했습니다.

### Q7. 이벤트 → 상태 변경 → 화면 업데이트는 코드에서 어떻게 이어지나

**다크 모드 버튼을 라이트 모드에서 눌렀을 때를 따라가 보겠습니다.** ([js/theme.js](js/theme.js#L15))

| 단계 | 코드 | 일어나는 일 |
| --- | --- | --- |
| ① 이벤트 | [`toggleBtn.addEventListener('click', ...)`](js/theme.js#L37) | 클릭을 감지하고 `setTheme('dark')`를 호출 |
| ② 상태 변경 | [`state.theme = theme`](js/theme.js#L31) | `'light'`가 `'dark'`로 바뀌고 localStorage에 저장 |
| ③ 렌더링 | [`render()`](js/theme.js#L20) | `<html data-theme="dark">`로 바꾸고 아이콘을 해로 교체 |
| ④ 화면 | [`[data-theme="dark"]`](css/style.css#L49) | CSS 변수 값이 바뀌어 전체 색상이 전환 |

클릭 핸들러는 색상이나 아이콘을 직접 건드리지 않습니다. 상태만 바꾸고, 화면은 `render()`가 상태를 보고 그립니다. 새로고침하면 저장된 값으로 `state.theme`을 정한 뒤 같은 `render()`를 실행하므로 테마가 유지됩니다.

### Q8. 상태를 왜 객체로 관리했나, 그냥 변수로는 안 되나

**일반 변수로도 동작합니다.** 객체를 쓴 이유는 함께 움직이는 값을 한 곳에 모으고, 상태를 바꾸면 화면도 반드시 갱신되게 하기 위해서입니다.

```js
// 변수로 흩어 놓은 경우: render()를 빠뜨리면 화면과 값이 어긋남
let status = 'loading';
let repos = [];
status = 'success';
repos = data;
render();

// 사용한 방식 (js/projects.js): 변경과 렌더링이 한 묶음
setState({ status: 'success', repos: ownRepos, filter: 'All' });
```

- **한눈에 보임**: Projects 화면은 `status`, `repos`, `filter`, `errorMessage`로 결정됩니다. [`state`](js/projects.js#L15)만 보면 화면이 왜 그런지 알 수 있습니다.
- **누락 방지**: [`setState()`](js/projects.js#L23)가 값을 바꾼 뒤 항상 `render()`를 부릅니다.
- **함께 변경**: 여러 값을 한 번에 바꾸고 한 번만 그립니다. `status`만 바뀌고 `repos`는 이전 값인 중간 화면이 나오지 않습니다.
- **구분**: `state.`가 붙은 값은 화면에 영향을 주는 값이고, `API_URL` 같은 상수와 구별됩니다.

객체 자체가 화면을 자동으로 바꿔 주지는 않습니다. 핵심은 **상태를 바꾸는 통로를 하나로 정한 것**이고, 이는 React의 `useState`와 같은 생각입니다. `menuOpen`처럼 값이 하나뿐이면 변수로도 충분하지만, 모든 파일의 구조를 맞추려고 같은 방식을 썼습니다.

### Q9. API 호출의 성공과 실패를 어떻게 나눴나

**`try`에서 성공 흐름을 처리하고, 모든 실패는 `catch` 한 곳으로 모았습니다.** ([`fetchRepos()`](js/projects.js#L137))

```
setState(loading) → await fetch()
  ├─ 요청 자체가 실패 (오프라인 등) ───────────→ catch
  └─ 응답 도착 → response.ok 확인
       ├─ false (403, 404, 500 등) → throw ──→ catch
       └─ true → await response.json() → setState(success)

catch → 원인에 맞는 메시지 → setState(error) → 에러 화면 + 다시 시도 버튼
```

- **`await`**: 응답이 올 때까지 이 함수만 기다립니다. 그동안에도 스크롤이나 다른 버튼은 동작합니다.
- **[`response.ok`](js/projects.js#L145)를 직접 확인하는 이유**: `fetch`는 403이나 404 응답을 받아도 예외를 던지지 않습니다. 확인하지 않으면 에러 응답을 저장소 목록처럼 처리하게 됩니다. 그래서 `throw`로 직접 `catch`에 보냅니다.
- **[`catch`](js/projects.js#L162)**: `TypeError`면 네트워크 오류로 안내하고, 나머지는 `throw`할 때 넣은 메시지를 보여 줍니다.

상태별 실제 화면은 [GitHub API 상태별 화면](#github-api-상태별-화면)에 있습니다.

### Q10. GitHub 데이터는 어떻게 카드가 되나

**걸러 내고(`filter`), HTML로 바꾸고(`map`), 하나로 합쳐(`join`) 화면에 넣습니다.**

| 단계 | 코드 | 결과 |
| --- | --- | --- |
| 1. 받기 | [`await response.json()`](js/projects.js#L156) | 저장소 객체 배열 |
| 2. 포크 제외 | [`data.filter(({ fork }) => !fork)`](js/projects.js#L159) | 직접 만든 저장소만 남아 `state.repos`에 저장 |
| 3. 언어 필터 | [`repos.filter(...)`](js/projects.js#L124) | 선택한 언어만 남음. `All`이면 전체 |
| 4. 카드로 변환 | [`visibleRepos.map(createCard)`](js/projects.js#L133) | 객체 하나가 `<article>` 문자열 하나로 바뀜 |
| 5. 합치기 | `.join('')` | 문자열 배열이 하나의 HTML 문자열이 됨 |
| 6. 표시 | `gridEl.innerHTML = ...` | Grid 안에 카드가 나타남 |

- `filter`는 **개수**를 줄이고, `map`은 개수는 그대로 두고 **형태**를 바꿉니다.
- 둘 다 원본을 바꾸지 않고 새 배열을 만듭니다. 그래서 Python을 골랐다가 All로 돌아와도 API를 다시 호출할 필요가 없습니다.
- `join('')`을 빼면 배열이 문자열로 바뀌면서 카드 사이에 쉼표가 찍힙니다.

## 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshots/desktop.png)

<details>
<summary>데스크톱 전체 페이지</summary>

![데스크톱 전체 페이지](images/screenshots/desktop-full.png)
</details>

### 모바일
| 첫 화면 | 햄버거 메뉴 열림 |
| --- | --- |
| ![모바일 화면](images/screenshots/mobile.png) | ![모바일 햄버거 메뉴](images/screenshots/mobile-menu.png) |

<details>
<summary>모바일 전체 페이지</summary>

![모바일 전체 페이지](images/screenshots/mobile-full.png)
</details>

### 다크 모드
![다크 모드 화면](images/screenshots/dark.png)

<details>
<summary>다크 모드 전체 페이지</summary>

![다크 모드 전체 페이지](images/screenshots/dark-full.png)
</details>

### GitHub API 상태별 화면

같은 Projects 섹션이 `state.status`에 따라 네 가지 화면으로 바뀝니다.

| 로딩 (`loading`) | 성공 (`success`) |
| --- | --- |
| ![로딩 상태: 스피너와 로딩 중 문구](images/screenshots/state-loading.png) | ![성공 상태: 저장소 카드 목록과 언어 필터](images/screenshots/state-success.png) |
| **빈 상태** | **에러 (`error`): 403 레이트 리밋** |
| ![빈 상태: 표시할 프로젝트가 없습니다](images/screenshots/state-empty.png) | ![에러 상태: 요청 한도 초과 메시지와 다시 시도 버튼](images/screenshots/state-error-403.png) |

<details>
<summary>에러 (<code>error</code>): 네트워크 오류</summary>

![에러 상태: 네트워크 연결 확인 메시지와 다시 시도 버튼](images/screenshots/state-error-network.png)
</details>

> 배포 사이트에서 Chrome DevTools Protocol로 GitHub API 요청을 가로채 찍었습니다. 로딩은 응답을 보내지 않고 붙잡아 두었고, 빈 상태는 `[]`, 403은 상태 코드 403, 네트워크 오류는 요청 실패로 응답했습니다. 직접 재현하는 방법은 아래 [상태별 화면 직접 확인하기](#상태별-화면-직접-확인하기)에 있습니다.

### 폼 유효성 검사
![폼 유효성 검사: 필드 아래 에러 메시지](images/screenshots/form-validation.png)

## 상태별 화면 직접 확인하기

배포 사이트를 Chrome으로 열고 **F12 → Network** 탭에서 확인합니다. 코드는 고치지 않아도 됩니다.

| 상태 | 확인 방법 |
| --- | --- |
| 성공 | 새로고침 → `repos?sort=updated…` 요청이 200인지 확인 → **Response** 탭의 JSON과 화면 카드 비교 |
| 로딩 | 상단 **No throttling**을 **Slow 4G**(또는 Slow 3G)로 바꾸고 새로고침 → 스피너가 몇 초간 보임 |
| 에러 | `repos?…` 요청 우클릭 → **Block request domain** → 새로고침 → 에러 화면. 차단을 해제하고 **다시 시도**를 누르면 카드가 다시 나타남 |
| 빈 상태 | `repos?…` 요청 우클릭 → **Override content** → 내용을 `[]`로 바꿔 저장 → 새로고침. 확인 후 **Sources → Overrides**에서 해제 |

## 로컬 실행

1. VS Code에서 폴더를 엽니다.
2. **Live Server** 확장을 설치합니다.
3. `index.html`에서 우클릭한 뒤 **Open with Live Server**를 선택합니다.

> GitHub API는 인증 없이 시간당 60회로 제한됩니다. 짧은 시간에 새로고침을 반복하면 에러 상태(403)가 표시될 수 있습니다.

## 배포 (GitHub Pages)

1. GitHub에 `introduce-webpage` 저장소를 만들고 push합니다.
2. 저장소의 **Settings → Pages**로 이동합니다.
3. **Source: Deploy from a branch**, **Branch: `main` / `(root)`** 를 선택하고 저장합니다.
4. 1~2분 뒤 https://char1-es.github.io/introduce-webpage/ 에서 확인합니다.
