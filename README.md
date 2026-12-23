# 반응형 포트폴리오

순수 HTML, CSS, JavaScript로 만든 개발자 포트폴리오입니다. 시맨틱 마크업, 반응형 레이아웃, DOM 이벤트, 브라우저 상태 관리, GitHub API 비동기 처리를 한 프로젝트에서 연습합니다.

## 쉽게 이해하기

이 프로젝트는 **브라우저에서 사용자의 동작을 받아 상태를 바꾸고, 화면을 갱신하는 과정**을 HTML, CSS, JavaScript로 연습합니다. React 없이 기본 웹 기술만으로 동작 흐름을 살펴볼 수 있습니다.

- `index.html`은 제목, 버튼, 프로젝트 목록, 연락처 폼 같은 화면의 뼈대를 만듭니다.
- `css/style.css`는 색상, 간격, 반응형 레이아웃, 다크 모드 등 화면의 모양을 정합니다.
- `js/script.js`는 클릭과 입력 이벤트를 처리하고, 데이터를 가져오며, DOM을 갱신합니다.

예를 들어 프로젝트 언어 필터 버튼을 누르면 **클릭 이벤트 → 선택한 언어 상태 변경 → `array.filter()`로 프로젝트 선택 → 화면에 카드 다시 표시** 순서로 동작합니다. 다크 모드도 버튼이나 시스템 설정을 감지해 테마 상태를 바꾸고, CSS가 그 상태에 맞는 색상을 표시합니다.

GitHub 프로젝트는 `fetch()`로 불러오며, 요청 중·성공·오류·결과 없음 상태를 구분합니다. Hero 문구는 글자 단위로 나타나고, 연락처 폼은 입력을 검증한 다음 Formspree로 전송하도록 구성되어 있습니다. **실제 이메일 전송을 사용하려면 Formspree endpoint 설정이 필요합니다.**

## 미리보기

![포트폴리오 메인 화면](images/portfolio-preview.png)

## 기술 및 프로젝트 구조

- HTML5 시맨틱 요소, CSS Grid/Flexbox와 사용자 정의 속성, ES6+ JavaScript
- 외부 UI 라이브러리 없이 GitHub REST API와 Formspree 사용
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
- **테마:** 저장된 사용자 선택을 우선 적용하고, 저장된 선택이 없으면 `prefers-color-scheme`으로 시스템 테마를 감지합니다. 시스템 테마가 바뀌면 화면을 갱신하며, 수동 선택 후에는 그 선택을 유지합니다.
- **프로젝트 API:** `fetch`/`async`/`await`로 저장소를 요청합니다. `loading`, `success`, `error`, `empty` 상태를 바꾸고 `renderProjects()`에서 해당 UI를 그립니다. 언어 버튼은 `array.filter()`로 프로젝트를 필터링하며, 오류 상태의 다시 시도 버튼은 요청을 재실행합니다.
- **타이핑 효과:** Hero의 개발자 문구를 한 글자씩 표시합니다. 모션 감소 설정에서는 애니메이션을 생략합니다.
- **폼:** `input`/`submit` 이벤트 → 검증 오류 상태 갱신 → 입력별 오류 메시지와 `aria-invalid` 렌더링. 유효한 폼은 Formspree에 비동기로 전송하며, 전송 중·성공·실패 상태를 화면에 표시합니다.
- **스크롤:** 60px 이상이면 헤더 스타일을 바꾸고, 300px 이상이면 맨 위 버튼을 표시합니다. 스크롤 등장 애니메이션은 `IntersectionObserver` 임계값 0.2를 사용합니다.

## JavaScript 학습 포인트

- `querySelector()`는 단일 DOM 요소를, `querySelectorAll()`은 여러 요소를 선택합니다. 선택한 요소에 `addEventListener()`로 클릭, 입력, 제출 이벤트를 연결합니다.
- 화살표 함수는 짧은 콜백을 표현하고, 구조분해 할당은 저장소 객체와 폼 필드에서 필요한 값을 꺼냅니다.
- `filter()`는 fork/보관된 저장소를 제외하고, `map()`은 각 저장소를 카드 HTML로 변환합니다. `forEach()`는 여러 메뉴와 폼 입력에 이벤트를 연결합니다.
- `fetch()`가 반환하는 Promise를 `async`/`await`와 `try`/`catch`로 처리해 성공과 오류를 구분합니다.
- 코드 흐름은 이벤트 → 상태 객체(`projectState`, `formState`) 변경 → `renderProjects()` 또는 입력 오류 DOM 갱신 순서입니다. React의 state 변경 후 render가 다시 실행되는 흐름을 작은 DOM 예제로 볼 수 있습니다.

## 개인 정보 설정

`js/script.js` 상단의 `GITHUB_USERNAME`, `CONTACT_EMAIL`을 변경하면 됩니다. Formspree를 통한 실제 전송을 활성화하려면 같은 파일의 `FORMSPREE_ENDPOINT`에 Formspree에서 발급한 endpoint를 설정해야 합니다. endpoint가 비어 있으면 폼은 설정 오류를 표시하고 성공으로 처리하지 않습니다.

## 로컬 개발

1. VS Code에서 `codyssey-1-1` 폴더를 엽니다.
2. Extensions에서 **Live Server**를 설치합니다.
3. `index.html`을 열고 **Go Live**를 선택하거나 우클릭 후 **Open with Live Server**를 선택합니다.
4. GitHub 저장소는 인터넷 연결이 필요합니다. 브라우저 개발자 도구의 Console에서 요청 오류를 확인할 수 있습니다.

## 반응형 기준

- 기본 스타일은 모바일 우선으로 작성했습니다.
- 768px 이상: 태블릿/넓은 화면용 내비게이션과 2열 레이아웃
- 1024px 이상: 데스크톱 컨테이너와 다열 카드 레이아웃

## GitHub 저장소 및 Pages 배포

- 저장소: [https://github.com/strsrt/codyssey-1-1](https://github.com/strsrt/codyssey-1-1)
- 예정된 Pages URL: [https://strsrt.github.io/codyssey-1-1/](https://strsrt.github.io/codyssey-1-1/)

현재 Pages URL은 GitHub Pages의 404 페이지를 반환하므로 배포된 사이트로 확인되지 않았습니다. `.github/workflows/pages.yml`은 `main` 브랜치에 푸시되거나 수동 실행될 때 GitHub Pages 배포를 수행합니다. 배포 전 저장소의 **Settings → Pages → Build and deployment**에서 GitHub Actions를 선택해야 합니다.

## 제출 스크린샷

제출용 데스크톱·모바일·다크모드 스크린샷은 아직 추가되지 않았습니다. `images/portfolio-preview.png`는 현재 README 미리보기 이미지입니다.
