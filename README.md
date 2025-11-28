# 팔리는 랜딩페이지

9년 차 셀러의 '팔리는' 랜딩페이지 제작 서비스 마케팅 페이지입니다.

## 미리보기

[라이브 데모 보기](#) _(배포 후 링크 추가)_

## 기능

- **반응형 디자인**: 모바일, 태블릿, 데스크탑 완벽 지원
- **고정 네비게이션**: 스크롤 시 배경 변경, 현재 섹션 하이라이트
- **후기 슬라이더**: 자동 슬라이드, 터치/스와이프 지원
- **FAQ 아코디언**: 클릭으로 펼치기/접기
- **폼 유효성 검증**: 실시간 입력 검증
- **스크롤 애니메이션**: Intersection Observer 활용
- **맨 위로 버튼**: 스크롤 시 나타남

## 기술 스택

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- FormSubmit (이메일 전송)

## 폴더 구조

```
my-landing-page/
├── index.html          # 메인 HTML
├── css/
│   └── styles.css      # 스타일시트
├── js/
│   └── script.js       # JavaScript
├── images/             # 이미지 파일
├── README.md           # 프로젝트 설명
├── .gitignore          # Git 제외 파일
└── netlify.toml        # Netlify 배포 설정
```

## 로컬 실행

### 방법 1: VS Code Live Server

1. VS Code에서 폴더 열기
2. Live Server 확장 설치
3. `index.html` 우클릭 → "Open with Live Server"

### 방법 2: Python 서버

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

브라우저에서 `http://localhost:8000` 접속

### 방법 3: Node.js 서버

```bash
npx serve
```

## 배포 방법

### GitHub Pages

1. GitHub에 레포지토리 생성
2. 코드 푸시
3. Settings → Pages → Source: main branch
4. `https://username.github.io/my-landing-page` 에서 확인

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/my-landing-page.git
git push -u origin main
```

### Netlify

1. [Netlify](https://netlify.com) 가입
2. "New site from Git" 클릭
3. GitHub 연결 및 레포지토리 선택
4. Deploy 클릭

**또는** 드래그 앤 드롭:
- Netlify 대시보드에서 폴더를 드래그하면 즉시 배포

### Vercel

```bash
npm i -g vercel
vercel
```

## 커스터마이징

### 색상 변경

`css/styles.css`의 `:root` 변수 수정:

```css
:root {
    --primary: #FF6B35;      /* 메인 색상 */
    --primary-dark: #E55A24; /* 호버 색상 */
    --secondary: #2563EB;    /* 보조 색상 */
}
```

### 이메일 설정

`index.html`에서 FormSubmit 주소 변경:

```html
<form action="https://formsubmit.co/your-email@example.com" method="POST">
```

실제 이메일 주소로 변경하면 폼 제출 시 이메일을 받을 수 있습니다.

## 브라우저 지원

- Chrome (최신 2버전)
- Firefox (최신 2버전)
- Safari (최신 2버전)
- Edge (최신 2버전)

## 라이선스

MIT License

## 작성자

서준 - 팔리는 페이지 제작 서비스

---

**미르엔 | 보뚜아 | 일상공작소** 운영
