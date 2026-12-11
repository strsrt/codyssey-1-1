# 반응형 포트폴리오

순수 HTML, CSS, JavaScript로 만든 개발자 포트폴리오입니다. 시맨틱 마크업, 반응형 레이아웃, DOM 이벤트, 브라우저 상태 관리, GitHub API 비동기 처리를 한 프로젝트에서 연습합니다.

## 미리보기

![포트폴리오 메인 화면](images/portfolio-preview.png)

## 기술 및 프로젝트 구조

- HTML5 시맨틱 요소, CSS Grid/Flexbox와 사용자 정의 속성, ES6+ JavaScript
- 외부 UI 라이브러리 없이 GitHub REST API 사용
- GitHub Pages 자동 배포 워크플로

```text
codyssey-1-1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── profile.svg
└── .github/
    └── workflows/
        └── pages.yml
```

## 기능과 동작 흐름

- **시맨틱 HTML:** `header`, `nav`, `main`, `section`, `article`, `footer`로 콘텐츠의 역할을 구분하고, 각 섹션에 제목을 연결했습니다. 폼 레이블은 `for`와 입력 요소 `id`를 일치시켰습니다.
- **레이아웃:** 네비게이션과 버튼 행은 한 방향 정렬에 적합한 Flexbox를 사용합니다. 기술 및 프로젝트 카드 목록은 여러 열과 줄을 다루는 Grid를 사용하며, 프로젝트 카드는 `auto-fit`/`minmax()`로 너비에 따라 열 수가 바뀝니다.
- **메뉴:** 클릭 이벤트 → `active` 클래스와 `aria-expanded` 갱신 → 모바일 내비게이션 표시/숨김. 앵커 링크와 `scroll-behavior: smooth`로 섹션 이동을 부드럽게 처리합니다.
- **테마:** 클릭 이벤트 → `data-theme` 상태 변경 및 `localStorage` 저장 → CSS 변수 기반 화면 색상 갱신.
- **프로젝트 API:** `fetch`/`async`/`await`로 저장소를 요청합니다. `loading`, `success`, `error`, `empty` 상태를 바꾸고 `renderProjects()`에서 해당 UI를 그립니다. 오류 상태의 다시 시도 버튼은 요청을 재실행합니다.
- **폼:** `input`/`submit` 이벤트 → 검증 오류 상태 갱신 → 입력별 오류 메시지와 `aria-invalid` 렌더링. 유효한 폼은 기본 제출을 막고 메일 앱에서 내용을 확인할 수 있도록 엽니다.
- **스크롤:** 60px 이상이면 헤더 스타일을 바꾸고, 300px 이상이면 맨 위 버튼을 표시합니다. 스크롤 등장 애니메이션은 `IntersectionObserver` 임계값 0.2를 사용합니다.

## JavaScript 학습 포인트

- `querySelector()`는 단일 DOM 요소를, `querySelectorAll()`은 여러 요소를 선택합니다. 선택한 요소에 `addEventListener()`로 클릭, 입력, 제출 이벤트를 연결합니다.
- 화살표 함수는 짧은 콜백을 표현하고, 구조분해 할당은 저장소 객체와 폼 필드에서 필요한 값을 꺼냅니다.
- `filter()`는 fork/보관된 저장소를 제외하고, `map()`은 각 저장소를 카드 HTML로 변환합니다. `forEach()`는 여러 메뉴와 폼 입력에 이벤트를 연결합니다.
- `fetch()`가 반환하는 Promise를 `async`/`await`와 `try`/`catch`로 처리해 성공과 오류를 구분합니다.
- 코드 흐름은 이벤트 → 상태 객체(`projectState`, `formState`) 변경 → `renderProjects()` 또는 입력 오류 DOM 갱신 순서입니다. React의 state 변경 후 render가 다시 실행되는 흐름을 작은 DOM 예제로 볼 수 있습니다.

## 개인 정보 설정

`js/script.js` 상단의 `GITHUB_USERNAME`, `CONTACT_EMAIL`을 변경하면 됩니다. 현재 값은 이 저장소 소유자의 공개 저장소와 연락처입니다.

## 로컬 개발

1. VS Code에서 `codyssey-1-1` 폴더를 엽니다.
2. Extensions에서 **Live Server**를 설치합니다.
3. `index.html`을 열고 **Go Live**를 선택하거나 우클릭 후 **Open with Live Server**를 선택합니다.
4. GitHub 저장소는 인터넷 연결이 필요합니다. 브라우저 개발자 도구의 Console에서 요청 오류를 확인할 수 있습니다.

## 반응형 기준

- 기본 스타일은 모바일 우선으로 작성했습니다.
- 768px 이상: 태블릿/넓은 화면용 내비게이션과 2열 레이아웃
- 1024px 이상: 데스크톱 컨테이너와 다열 카드 레이아웃

## GitHub Pages 배포

배포 URL: [https://strsrt.github.io/codyssey-1-1/](https://strsrt.github.io/codyssey-1-1/)

`main` 브랜치에 푸시하면 `.github/workflows/pages.yml`이 GitHub Pages 배포를 실행합니다. 첫 배포 전 저장소 **Settings → Pages → Build and deployment**에서 GitHub Actions 배포가 허용되어야 합니다. 현재 코드는 로컬 커밋에 있으며, 원격 푸시는 GitHub 인증이 필요합니다.
