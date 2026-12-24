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

## Formspree 전송 테스트

Formspree 제출 내역에서 테스트 폼이 접수되고 상태가 **전달**로 표시되는 것을 확인했습니다.

![Formspree 테스트 제출 결과](images/formspree-test-result.png)

## 기술 및 프로젝트 구조

- HTML5 시맨틱 요소, CSS Grid/Flexbox와 사용자 정의 속성, ES6+ JavaScript
- 외부 UI 라이브러리 없이 GitHub REST API와 Formspree 사용
- GitHub Pages 자동 배포 워크플로

```text
codyssey-1-1/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
│   ├── profile.svg
│   ├── portfolio-preview.png
│   └── formspree-test-result.png
└── .github/
    └── workflows/
        └── pages.yml
```

## 기능과 동작 흐름

- **시맨틱 HTML:** `header`, `nav`, `main`, `section`, `article`, `footer`로 콘텐츠의 역할을 구분하고, 각 섹션에 제목을 연결했습니다. 폼 레이블은 `for`와 입력 요소 `id`를 일치시켰습니다.
- **레이아웃:** 네비게이션과 버튼 행은 한 방향 정렬에 적합한 Flexbox를 사용합니다. 기술 및 프로젝트 카드 목록은 여러 열과 줄을 다루는 Grid를 사용하며, 프로젝트 카드는 `auto-fit`/`minmax()`로 너비에 따라 열 수가 바뀝니다.
- **메뉴:** 클릭 이벤트 → `active` 클래스와 `aria-expanded` 갱신 → 모바일 내비게이션 표시/숨김. 앵커 링크와 `scroll-behavior: smooth`로 섹션 이동을 부드럽게 처리합니다.
<<<<<<< HEAD
- **테마:** 저장된 사용자 선택을 우선 적용하고, 저장된 선택이 없으면 `prefers-color-scheme`으로 시스템 테마를 감지합니다. 시스템 테마가 바뀌면 화면을 갱신하며, 수동 선택 후에는 그 선택을 유지합니다.
- **프로젝트 API:** `fetch`/`async`/`await`로 저장소를 요청합니다. `loading`, `success`, `error`, `empty` 상태를 바꾸고 `renderProjects()`에서 해당 UI를 그립니다. 언어 버튼은 `array.filter()`로 프로젝트를 필터링하며, 오류 상태의 다시 시도 버튼은 요청을 재실행합니다.
- **타이핑 효과:** Hero의 개발자 문구를 한 글자씩 표시합니다. 모션 감소 설정에서는 애니메이션을 생략합니다.
- **폼:** `input`/`submit` 이벤트 → 검증 오류 상태 갱신 → 입력별 오류 메시지와 `aria-invalid` 렌더링. 유효한 폼은 Formspree에 비동기로 전송하며, 전송 중·성공·실패 상태를 화면에 표시합니다.
=======
- **테마:** 클릭 이벤트 → `data-theme` 상태 변경 및 `localStorage` 저장 → CSS 변수 기반 화면 색상 갱신.
- **프로젝트 API:** `fetch`/`async`/`await`로 저장소를 요청합니다. `loading`, `success`, `error`, `empty` 상태를 바꾸고 `renderProjects()`에서 해당 UI를 그립니다. 오류 상태의 다시 시도 버튼은 요청을 재실행합니다.
- **폼:** `input`/`submit` 이벤트 → 검증 및 전송 상태 갱신 → 입력별 오류, 전송 중, 성공/실패 메시지를 표시합니다. 유효한 폼은 Formspree(`https://formspree.io/f/maejlkak`)로 비동기 전송합니다.
>>>>>>> 5cad666 (feat: Formspree 연동 결과 추가)
- **스크롤:** 60px 이상이면 헤더 스타일을 바꾸고, 300px 이상이면 맨 위 버튼을 표시합니다. 스크롤 등장 애니메이션은 `IntersectionObserver` 임계값 0.2를 사용합니다.

## JavaScript 학습 포인트

- `querySelector()`는 단일 DOM 요소를, `querySelectorAll()`은 여러 요소를 선택합니다. 선택한 요소에 `addEventListener()`로 클릭, 입력, 제출 이벤트를 연결합니다.
- 화살표 함수는 짧은 콜백을 표현하고, 구조분해 할당은 저장소 객체와 폼 필드에서 필요한 값을 꺼냅니다.
- `filter()`는 fork/보관된 저장소를 제외하고, `map()`은 각 저장소를 카드 HTML로 변환합니다. `forEach()`는 여러 메뉴와 폼 입력에 이벤트를 연결합니다.
- `fetch()`가 반환하는 Promise를 `async`/`await`와 `try`/`catch`로 처리해 성공과 오류를 구분합니다.
- 코드 흐름은 이벤트 → 상태 객체(`projectState`, `formState`) 변경 → `renderProjects()` 또는 폼 상태 메시지와 입력 오류 DOM 갱신 순서입니다. React의 state 변경 후 render가 다시 실행되는 흐름을 작은 DOM 예제로 볼 수 있습니다.

## 구조와 코드 작성 기준

- **파일 분리:** `index.html`은 콘텐츠 구조, `css/style.css`는 표현과 레이아웃, `js/script.js`는 동작과 상태를 담당합니다. 역할을 나누면 수정할 위치를 찾기 쉽고, 한 파일의 변경이 다른 역할의 코드와 섞이는 일을 줄일 수 있습니다.
- **시맨틱 태그 선택:** 태그 이름은 요소의 의미와 역할을 기준으로 골랐습니다. 사이트 공통 머리말은 `header`, 메뉴는 `nav`, 주요 콘텐츠는 `main`, 주제별 영역은 `section`, 독립적으로 읽을 수 있는 프로젝트 카드는 `article`, 페이지 끝 정보는 `footer`로 표현합니다.
- **CSS 변수:** `:root`에 `--paper`, `--ink`, `--font` 같은 공통 디자인 값을 정의합니다. 색상이나 폰트를 한 곳에서 바꾸면 여러 컴포넌트에 일관되게 적용되고, 다크 모드에서도 같은 변수를 재정의해 테마를 관리하기 쉽습니다.
- **이벤트 연결:** HTML의 인라인 `onclick`은 구조 안에 동작 코드를 넣어 마크업과 동작이 섞입니다. `addEventListener()`는 이벤트 코드를 JavaScript에 두어 역할을 분리하고, 같은 요소에 여러 핸들러를 등록하거나 이벤트 옵션을 지정하기 편합니다.
- **상태 객체:** `projectState`에는 프로젝트의 상태, 저장소 목록, 오류 메시지, 선택 언어처럼 서로 관련된 값을 함께 둡니다. 각각을 일반 변수로 선언해도 동작하지만, 값이 흩어지지 않아 기능의 현재 상태를 한곳에서 파악하고 관리하기 쉽습니다. 객체의 값이 바뀌어도 화면이 자동으로 바뀌지는 않으므로 `renderProjects()`를 호출해 DOM을 갱신합니다.
- **모바일 퍼스트:** 작은 화면의 기본 레이아웃부터 만든 뒤, `min-width` 미디어 쿼리로 화면이 넓을 때 열과 메뉴를 확장합니다. 좁은 화면에서 콘텐츠가 잘리거나 넘치는 문제를 먼저 막고, 데스크톱 스타일을 추가하는 방식이라 다양한 화면 크기에 대응하기 쉽습니다.

## 코드 흐름 따라가기

### 프로젝트 필터: 이벤트 → 상태 → 화면

1. `projectFilters`에 등록된 `click` 이벤트가 어떤 언어 버튼이 눌렸는지 확인합니다.
2. 버튼의 언어 값을 `projectState.selectedLanguage`에 저장합니다.
3. `renderProjects()`가 전체 저장소에서 선택된 언어와 일치하는 항목을 `filter()`로 고릅니다.
4. 선택된 배열을 `map()`으로 프로젝트 카드 HTML로 바꾸고, `projectsGrid.innerHTML`에 넣어 화면을 갱신합니다.

### GitHub API: 비동기 성공과 실패

`loadProjects()`는 먼저 상태를 `loading`으로 바꾸고 로딩 화면을 렌더링합니다. 다음으로 `await fetch(...)`를 실행해 응답을 기다립니다. 응답이 정상이면 JSON을 읽고 저장소 목록인지 확인한 뒤, fork·보관된 저장소 등을 `filter()`로 제외하고 `success` 또는 `empty` 상태를 설정합니다. 요청 실패, API 오류 응답, 잘못된 데이터는 `catch`에서 `error` 상태와 메시지로 바꾸며, 마지막 렌더링은 현재 상태에 맞는 안내나 카드를 표시합니다.

### 배열에서 카드 UI까지

1. GitHub 응답 배열을 `filter()`로 정리해 표시할 저장소만 남깁니다.
2. 언어 필터가 선택되면 다시 `filter()`를 적용해 해당 언어의 저장소만 고릅니다.
3. `map()`이 각 저장소를 `createProjectCard()`에 전달해 카드 HTML로 변환합니다.
4. `join("")`으로 카드 문자열을 합쳐 프로젝트 목록 영역에 렌더링합니다.

### Flexbox와 Grid 선택

Flexbox는 한 방향 정렬에, Grid는 행과 열을 함께 배치하는 데 사용했습니다. 그래서 내비게이션·버튼 행·푸터 링크처럼 한 줄로 정렬되는 곳에는 Flexbox를 적용하고, 기술·프로젝트 카드처럼 화면 크기에 따라 열 수가 달라지는 곳에는 Grid를 적용했습니다. 넓은 화면의 Hero와 연락처 영역도 두 열 배치가 필요해 Grid를 사용합니다.

## 동작 확인

- **반응형:** 모바일(390px), 태블릿(768px), 데스크톱(1280px) 뷰포트에서 레이아웃을 확인했습니다. 모바일 메뉴와 넓은 화면의 다열 레이아웃이 각 화면 크기에 맞게 전환됩니다.
- **테마 및 인터랙션:** 다크/라이트 토글 선택은 새로고침 후에도 유지됩니다. 햄버거 메뉴, 스크롤 등장 애니메이션, 맨 위로 가기 버튼도 동작합니다.
- **GitHub API:** 저장소가 Projects 영역에 표시되며, 로딩·오류·빈 결과 상태를 구분해 안내합니다.
- **폼 검증:** 필수 입력값을 비우고 제출하거나 이메일 형식이 올바르지 않으면 해당 입력란과 오류 메시지로 피드백합니다.

## 개인 정보 설정

<<<<<<< HEAD
`js/script.js` 상단의 `GITHUB_USERNAME`, `CONTACT_EMAIL`을 변경하면 됩니다. Formspree를 통한 실제 전송을 활성화하려면 같은 파일의 `FORMSPREE_ENDPOINT`에 Formspree에서 발급한 endpoint를 설정해야 합니다. endpoint가 비어 있으면 폼은 설정 오류를 표시하고 성공으로 처리하지 않습니다.
=======
`js/app.js` 상단의 `GITHUB_USERNAME`, `CONTACT_EMAIL`을 변경하면 됩니다. Formspree 폼 엔드포인트는 `index.html`의 문의 폼 `action` 속성에서 변경할 수 있습니다. 현재 값은 이 저장소 소유자의 공개 저장소와 연락처입니다.
>>>>>>> 5cad666 (feat: Formspree 연동 결과 추가)

## 로컬 개발

1. VS Code에서 `codyssey-1-1` 폴더를 엽니다.
2. Extensions에서 **Live Server**를 설치합니다.
3. `index.html`을 열고 **Go Live**를 선택하거나 우클릭 후 **Open with Live Server**를 선택합니다.
4. GitHub 저장소는 인터넷 연결이 필요합니다. 브라우저 개발자 도구의 Console에서 요청 오류를 확인할 수 있습니다.

## 반응형 기준

- 기본 스타일은 모바일 우선으로 작성했습니다.
- 768px 이상: 태블릿/넓은 화면용 내비게이션과 2열 레이아웃
- 1024px 이상: 데스크톱 컨테이너와 다열 카드 레이아웃
- **성능 최적화:** 작은 화면의 기본 CSS를 먼저 적용하고 필요한 화면에서만 미디어 쿼리로 확장하므로, 모바일에서 불필요한 데스크톱 레이아웃 규칙을 먼저 적용하지 않습니다.
- **진입점 단순화:** 기본 레이아웃을 한 곳에서 정의한 뒤 `min-width` 기준으로 변경점만 덧붙여, 화면 크기별 중복 규칙과 유지보수 부담을 줄입니다.

## GitHub 저장소 및 Pages 배포

- 저장소: [https://github.com/strsrt/codyssey-1-1](https://github.com/strsrt/codyssey-1-1)
- 배포된 사이트: [https://strsrt.github.io/codyssey-1-1/](https://strsrt.github.io/codyssey-1-1/)

배포된 사이트에서 포트폴리오와 GitHub 저장소 목록이 표시되는 것을 확인했습니다. `.github/workflows/pages.yml`은 `main` 브랜치에 푸시되거나 수동 실행될 때 GitHub Pages 배포를 수행합니다. 최초 배포 시 저장소의 **Settings → Pages → Build and deployment**에서 GitHub Actions를 선택해야 합니다.

## 제출 스크린샷

제출용 데스크톱·모바일·다크모드 스크린샷은 아직 추가되지 않았습니다. `images/portfolio-preview.png`는 현재 README 미리보기 이미지입니다.
