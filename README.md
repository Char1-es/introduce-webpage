# HyungChul Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://char1-es.github.io/introduce-webpage/
- **저장소**: https://github.com/Char1-es/introduce-webpage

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

### GitHub API 상태 처리
`fetch` + `async/await` + `try/catch`로 저장소를 가져오고, 상태(`status`)에 따라 화면을 다르게 그립니다.

| 상태 | 화면 |
| --- | --- |
| `loading` | 스피너 + "로딩 중..." |
| `success` | 저장소 카드 리스트 (Grid `auto-fit` + `minmax(260px, 1fr)`) |
| `error` | "프로젝트를 불러올 수 없습니다" + 원인 + **다시 시도** 버튼 |
| 빈 상태 | "표시할 프로젝트가 없습니다" |

- **403 / 429 응답(레이트 리밋, 비인증 시 시간당 60회)** 은 "요청 한도를 초과했습니다" 안내와 함께 에러 상태로 표시합니다.
- 네트워크 오류(`TypeError`), 404 등도 에러 상태로 처리합니다.
- 포크한 저장소는 `filter`로 제외하고, API에서 받은 문자열은 `innerHTML`에 넣기 전에 이스케이프합니다.

### 보너스
- **언어별 필터**: 저장소 언어 목록으로 버튼을 동적으로 만들고, `array.filter()`로 목록을 거릅니다.
- **타이핑 효과**: Hero 문구가 한 글자씩 입력·삭제됩니다.
- **시스템 다크 모드 감지**: 저장된 설정이 없으면 `prefers-color-scheme`를 따릅니다. 사용자가 직접 고르면 그 값이 우선합니다.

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

## 설계 메모

- **시맨틱 구조**: 페이지 뼈대는 `header > nav`, `main > section × 5`, `footer`로 나눴습니다. 각 섹션은 `h2` 제목을 가진 독립된 주제이고, 프로젝트 카드는 따로 떼어도 의미가 통하는 콘텐츠라 `article`을 썼습니다. 스크린 리더와 검색 엔진이 구조를 이해할 수 있고, 코드를 읽을 때도 영역이 바로 보입니다.
- **Flexbox vs Grid**: 한 방향(가로 한 줄)으로 요소를 배치하는 네비게이션, 버튼 그룹, 카드 내부는 **Flexbox**를 썼습니다. 행과 열을 함께 다루는 카드 목록은 **Grid**를 썼습니다. 특히 Projects는 `repeat(auto-fit, minmax(260px, 1fr))`를 써서 미디어 쿼리 없이도 화면 너비에 맞춰 열 수가 바뀝니다.
- **모바일 퍼스트**: 기본 스타일은 모바일 기준이고, `min-width: 768px` / `1024px`에서 레이아웃을 넓힙니다.
- **이벤트 위임**: 필터 버튼과 재시도 버튼은 `innerHTML`로 다시 만들어지므로, 부모 요소 하나에만 리스너를 등록했습니다.
- **접근성**: 모든 이미지에 `alt`를 넣었고, `label for`–`input id`를 연결했습니다. `aria-expanded`, `aria-live`, `aria-invalid`를 사용하고, `prefers-reduced-motion` 설정도 반영했습니다.
- **코드 규칙**: `var`, HTML `onclick`, 인라인 `style` 속성을 쓰지 않았습니다. 스크립트는 모두 `defer`로 연결했습니다.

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

### Projects (GitHub API 연동) / 폼 유효성 검사
![Projects 섹션](images/screenshots/projects.png)
![폼 유효성 검사](images/screenshots/form-validation.png)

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
