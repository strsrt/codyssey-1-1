# 포트폴리오 웹사이트

외부 라이브러리 없이 HTML, CSS, JavaScript로 만든 반응형 포트폴리오입니다.

## 내 정보 설정

`script.js` 상단의 설정값을 변경하세요.

```js
const GITHUB_USERNAME = "strsrt";
const CONTACT_EMAIL = "dktktkddhks@gmail.com";
```

- `GITHUB_USERNAME`: 공개 저장소를 표시할 GitHub 아이디
- `CONTACT_EMAIL`: 연락처와 문의 메일의 받는 주소

`index.html`의 소개 문구와 기술 목록도 본인에게 맞게 수정할 수 있습니다.

## 로컬에서 확인하기

`index.html`을 브라우저에서 열거나, 폴더에서 간단한 정적 서버를 실행합니다.
GitHub API는 인터넷 연결이 필요합니다.

## GitHub Pages 배포

1. 이 폴더의 파일을 GitHub 저장소의 기본 브랜치에 올립니다.
2. 저장소에서 **Settings → Pages**를 엽니다.
3. **Build and deployment**에서 **Deploy from a branch**를 선택합니다.
4. 배포할 브랜치와 `/ (root)` 폴더를 선택하고 저장합니다.
5. Pages 설정 화면에 표시된 URL에서 사이트를 확인합니다.

저장소가 프로젝트 저장소라면 URL은 보통 `https://<사용자명>.github.io/<저장소명>/` 형식입니다.

## 구현 기능

- 반응형 Hero, About, Skills, Projects, Contact, Footer 섹션
- 다크 모드 및 로컬스토리지 설정 유지
- 모바일 내비게이션, 부드러운 이동, 스크롤 진입 애니메이션
- GitHub 저장소 로딩, 오류, 빈 상태 표시
- 연락 폼 입력 검증 및 메일 앱 연결
