<div align="center">

# 🙋 나를 소개하는 웹페이지

### 라이브러리 없이 HTML · CSS · JavaScript 만으로 만든 반응형 포트폴리오 — 누르면 화면이 바뀌는 원리를 손으로 익힌다

![Mission](https://img.shields.io/badge/Mission-B1--1%20%C2%B7%20185010-222222)
![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Flex%20%C2%B7%20Grid%20%C2%B7%20Variables-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B%20%C2%B7%20no%20framework-F7DF1E?logo=javascript&logoColor=black)
![Deps](https://img.shields.io/badge/Dependencies-none%20(Pretendard%20%C2%B7%20Font%20Awesome%20CDN)-6A6A6A)
![Node tests](https://img.shields.io/badge/Node%20unit%20tests-12%20passed-2EA44F)
![Browser tests](https://img.shields.io/badge/Browser%20tests-22%20passed%20%C2%B7%201%20live%20opt--in-2EA44F)
![Bonus](https://img.shields.io/badge/Bonus-3%2F4-FF385C)

경남 AI 올인원 과정 · AI/SW 기초 · 웹 기초와 프론트엔드

![데스크톱 첫 화면](docs/screenshots/desktop-hero.png)

| 🖥️ 데스크톱 | 📱 모바일(메뉴 열림) | 🌙 다크 모드 |
|:---:|:---:|:---:|
| [<img src="docs/screenshots/desktop.png" width="260" alt="데스크톱 전체 화면 — Hero, About, Skills, Projects 카드 7개, Contact 폼, Footer">](docs/screenshots/desktop.png) | [<img src="docs/screenshots/mobile-menu.png" width="150" alt="휴대폰 폭에서 햄버거 버튼을 눌러 세로 메뉴가 펼쳐진 화면">](docs/screenshots/mobile-menu.png) | [<img src="docs/screenshots/dark.png" width="260" alt="다크 모드로 바꾼 데스크톱 전체 화면">](docs/screenshots/dark.png) |

</div>

---

## 🧒 쉽게 말하면

> 웹페이지는 **가게** 하나와 같다.
> **HTML** 은 건물의 뼈대(입구·진열대·계산대가 어디 있는지), **CSS** 는 인테리어(색·간격·조명), **JavaScript** 는 **직원**이다.
> 손님이 벨(버튼)을 누르면 직원이 장부(**상태**)를 고치고, 장부대로 가게 모습(**화면**)을 바꾼다. 이 과제는 그 「벨 → 장부 → 모습」 고리를 직접 만들어 보는 것이다.

| 손님이 하는 일(이벤트) | 직원이 고치는 장부(상태) | 바뀌는 가게 모습(화면) |
|---|---|---|
| 🌙 버튼 누르기 | 테마 = 밝음 → 어두움 | 페이지 전체 색이 어두워진다(새로고침해도 기억) |
| ☰ 버튼 누르기 | 메뉴 = 닫힘 → 열림 | 휴대폰에서 메뉴가 펼쳐진다 |
| 페이지 열기 | 프로젝트 = 불러오는 중 → 성공/없음/실패 | 빙글빙글 → 카드 / 「없습니다」 / 「다시 시도」 |
| 폼에 글자 치기 | 칸마다 에러 = 있음/없음 | 칸 바로 아래 빨간 안내 문구가 생기거나 사라진다 |
| 언어 버튼 누르기 | 필터 = 전체 → Python | Python 카드만 남는다 |

> [!TIP]
> **처음이면 [준비물](#-준비물) → [따라 하기](#-따라-하기) 두 절만 보면 된다.** 그 아래 1~10절은 과제 채점용 기록(요구사항별 구현 위치와 증거)이다.

## 📚 목차
- 처음 하는 사람: [쉽게 말하면](#-쉽게-말하면) · [준비물](#-준비물) · [따라 하기](#-따라-하기) · [용어 사전](#-용어-사전)
- 과제 기록: [1. 기본 구성](#1-프로젝트-기본-구성) · [2. HTML](#2-html-구조-시맨틱-마크업) · [3. CSS](#3-css-스타일링-레이아웃--반응형) · [4. JS 기초](#4-javascript-기초-dom--이벤트) · [5. 인터랙션](#5-인터랙션-구현) · [6. 폼](#6-폼-ux) · [7. ES6+](#7-es6-문법--배열-메서드) · [8. API](#8-비동기-처리--api-연동) · [9. 상태 관리](#9-상태-관리-패턴) · [10. 배포](#10-배포)
- 정리: [설명](#-설명) · [보너스](#-보너스) · [자동 점검](#-자동-점검) · [코드 리뷰 기록](#-코드-리뷰ocr-기록) · [이렇게 해석했다](#-이렇게-해석했다) · [파일 구성](#-파일-구성)

## 🧰 준비물
꼭 필요한 건 **브라우저와 편집기** 두 개뿐이다. 나머지는 「자동 점검」을 해 보고 싶을 때만 쓴다.

| 필요한 것 | 어떻게 확인하나 | 없으면 |
|---|---|---|
| 💻 컴퓨터 1대 | Windows · macOS · Linux 아무거나 | — |
| 🌐 Chrome 브라우저(최신) | 주소창에 `chrome://version` → 버전 숫자가 보이면 OK | [google.com/chrome](https://www.google.com/chrome/) 에서 설치 |
| 📝 VS Code | 시작 메뉴(맥은 `⌘ + Space`)에서 `Visual Studio Code` 검색 | [code.visualstudio.com](https://code.visualstudio.com/) 에서 설치 |
| 🔌 VS Code 확장 **Live Server** | VS Code 왼쪽 네모 4개(확장) 아이콘 → `Live Server` 검색 → 「Ritwick Dey」 것이 설치돼 있나 | 같은 화면에서 **Install** |
| ⌨️ 터미널(글자로 명령을 치는 창) — *대안·선택* | Windows: 시작 메뉴에서 `PowerShell` · macOS: `⌘ + Space` → `터미널` · Linux: `Ctrl + Alt + T` · VS Code 안에서는 메뉴 **Terminal → New Terminal** | 모든 컴퓨터에 이미 있다 |
| 🐍 Python 3 — *Live Server 대신 쓸 때만* | 터미널에 `python3 --version`(Windows 는 `python --version`) → `Python 3.x.x` | [python.org](https://www.python.org/downloads/) 에서 설치(Windows 는 「Add python.exe to PATH」 체크) |
| 🟩 Node.js 18 이상 — *자동 점검(단위 테스트)할 때만* | `node --version` → `v18` 이상 | [nodejs.org](https://nodejs.org/) 에서 LTS 설치 |

- 설치할 라이브러리(npm 패키지 등)는 **없다**. 한글 글꼴(Pretendard)과 아이콘(Font Awesome)은 인터넷 주소(CDN)에서 바로 불러온다 — 미션이 허용한 두 가지다.
- 인터넷이 연결돼 있어야 Projects 카드(GitHub API)·글꼴·아이콘이 보인다.
- 이 문서의 명령은 macOS·Linux 기준으로 `python3` 라고 썼다. **Windows 에서는 `python3` 대신 `python` 이라고 친다.**

## 🚶 따라 하기
천천히 해도 15분이면 끝난다. 각 단계마다 **할 것 → 나와야 하는 화면 → 무슨 뜻인지** 순서로 적었다.

1. **파일을 받는다.** GitHub 저장소 페이지에서 초록색 **[Code]** 버튼 → **[Download ZIP]** → 압축을 푼다. (지금은 GitHub 에 올리기 전 초안이라, 올린 뒤 이 자리에 주소가 들어간다.)
   🆘 압축을 푼 폴더 안에 `index.html` 과 `css` · `js` · `images` 폴더가 **함께** 있어야 한다. `index.html` 만 따로 옮기면 디자인이 다 빠진다.

2. **VS Code 로 폴더를 연다.** VS Code 메뉴 **File → Open Folder…** → 압축 푼 폴더를 고른다. 왼쪽 탐색기에 아래 이름들이 보이면 성공이다.
   👀 탐색기에 보여야 하는 것(폴더는 접혀 있어도 되고, 점으로 시작하는 `.github` · `.nojekyll` 이 같이 보여도 정상이다):
   ```text
   css/  docs/  images/  js/  tests/  index.html  README.md
   ```

3. **Live Server 로 연다.** 탐색기에서 `index.html` 을 **오른쪽 클릭 → Open with Live Server**(또는 VS Code 오른쪽 아래 상태 표시줄의 **Go Live**).
   👀 Chrome 이 저절로 열리고 주소가 `http://127.0.0.1:5500/index.html` 처럼 된다(5500 은 Live Server 의 기본 번호라 컴퓨터마다 다를 수 있다). 「안녕하세요, dicia-jhoh 입니다.」 화면이 나오면 성공.
   💬 무슨 뜻? Live Server 는 내 컴퓨터를 아주 작은 웹 서버로 만들어 주고, 파일을 저장할 때마다 **브라우저를 자동으로 새로고침**한다. 코드를 고치고 `Ctrl + S` 만 누르면 바로 결과가 보인다.
   🆘 `index.html` 을 더블클릭해서 `file:///…` 주소로 열어도 대부분 동작하지만, 브라우저 보안 규칙 때문에 일부 기능이 다르게 굴 수 있다. **서버로 여는 습관**을 들인다.

   **Live Server 가 없을 때(대안)** — VS Code 터미널에서 파이썬 내장 서버를 켠다.
   ```bash
   # 지금 폴더를 8010번 문으로 여는 작은 웹 서버 (Windows 는 python -m http.server 8010)
   python3 -m http.server 8010
   ```
   👀 터미널에 아래 줄이 나오면 서버가 켜진 것이다. 그다음 브라우저 주소창에 `http://localhost:8010` 을 친다.
   ```text
   Serving HTTP on 0.0.0.0 port 8010 (http://0.0.0.0:8010/) ...
   ```
   페이지를 열면 같은 터미널에 「누가 어떤 파일을 가져갔는지」가 한 줄씩 찍힌다(정상이다).
   ```text
   127.0.0.1 - - [21/Oct/2026 21:03:29] "GET / HTTP/1.1" 200 -
   127.0.0.1 - - [21/Oct/2026 21:03:29] "GET /css/style.css HTTP/1.1" 200 -
   ```
   🆘 `Address already in use` 가 나오면 8010 번을 다른 프로그램이 쓰고 있다 → `python3 -m http.server 8011` 처럼 숫자를 바꾼다. 서버는 다 보고 나서 터미널에서 `Ctrl + C` 로 끈다.

4. **인터랙션 6가지를 눌러 본다.** 아래 표를 위에서부터 하나씩 해 본다.

   | 할 것 | 👀 나와야 하는 모습 |
   |---|---|
   | 오른쪽 위 🌙 버튼 클릭 | 페이지 전체가 어두워지고 버튼이 ☀️ 로 바뀐다 |
   | 그 상태로 `F5`(새로고침) | **어두운 채로** 다시 열린다(브라우저가 기억) |
   | 마우스 휠을 조금(60px 이상) 내리기 | 투명하던 위쪽 메뉴 줄에 **배경색과 그림자**가 생긴다 |
   | 더 내리기(300px 이상) | 오른쪽 아래에 **↑ 동그란 버튼**이 나타난다 → 누르면 맨 위로 부드럽게 올라간다 |
   | 위 메뉴 「연락」 클릭 | 한 번에 뚝 떨어지지 않고 Contact 까지 **부드럽게 미끄러져** 간다 |
   | 아래로 내려가며 보기 | 제목·카드가 **아래에서 살짝 떠오르며** 나타난다(스크롤 애니메이션) |
   | `F12` → 왼쪽 위 📱 아이콘(기기 툴바) → 폭 390 | 메뉴 글자가 숨고 **☰ 햄버거 버튼**이 생긴다 → 누르면 메뉴가 펼쳐지고, 한 번 더 누르면 닫힌다 |

   💬 무슨 뜻? 이 하나하나가 「이벤트(클릭·스크롤) → 상태 변경 → 화면 업데이트」다. 어느 파일 몇째 줄인지는 [5. 인터랙션 구현](#5-인터랙션-구현)에 표로 있다.
   🆘 다크 모드가 새로고침 뒤 풀리면 브라우저가 **시크릿 창**이거나 사이트 데이터 저장을 막아 둔 것이다. 일반 창에서 다시 해 본다.

5. **문의 폼을 일부러 틀려 본다.** 맨 아래 Contact 에서 아무것도 안 쓰고 **[보내기]** 를 누른다.
   👀 각 칸 **바로 아래**에 빨간 글씨가 나온다(실제 화면 그대로).
   ```text
   이름을 입력해 주세요.
   이메일을 입력해 주세요.
   메시지를 입력해 주세요.
   ```
   이제 이메일 칸에 `abc` 라고 쳐 본다. 치는 동안 안내 문구가 바로 바뀐다.
   ```text
   올바른 이메일 형식이 아닙니다. (예: name@example.com)
   ```
   세 칸을 바르게 채우고(이메일은 `learner@example.com` 처럼, 메시지는 10자 이상) 다시 **[보내기]**.
   ```text
   ✅ 메시지가 접수되었습니다. 감사합니다! (연습용 폼이라 실제로 전송되지는 않습니다)
   ```
   💬 무슨 뜻? 원래 폼을 제출하면 페이지가 새로고침되며 다른 주소로 넘어간다. `event.preventDefault()` 로 그걸 막고, 대신 JS 가 검사해서 결과를 보여 준다. 실제 메일 발송(Formspree 등)은 외부 계정이 필요해 하지 않았다.

6. **Projects 의 상태 4가지를 본다.** 주소 끝에 `?demo=…` 를 붙이면 GitHub 을 부르지 않고 그 상태를 일부러 만든다(시간당 60회 제한을 아끼는 연습용 스위치).

   | 주소(서버 주소 뒤에 붙인다) | 👀 Projects 섹션 모습 |
   |---|---|
   | `/`(아무것도 안 붙임) | 진짜 GitHub 저장소 카드가 보인다(지금은 7개) |
   | `/?demo=loading` | 빙글빙글 스피너 + `로딩 중...` (계속 이 상태) |
   | `/?demo=empty` | `표시할 프로젝트가 없습니다.` |
   | `/?demo=error` | `프로젝트를 불러올 수 없습니다.` + **[다시 시도]** 버튼 |
   | `/?demo=ratelimit` | 위와 같은 에러 + `GitHub API 요청 한도(인증 없이 시간당 60회)를 넘었습니다. … (HTTP 403)` |

   💬 무슨 뜻? 실제 서비스는 늘 성공하지 않는다. 기다리는 중·비었음·실패를 **각각 다른 화면**으로 보여 주는 게 이 과제의 핵심이다. 각 상태의 실제 스크린샷은 [8. 비동기 처리 & API 연동](#8-비동기-처리--api-연동)에 있다.
   🆘 `/` 인데도 에러가 나오면 진짜로 한도를 넘었거나 인터넷이 끊긴 것이다. 메시지에 적힌 시각 이후에 **[다시 시도]** 를 누른다.

7. **(선택) 자동 점검을 돌린다.** Node.js 가 있으면 터미널에서 아래 한 줄로 핵심 함수·원문 제약 12가지를 검사한다.
   ```bash
   # tests/ 폴더의 단위 테스트 실행 — 설치할 것 없음
   node --test tests/
   ```
   👀 마지막에 이렇게 나오면 전부 통과다.
   ```text
   ℹ tests 12
   ℹ suites 0
   ℹ pass 12
   ℹ fail 0
   ```
   브라우저까지 띄워 클릭을 대신 해 보는 점검(22개)은 [자동 점검](#-자동-점검) 절에 있다.

8. **끝!** 여기까지 했으면 이 과제가 요구하는 기능을 전부 직접 본 것이다. 서버를 켰다면 터미널에서 `Ctrl + C` 로 끈다.

---

## 1. 프로젝트 기본 구성
> 🧒 뼈대(HTML)·옷(CSS)·움직임(JS)·그림(images)을 **서랍별로 나눠** 담았다. 섞어 두면 나중에 찾기 어렵다.

```text
.
├── index.html          # 메인 페이지 (뼈대)
├── css/style.css       # 모든 스타일 (외부 스타일시트 하나)
├── js/                 # 역할별로 나눈 스크립트 6개 — 전부 defer
│   ├── utils.js        #   설정값(기준 px·threshold) + 순수 함수(검증·카드 HTML·필터)
│   ├── theme.js        #   다크 모드
│   ├── nav.js          #   햄버거·부드러운 스크롤·스크롤 탑·내비 배경·스크롤 애니메이션
│   ├── typing.js       #   (보너스) 타이핑 효과
│   ├── projects.js     #   GitHub API 4상태 + 언어 필터
│   └── form.js         #   문의 폼 검증
├── images/             # 직접 그린 SVG (logo.svg, profile.svg)
├── docs/screenshots/   # 제출용 스크린샷
├── tests/              # 자동 점검(Node 단위 + 브라우저)
├── .github/workflows/pages.yml   # GitHub Pages 자동 배포
└── .nojekyll           # Pages 가 파일을 가공하지 않고 그대로 내보내게
```

- `index.html` 의 `<head>` 에서 `<link rel="stylesheet" href="css/style.css">` 와 `<script src="js/….js" defer></script>` 6줄로 연결했다.
- 개발 환경: VS Code + Live Server(따라 하기 3단계). 이 초안을 만든 PC 에서는 같은 역할로 `python3 -m http.server 8010` 을 썼다(Live Server 와 똑같이 폴더를 웹 서버로 연다. 자동 새로고침만 없다).

## 2. HTML 구조 (시맨틱 마크업)
> 🧒 「여기는 머리말, 여기는 본문, 여기는 꼬리말」이라고 **이름표가 붙은 상자**를 쓴다. `div` 는 이름표 없는 상자라 사람도 검색엔진도 화면 읽기 프로그램도 구분을 못 한다.

| 태그 | 어디에 썼나 |
|---|---|
| `<header>` | 맨 위 고정 바 `#site-header` |
| `<nav>` | 로고 + 메뉴 + 다크 모드·햄버거 버튼 (`aria-label="주 메뉴"`) |
| `<main>` | Hero ~ Contact 전체 |
| `<section>` | `#hero` · `#about` · `#skills` · `#projects` · `#contact` (각각 `aria-labelledby` 로 제목과 연결) |
| `<article>` | Skills 카드 6개, Projects 카드(JS 가 저장소마다 하나씩 생성) |
| `<figure>` + `<figcaption>` | About 의 프로필 이미지와 설명 |
| `<footer>` | 저작권 `© 2026 dicia-jhoh` + GitHub · Codyssey 링크 |

- **섹션 6개**: Hero(인사말 + CTA 버튼 「프로젝트 보기」「연락하기」), About(자기소개 + `images/profile.svg`), Skills(기술 6개), Projects(GitHub API 카드), Contact(문의 폼), Footer(저작권·소셜 링크).
- **nav 앵커**: `<a href="#about">소개</a>` · `#skills` · `#projects` · `#contact`. 로고는 `#hero` 로 간다.
- **alt**: 로고 `dicia-jhoh 로고 — 꺾쇠 괄호 모양`, 프로필 `노트북 앞에서 웃고 있는 dicia-jhoh 의 일러스트 프로필 아바타`. 아이콘 글꼴(`<i>`)은 꾸밈이라 `aria-hidden="true"`.
- **label for-id**: `for="contact-name"`↔`id="contact-name"`, `contact-email`, `contact-message` 3쌍. 에러 문구는 `aria-describedby` 로 그 칸에 묶었다.
- 증거: 브라우저 점검 `test_semantic_structure_alt_and_labels` 가 태그·섹션 5개·nav 앵커 순서·alt 4자 이상·label 3쌍을 확인한다.

## 3. CSS 스타일링 (레이아웃 & 반응형)
> 🧒 색·글꼴·간격을 **변수 한곳**에 적어 두고 모두 그걸 쓴다. 다크 모드는 그 변수 값만 통째로 바꿔 끼우는 것이다.

| 요구 | 구현(`css/style.css`) |
|---|---|
| 외부 스타일시트 | `css/style.css` 하나. 인라인 `style="…"` 0건(단위 테스트가 검사) |
| `:root` 변수 | 색 `--color-*` 13개, 폰트 `--font-sans` · `--fs-*`, 간격 `--space-xs`~`--space-2xl`, `--radius` · `--header-height` |
| `[data-theme="dark"]` | 같은 이름의 색 변수를 어두운 값으로 다시 정의. `theme.js` 가 `<html data-theme="dark">` 를 붙이면 전체가 바뀐다 |
| 네비 Flexbox | `.nav { display: flex; justify-content: space-between }` — 로고 왼쪽, 메뉴·버튼 오른쪽 |
| Projects Grid | `.projects-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)) }` |
| 모바일 퍼스트 | 기본 규칙이 휴대폰. `@media (min-width: 768px)` 태블릿, `@media (min-width: 1024px)` 데스크톱에서 **덧붙인다** |
| 햄버거 | 기본은 `.nav__menu { display: none }` + 햄버거 보임 → 768px 이상에서 메뉴 가로 펼침 + 햄버거 숨김 |
| hover + transition | `.btn:hover`(살짝 떠오름) · `.skill:hover` · `.project-card:hover`(6px 떠오름 + 그림자 진해짐), 전부 `transition: … 0.25s ease` |
| box-shadow | 카드에 `--shadow-card`, hover 때 `--shadow-card-hover` |

폭별로 실제 브라우저에서 잰 열 수(카드 6개를 넣고 `getComputedStyle` 로 측정):

| 화면 폭 | Projects 카드 열 | Skills 열 | 햄버거 |
|---:|:---:|:---:|:---:|
| 390px (휴대폰) | 1 | 1 | 보임 |
| 768px (태블릿 시작) | 2 | 2 | 숨김 |
| 1024px (데스크톱 시작) | 3 | 3 | 숨김 |
| 1440px | 3 | 3 | 숨김 |

> [!NOTE]
> Projects 는 `auto-fit` 이라 브레이크포인트 없이도 **들어갈 만큼** 열을 만든다(767px 에서 이미 2열). Skills 는 일부러 브레이크포인트로 1→2→3 열을 정했다 — 두 방식을 비교해 보려고 다르게 썼다.

## 4. JavaScript 기초 (DOM & 이벤트)
> 🧒 JS 는 ① 바꿀 요소를 **찾고**(querySelector) ② 무슨 일이 생기면 알려 달라고 **등록**하고(addEventListener) ③ 그때 요소를 **고친다**(textContent·classList).

| 요구 | 실제로 쓴 곳 |
|---|---|
| `defer` | `index.html` 의 `<script>` 6개 전부 — 단위 테스트가 하나라도 빠지면 실패 |
| `const` / `let` 만 | `var` 0건(단위 테스트가 `js/` 전체를 검사). 바뀌는 값만 `let`(`ticking`, `latestRequest`, 타이핑 위치) |
| `onclick` 속성 대신 `addEventListener` | HTML 의 `onclick=` 0건. 모든 연결은 `addEventListener` |
| `querySelector` / `querySelectorAll` | `document.querySelector('#theme-toggle')`, `document.querySelectorAll('a[href^="#"]')`, `document.querySelectorAll('.reveal')` |
| `textContent` | 폼 에러·성공 문구(`form.js`), 타이핑 글자(`typing.js`), 푸터 연도(`nav.js`) |
| `innerHTML` | Projects 카드·필터 버튼·상태 상자(`projects.js`). 외부 문자열은 반드시 `escapeHTML()` 을 거친다 |
| `classList.add` / `remove` / `toggle` | `header.classList.add('is-scrolled')` · `remove(...)` · `menu.classList.toggle('active')` |
| `click` | 다크 모드·햄버거·앵커·스크롤 탑·다시 시도·필터 |
| `submit` | 문의 폼 |
| `scroll` | 내비 배경 + 스크롤 탑 버튼(`nav.js`, requestAnimationFrame 으로 한 프레임에 한 번) |
| `input` | 폼 칸에 글자를 칠 때마다 다시 검사 |
| `event.preventDefault()` | 폼 제출(페이지 이동 막기), 앵커 클릭(순간 이동 대신 부드럽게) |

## 5. 인터랙션 구현
> 🧒 아래 6가지 모두 「사용자가 뭔가 함 → 클래스 하나를 붙이거나 뗌 → CSS 가 모습을 바꿈」이다. **기준값은 `js/utils.js` 의 `PortfolioConfig` 한곳**에 모았다.

| # | 인터랙션 | 기준값 | 구현 위치 | 자동 점검 |
|---|---|---|---|---|
| 1 | 햄버거 메뉴 토글 | 768px 미만에서만 보임 | `nav.js` — `menu.classList.toggle('active')` → `.nav__menu.active { display: flex }` | `test_hamburger_toggles_menu_on_mobile` |
| 2 | 부드러운 스크롤 | 고정 헤더 높이 64px 만큼 띄워 멈춤(`scroll-padding-top`) | `nav.js` — 앵커 클릭 `preventDefault()` → `scrollIntoView({ behavior: 'smooth' })` | `test_nav_link_scrolls_smoothly_to_section` (60ms 뒤에는 아직 이동 중인지 확인) |
| 3 | 스크롤 탑 버튼 | **300px 이상**에서 나타남 (`SCROLL_TOP_THRESHOLD = 300`) | `nav.js` — `classList.add('is-visible')`, 클릭 시 `scrollTo({ top: 0 })` | `test_scroll_thresholds_…` (299px 숨김 / 300px 보임 / 클릭 후 0) |
| 4 | 네비게이션 배경 변경 | **60px 이상**에서 배경·그림자 (`NAV_SCROLL_THRESHOLD = 60`) | `nav.js` — `header.classList.add('is-scrolled')` | 같은 테스트 (59px 투명 / 60px 배경) |
| 5 | 다크 모드 | 저장 키 `portfolio-theme`(`localStorage`) | `theme.js` — `themeState` → `setAttribute('data-theme', …)` | `test_dark_mode_toggle_persists_after_reload` (새로고침 2번) |
| 6 | 스크롤 애니메이션 | **threshold 0.2** — 요소가 20% 보이면 시작 (`REVEAL_THRESHOLD = 0.2`) | `nav.js` — `IntersectionObserver` 가 `.reveal` 에 `is-visible` 을 붙이고 관찰 해제 | `test_system_dark_css_fallback_matches_dark_tokens` | JS 가 테마를 붙이기 전 CSS 폴백 색·그림자 = 다크 모드 값 |
| `test_reveal_on_scroll_with_intersection_observer` |

- 「움직임 줄이기」를 켠 사용자(운영체제 접근성 설정)에게는 부드러운 스크롤·등장 애니메이션·타이핑을 끄고 바로 보여 준다(`prefers-reduced-motion`).
- 메뉴로 이동한 뒤 브라우저 **뒤로 가기**를 누르면 원래 보던 자리로 돌아온다(주소 기록을 스크롤 **전에** 남긴다 — 아래 코드 리뷰 기록 참고).
- 키보드만 쓰는 사람도 쓸 수 있게: 햄버거 `aria-expanded`, `Esc` 로 메뉴 닫기, 앵커 이동 후 그 섹션으로 포커스 이동, 「본문으로 건너뛰기」 링크.

## 6. 폼 UX
> 🧒 「한 번이라도 건드린 칸」만 검사 결과를 보여 준다. 페이지를 열자마자 빨간 글씨가 쏟아지면 놀라기 때문이다.

| 요구 | 구현 |
|---|---|
| 이름 · 이메일 · 메시지 | `#contact-name` · `#contact-email` · `#contact-message` |
| 필수값 검증 | 앞뒤 빈칸을 뺀(`trim`) 값이 비면 `○○을 입력해 주세요.` — 빈칸만 친 것도 막힌다 |
| 이메일 형식 | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` — `abc`, `a@b`, `a@b.c`, `a b@c.com`, `@site.com` 은 거절(단위 테스트) |
| 추가 규칙(해석) | 이름 2자 이상, 메시지 10자 이상 — 한 글자짜리 장난 제출을 막으려고 정했다 |
| 에러를 필드 근처에 | 각 칸 바로 아래 `<p class="field-error">`, 칸 테두리도 빨갛게(`.has-error`), `aria-invalid="true"` |
| 제출 | `form.addEventListener('submit', …)` → `event.preventDefault()` → 에러가 있으면 첫 에러 칸으로 포커스, 없으면 폼 비우고 성공 문구 |

브라우저 점검 `test_form_shows_errors_near_fields_then_success` 가 빈 제출 → 에러 3개(각자 자기 칸과 같은 상자 안), 잘못된 이메일, 고친 칸 에러가 `input` 으로 즉시 사라짐, 성공 문구, **주소가 바뀌지 않음**(preventDefault)을 확인한다.

## 7. ES6+ 문법 & 배열 메서드
> 🧒 같은 일을 더 짧고 덜 헷갈리게 쓰는 새 문법들이다. React 코드는 거의 전부 이 문법으로 쓰여 있다.

GitHub 이 주는 저장소 객체에는 필드가 80개 넘게 있다. 그중 카드에 필요한 것만 **구조분해 할당**으로 꺼내며 이름도 바꾼다(`js/utils.js` 의 `toRepoView`).
```js
const {
  name,
  html_url: url,                 // html_url 을 url 이라는 이름으로
  stargazers_count: stars = 0,   // 없으면 0
  updated_at: updatedAt,
} = repo;
```

원본 배열을 **filter → map → sort** 로 이어 카드용 배열을 만들고, 다시 **map** 으로 HTML 문자열을 만든다.
```js
// 포크(남의 저장소 복사본) 빼기 → 카드에 필요한 값만 → 최근 수정 순
const prepareRepos = (rawRepos) =>
  rawRepos
    .filter((repo) => repo && typeof repo === 'object' && !repo.fork)
    .map(toRepoView)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

gridEl.innerHTML = filterByLanguage(repos, filter).map(renderCardHTML).join('');
```

| 문법 | 어디서 |
|---|---|
| 화살표 함수 | 거의 모든 함수(`const renderTheme = () => { … }`), 이벤트 콜백 |
| 템플릿 리터럴 | 카드 HTML(`renderCardHTML`), 상태 상자(`statusTemplates`), 필터 버튼 — `` `<p>${escapeHTML(message)}</p>` `` |
| 구조분해 할당 | 위 `toRepoView`, `const { status, repos, error, filter } = projectsState`, 콜백 인자 `({ isIntersecting, target })`, `({ target })` |
| `map` | GitHub 데이터 → 카드 HTML, 언어 개수 → 필터 버튼 |
| `filter` | 포크 제외, 언어 필터(보너스) |
| `forEach` | 앵커 링크마다 리스너 연결, `.reveal` 요소 관찰, 폼 3칸 렌더, 언어 개수 세기 |
| 그 밖에 | 기본값 매개변수, 전개 연산자(`[...counts.entries()]`, `{ ...card, url }`), `??`, `Object.freeze`, `async/await` |

## 8. 비동기 처리 & API 연동
> 🧒 GitHub 에 「dicia-jhoh 의 저장소 목록 줘」라고 편지를 보내고, 답장이 올 때까지 「기다리는 중」 팻말을 세워 둔다. 답장이 오면 카드로 펼치고, 안 오면 「못 받았어요 + 다시 보내기」 팻말로 바꾼다.

- 엔드포인트: `https://api.github.com/users/dicia-jhoh/repos?per_page=100&sort=updated` (원문 `…/users/{본인아이디}/repos` 에 「100개까지·최근 순」 옵션만 붙였다).
- `js/projects.js` 의 `loadProjects` 가 `async` 함수다. `await fetch(…)` → `response.ok` 가 아니면 `throw` → `await response.json()` → `prepareRepos` → 상태 변경. 전체를 `try { … } catch (error) { … } finally { clearTimeout(timer) }` 로 감쌌다.
- 10초 안에 답이 없으면 `AbortController` 로 요청을 끊고 에러 상태로 보낸다.
- 한 번에 100개까지만 받는다. 저장소가 더 많으면(응답 헤더 `Link` 에 `rel="next"`) 다음 페이지를 부르는 대신 「최근 수정된 100개만 보여 줍니다」 안내를 띄운다 — 요청 한도를 아끼면서 잘린 사실은 숨기지 않는다.

```mermaid
stateDiagram-v2
    [*] --> loading: 페이지 열림
    loading --> success: 200 + 저장소 1개 이상
    loading --> empty: 200 + 0개(포크만 있어도)
    loading --> error: 네트워크 실패 · 10초 초과 · 403/404/500
    error --> loading: [다시 시도] 클릭
    success --> success: 언어 필터 클릭
```

| 상태 | 화면 | 증거 |
|---|---|---|
| 로딩 | 스피너 + `로딩 중...`, 그리드 `aria-busy="true"` | <img src="docs/screenshots/state-loading.png" width="360" alt="Projects 섹션에 스피너와 로딩 중 문구가 보이는 화면"> |
| 성공 | 카드 리스트(이름·설명·언어·Stars·Forks·수정일) + 언어 필터 | <img src="docs/screenshots/state-success.png" width="360" alt="진짜 GitHub API 로 받은 저장소 7개가 카드 3열로 보이는 화면"> |
| 빈 상태 | `표시할 프로젝트가 없습니다.` | <img src="docs/screenshots/state-empty.png" width="360" alt="표시할 프로젝트가 없습니다 문구가 보이는 화면"> |
| 에러 | `프로젝트를 불러올 수 없습니다.` + 이유 한 줄 + **[다시 시도]** | <img src="docs/screenshots/state-error.png" width="360" alt="프로젝트를 불러올 수 없습니다 문구와 다시 시도 버튼이 보이는 화면"> |
| 에러(403 레이트 리밋) | 위와 같고 이유가 「요청 한도 … HH:MM 이후 다시 시도 (HTTP 403)」 | <img src="docs/screenshots/state-ratelimit.png" width="360" alt="GitHub API 요청 한도를 넘었다는 에러와 다시 시도 버튼"> |

**레이트 리밋(시간당 60회) 처리** — GitHub 은 한도를 넘으면 `403` + 헤더 `x-ratelimit-remaining: 0` + 본문 `{"message": "API rate limit exceeded …"}` 를 준다.
`describeHttpError()` 는 헤더가 0 이거나 본문 message 에 `rate limit` 이 있으면 「요청 한도」 문구와 풀리는 시각(`x-ratelimit-reset`)을 보여 준다.
헤더는 CORS 로 노출된 것만 JS 가 읽을 수 있어서(GitHub 은 실제로 노출한다 — `access-control-expose-headers` 확인) 혹시 못 읽는 환경을 위해 본문으로 한 번 더 확인한다.

**안전장치** — 저장소 설명은 남이 쓸 수도 있는 글이라 `innerHTML` 에 넣기 전 `escapeHTML()` 로 `<` `>` 등을 글자로 바꾼다. 링크는 `https://github.com/` 으로 시작할 때만 쓴다. 테스트 데이터에 `<script>alert('xss')</script>` 를 넣어 **글자로만 보이고 실행되지 않는 것**을 확인했다(`test_api_success_renders_cards_without_forks`).

**상태를 마음대로 만들어 보는 법** — 따라 하기 6단계의 `?demo=loading|empty|error|ratelimit`. 이 스위치는 `fetch` 대신 같은 모양의 가짜 `Response` 를 돌려줄 뿐이라, 그 뒤 코드(상태 판정·화면 그리기)는 진짜와 **똑같은 길**을 지난다.

## 9. 상태 관리 패턴
> 🧒 화면을 직접 이리저리 고치지 않는다. **장부(상태 객체)만 고치고**, 「장부를 보고 화면을 그리는 함수」(render) 하나를 부른다. React 의 `useState` + 다시 그리기가 정확히 이 모양이다.

| # | 사용자 이벤트 | 상태(장부) | 렌더 함수 | 화면 변화 |
|---|---|---|---|---|
| 1 | 🌙 클릭 / 운영체제 테마 변경 | `themeState = { theme, source }` | `renderTheme()` | `data-theme` → CSS 변수 전체 교체, 아이콘·`aria-pressed` |
| 2 | 페이지 열림 / [다시 시도] | `projectsState.status` = loading → success·empty·error | `renderProjects()` | 스피너 / 카드 / 빈 문구 / 에러 + 버튼 |
| 3 | 폼 `input` · `focusout` · `submit` | `formState = { values, errors, touched, submitted }` | `renderForm()` | 칸 아래 에러 표시·숨김, 성공 문구 |
| 4 | 필터 버튼 클릭(보너스) | `projectsState.filter` | `renderProjects()` | 해당 언어 카드만 |
| 5 | ☰ 클릭 | 메뉴 열림 여부(`classList.toggle` 이 돌려주는 값) | `renderMenu(isOpen)` | 메뉴 표시, `aria-expanded` |

```mermaid
flowchart LR
    E["이벤트<br/>click · input · submit · scroll<br/>또는 fetch 완료"] --> S["상태 변경<br/>setProjectsState({ status: 'error' })<br/>formState.errors = validateContact(...)"]
    S --> R["render 함수<br/>상태만 보고 DOM 을 그린다"]
    R --> D["화면<br/>textContent · innerHTML · classList"]
    D -. "사용자가 보고 또 행동" .-> E
```

이렇게 나누면 좋은 점: 화면이 이상하면 **장부부터** 보면 된다(`#projects` 의 `data-state` 속성에 지금 상태가 늘 적혀 있다). 그리고 「다시 그리기」가 한 함수뿐이라 같은 상태면 늘 같은 화면이 나온다.

## 10. 배포
> 🧒 GitHub Pages 는 저장소에 올린 파일을 **그대로 웹사이트로** 띄워 주는 무료 서비스다. 이 사이트는 빌드할 게 없어서 파일만 올리면 된다.

- `.github/workflows/pages.yml` — `main` 에 push 하면(작업 시간 한도 10분) 공식 액션 `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4` 로 저장소 파일을 그대로 배포한다.
- `.nojekyll` — Pages 의 기본 가공기(Jekyll)를 꺼서 파일을 손대지 않고 내보낸다.
- 모든 경로가 상대 경로(`css/style.css`, `images/…`)라 `https://아이디.github.io/저장소이름/` 처럼 하위 폴더에 올라가도 깨지지 않는다.

배포 체크리스트(이 초안은 아직 GitHub 에 올리지 않았다):

- [x] 정적 파일만으로 동작(빌드 단계 없음)
- [x] Pages 워크플로 · `.nojekyll` 준비
- [x] README: 프로젝트 설명 · 사용 기술 · 스크린샷(데스크톱 · 모바일 · 다크 모드)
- [ ] ⏳ GitHub 에 저장소를 만들어 push → **Settings → Pages → Source: GitHub Actions**
- [ ] ⏳ **배포 URL: GitHub 에 올린 뒤 `https://dicia-jhoh.github.io/<repo>/`** — 올린 뒤 이 줄에 실제 주소를 적는다
- [ ] ⏳ 배포 주소에서 반응형 · 인터랙션 · API · 폼 검증을 따라 하기 4~6단계로 다시 확인

**사용 기술**: HTML5(시맨틱), CSS3(변수 · Flexbox · Grid · 미디어 쿼리 · transition), JavaScript ES2020+(DOM · 이벤트 · fetch · async/await · IntersectionObserver · localStorage · matchMedia), GitHub REST API, GitHub Pages / Actions. 외부 리소스는 Pretendard 글꼴과 Font Awesome 아이콘(CDN)뿐.

---

## 📝 설명
원문 「과제 목표」 6가지에 이 코드의 실제 예로 답한다.

| 과제 목표 | 설명 |
|---|---|
| 시맨틱 태그를 왜 쓰나, 어떤 기준으로 구조를 짰나 | 태그 이름이 곧 **역할 설명**이라 화면 읽기 프로그램이 「주 메뉴」「본문」으로 건너뛸 수 있고, 검색엔진·다른 개발자가 구조를 바로 읽는다. 기준은 「한 화면 덩어리 = `<section>` 하나, 그 안에서 **떼어 내도 말이 되는 것** = `<article>`」이다. 그래서 Skills 카드·저장소 카드는 article 이고, 상태 상자·필터 줄은 그냥 div 다. 고정 바는 header, 그 안 메뉴 묶음은 nav, 저작권 줄은 footer. |
| Flexbox 와 Grid 의 차이, 언제 무엇을 | Flex 는 **한 줄(가로 또는 세로)** 위에서 나누기 — 내비(로고 ↔ 메뉴), CTA 버튼 두 개, 필터 버튼 줄, 카드 안 메타 정보. Grid 는 **가로·세로 바둑판** — Projects 카드(`auto-fit` + `minmax` 로 폭에 맞춰 1·2·3열), Skills(브레이크포인트로 1·2·3열). 「줄 맞춰 늘어놓기 = Flex, 칸 맞춰 배치 = Grid」. |
| querySelector 로 선택하고 addEventListener 로 연결하는 흐름 | ① `const burger = document.querySelector('#nav-burger')` 로 요소를 **변수에 잡는다** → ② `burger.addEventListener('click', () => { … })` 로 「눌리면 이 함수를 불러 줘」라고 **등록**한다 → ③ 클릭되면 브라우저가 그 함수를 부르고, 함수 안에서 `menu.classList.toggle('active')` 로 **고친다**. HTML 에 `onclick` 을 적지 않으니 HTML 은 구조만, JS 는 동작만 맡는다. |
| 화살표 함수 · 구조분해 · map/filter 가 왜 필요한가 | 화살표 함수는 짧아서 `repos.map((r) => …)` 처럼 **한 줄 변환**을 읽기 쉽게 한다. 구조분해는 GitHub 객체 80여 필드 중 쓸 것만 `const { name, html_url: url } = repo` 로 꺼내 **무엇을 쓰는지 한눈에** 보이게 한다. map 은 「데이터 배열 → 카드 HTML 배열」, filter 는 「조건에 맞는 것만」을 for 문·임시 배열 없이 쓰게 해 준다 — 원본 배열을 고치지 않고 새 배열을 만들어서 실수(원본 훼손)가 줄어든다. |
| fetch · async/await 로 가져오고 로딩/성공/실패를 UI 로 어떻게 | `loadProjects` 시작 때 상태를 `loading` 으로 바꿔 스피너를 그리고 → `await fetch` 로 기다린 뒤 → 성공이면 `success`(카드) 또는 `empty`(빈 문구), 실패(네트워크·10초 초과·HTTP 403/404/500)는 `catch` 에서 `error` 로 바꿔 이유 + [다시 시도] 를 그린다. `async/await` 덕분에 「요청 → 기다림 → 결과 처리」가 위에서 아래로 읽힌다. 각 상태 화면은 8절 표. |
| 이벤트 → 상태 변경 → DOM 업데이트 연결 | 폼으로 예를 들면: 이메일 칸에 글자를 침(**input 이벤트**) → `formState.errors = validateContact(values)`(**상태 변경**) → `renderForm()` 이 `errorEl.textContent = message` 와 `classList.add('has-error')`(**DOM 업데이트**). 이벤트 처리 함수는 DOM 을 직접 만지지 않고 상태만 바꾸며, DOM 은 render 함수 한곳에서만 바뀐다. React 에서는 `setState` 가 상태 변경을, 컴포넌트 함수가 render 를 맡는다(9절 표). |

## 🎁 보너스

| # | 보너스 | 했나 | 어디 |
|---|---|---|---|
| 1 | 언어별 필터 | ✅ | `getLanguageFilters`(언어별 개수 — 지금 `전체 7 · Python 3 · 기타 3 · JavaScript 1`) + `filterByLanguage`(`array.filter`). 언어가 없는 저장소는 「기타」. `test_language_filter_buttons` |
| 2 | Hero 타이핑 효과 | ✅ | `js/typing.js` — 문장 3개를 한 글자씩 쓰고 지우기. 화면 읽기 프로그램은 숨김 문장(`.sr-only`)만 읽는다. `test_typing_effect_types_characters` |
| 3 | Formspree / EmailJS 실제 전송 | ❌ 안 함 | 외부 서비스 계정이 필요해 이번 초안에서는 하지 않았다. 폼은 검증 + 성공 문구까지만 |
| 4 | 시스템 다크 모드 감지 | ✅ | `theme.js` — 저장값이 없으면 `matchMedia('(prefers-color-scheme: dark)')` 를 따르고, 운영체제 설정이 바뀌면 따라간다(사용자가 버튼으로 고른 뒤엔 그 선택 우선). JS 가 뜨기 전에도 CSS `@media (prefers-color-scheme: dark)` 가 어두운 색을 먼저 깐다. `test_system_dark_preference_is_detected` |

## 🧪 자동 점검
사람이 눌러 볼 것을 프로그램이 대신 눌러 보고 결과를 확인한다. 두 종류다.

**① 단위 테스트(Node, 12개)** — 브라우저 없이 `js/utils.js` 의 함수(검증 · 카드 HTML · 필터 · 에러 문구), 원문 금지 사항(`var` · `onclick` · 인라인 style 0건, script 전부 defer, 외부 리소스는 글꼴·아이콘뿐), 배포 워크플로 모양을 검사한다. 설치할 것 없음.
```bash
# Node.js 18 이상
node --test tests/
```

**② 브라우저 점검(Playwright, 23개 중 22개 기본 실행)** — 진짜 크롬을 화면 없이(headless) 띄워 햄버거·다크 모드 새로고침 유지·스크롤 60/300px·부드러운 스크롤·뒤로 가기 위치·스크롤 애니메이션·폼 에러/성공·API 로딩/성공/빈/에러/403/네트워크 실패/다시 시도·데모 스위치·필터·타이핑을 확인한다.
GitHub API 는 가짜 응답(`tests/fixtures/repos.json` — 포크 1개와 `<script>` 가 든 설명 포함)으로 바꿔 끼워서 한도를 쓰지 않는다. 진짜 API 를 한 번 부르는 `test_live_github` 는 `LIVE_GITHUB=1` 일 때만 돈다.
```bash
# Playwright 설치(처음 한 번) — 파이썬 패키지 + 테스트용 크롬
python3 -m pip install playwright
python3 -m playwright install chromium
# 실행 (저장소 폴더에서). 서버는 테스트가 빈 포트에 알아서 띄우고 끈다
python3 -m unittest discover -s tests -v
```

> [!NOTE]
> 이 초안은 `codyssey-daejeon` 저장소의 **uv 환경에 이미 있는 Playwright 1.62.0** 을 빌려 썼다(`playwright install` 없이 시스템 크롬 `/usr/lib/chromium/chromium` 사용 — 크롬 경로는 환경변수 `CHROME_PATH` 로 바꿀 수 있다).
> 실제로 친 명령: `cd ~/Projects/codyssey-daejeon && uv run python -m unittest discover -s <이 저장소>/tests -v`

브라우저 점검의 실제 결과(끝부분):
```text
test_system_dark_css_fallback_matches_dark_tokens (test_e2e.PortfolioE2E.test_system_dark_css_fallback_matches_dark_tokens) ... ok
test_system_dark_preference_is_detected (test_e2e.PortfolioE2E.test_system_dark_preference_is_detected) ... ok
test_typing_effect_types_characters (test_e2e.PortfolioE2E.test_typing_effect_types_characters) ... ok

----------------------------------------------------------------------
Ran 23 tests in 14.340s

OK (skipped=1)
```
`LIVE_GITHUB=1` 로 진짜 API 를 부른 결과도 확인했다.
```text
  live: state=success, cards=7
```

<details>
<summary><b>브라우저 점검 23개 목록 펼치기</b></summary>

| 테스트 | 확인하는 것 |
|---|---|
| `test_semantic_structure_alt_and_labels` | header/nav/main/footer, section 5개, article 9개 이상, nav 앵커 순서, alt, label for-id 3쌍, JS 에러 0 |
| `test_hamburger_toggles_menu_on_mobile` | 390px: 메뉴 숨김 → 클릭 보임(`active`, `aria-expanded=true`) → 클릭 숨김 |
| `test_desktop_shows_menu_without_hamburger` | 1280px: 햄버거 숨김, 메뉴 보임, nav 는 flex, 카드 3열 |
| `test_nav_link_scrolls_smoothly_to_section` | 「연락」 클릭 60ms 뒤엔 아직 이동 중, 끝나면 #contact 가 헤더 바로 아래, 메뉴 닫힘 |
| `test_back_button_returns_to_previous_position` | 메뉴로 이동한 뒤 뒤로 가기 → 원래 자리(맨 위)로 돌아옴(움직임 줄이기 켜고/끄고) |
| `test_scroll_thresholds_nav_background_and_scroll_top` | 59/60px 내비 배경, 299/300px 스크롤 탑, 클릭 후 맨 위 |
| `test_dark_mode_toggle_persists_after_reload` | 다크 → localStorage → 배경 #11131c → 새로고침 유지 → 라이트로 되돌려도 유지 |
| `test_system_dark_preference_is_detected` | 운영체제 다크 + 저장값 없음 → 다크 |
| `test_reveal_on_scroll_with_intersection_observer` | 아래 폼은 처음 투명 → 스크롤하면 `is-visible` |
| `test_form_shows_errors_near_fields_then_success` | 6절 내용 전부 |
| `test_api_loading_state_shows_spinner` | 응답을 붙잡아 둔 동안 스피너·로딩 중, 풀면 성공 |
| `test_api_success_renders_cards_without_forks` | 카드 3개(포크 제외)·최근 순·Stars·`<script>` 무력화 |
| `test_api_more_than_100_repos_is_announced` | 다음 페이지(`Link: rel="next"`)가 있으면 「최근 N개만」 안내, 없으면 안내 없음 |
| `test_api_empty_state` | `[]` → 빈 상태 문구 |
| `test_api_error_then_retry_succeeds` | 500 → 에러 + 다시 시도 → 200 → 카드 3개(요청 2번) |
| `test_api_rate_limit_403_shows_error_ui` | 403 + `x-ratelimit-remaining: 0` → 요청 한도 문구 + 다시 시도 |
| `test_api_rate_limit_detected_from_body_when_headers_hidden` | 헤더를 못 읽어도 본문 message 로 한도 판정 |
| `test_api_network_failure_shows_error_ui` | 연결 실패 → 네트워크 안내 |
| `test_demo_query_reproduces_states_without_network` | `?demo=` 4가지가 GitHub 을 0번 부르고 각 상태를 만듦 |
| `test_language_filter_buttons` | 필터 버튼 4개·개수, Python → 1개, 전체 → 3개 |
| `test_typing_effect_types_characters` | 글자가 시간에 따라 바뀜 |
| `test_live_github` | (선택) 진짜 API → success/empty/error 중 하나로 끝남 |

</details>

스크린샷은 `tests/take_screenshots.py` 가 같은 방식(headless)으로 찍었다 — 다시 찍으려면 Playwright 가 있는 파이썬에서 `python3 tests/take_screenshots.py`. 진짜 API 를 2번 부른다.

## 🔎 코드 리뷰(OCR) 기록
AI 코드 리뷰 도구 `ocr review` 로 중간·마지막 두 번 검토받았다. 지적은 **주장**으로 보고, 하나씩 재현 테스트를 먼저 만들어 실패하는 것만 고쳤다.

| 회차 | 범위 | 지적 | 결과 |
|---|---|---|---|
| 1차 | 첫 기능 커밋 ~ 타이핑 효과(HTML·CSS·JS 8파일) | 3건 | **3건 반영** — 재현 테스트 3개가 수정 전 코드에서 실패하는 것을 확인한 뒤 고쳤다 |
| 2차 | 1차 이후 ~ README(수정분·배포 워크플로·테스트·스크린샷 스크립트 8파일) | 1건 | **1건 반영** — 배포 작업에 시간 한도(`timeout-minutes: 10`)가 없다. 단위 테스트로 단언 |

1차 지적과 처리:

| 지적 | 재현 | 처리 |
|---|---|---|
| 앵커 이동 때 `pushState` 를 스크롤 **뒤에** 해서, 뒤로 가기가 제자리에 머문다 | 움직임 줄이기 켠 상태에서 「연락」 → 뒤로 가기 → `scrollY` 2259 그대로 | 기록을 스크롤 전에 남김. `test_back_button_returns_to_previous_position` |
| 운영체제 다크 폴백(CSS)에 에러·성공색·그림자 값이 빠져 밝은 테마 값이 쓰인다 | `data-theme` 을 떼고 읽으니 `--color-danger: #c62828`(밝은 테마 값) | 빠진 4개 값 추가. `test_system_dark_css_fallback_matches_dark_tokens` |
| 100개 넘는 계정은 첫 페이지만 받아 나머지가 조용히 빠진다 | `Link: rel="next"` 응답을 줘도 화면에 아무 표시 없음 | 다음 페이지를 부르지 않고(한도 절약) 「최근 N개만」 안내. `test_api_more_than_100_repos_is_announced` |

## 🤔 이렇게 해석했다
원문이 정하지 않았거나 이 환경에 맞게 정한 것들이다.

- **인물 정보**: GitHub 계정 `dicia-jhoh` 의 학습자로 소개한다. 실명·연락처·전화번호 같은 개인정보는 넣지 않았고, 프로필은 사진 대신 직접 그린 SVG 아바타다.
- **Footer 소셜 링크**: 원문 예시의 LinkedIn 대신 실제로 있는 GitHub 과 Codyssey 링크를 달았다(없는 계정을 지어내지 않는다).
- **포크 제외**: 「본인의 저장소」를 보여 주는 섹션이라, 남의 것을 복사한 포크 저장소는 `filter` 로 뺐다(원문 「filter: 특정 조건의 프로젝트만 표시」).
- **로딩 → 빈 상태**: 응답이 200 이어도 포크를 빼고 0개면 빈 상태다.
- **폼 추가 규칙**: 이름 2자·메시지 10자 이상. 실제 전송 없음(보너스 3 안 함).
- **기준값**: 원문 권장값 그대로 — 내비 배경 60px, 스크롤 탑 300px, IntersectionObserver threshold 0.2.
- **Live Server**: 원문은 VS Code + Live Server 를 요구한다. 따라 하기는 그 방법을 기본으로 적었고, 이 초안을 만든 PC(화면 창을 띄우지 않는 환경)에서는 같은 역할의 `python3 -m http.server 8010` 으로 확인했다.
- **데모 스위치 `?demo=`**: 원문은 에러·빈 상태를 「UI 로 표현」하라고만 한다. 실제 GitHub 응답을 일부러 망가뜨리기 어려워, 누구나 주소만 바꿔 각 상태를 볼 수 있게 했다. 주소에 아무것도 안 붙이면 영향이 없다.
- **`defer` 와 다크 모드 깜박임**: 원문대로 모든 JS 를 `defer` 로 걸어서, 「운영체제는 밝은데 저장값은 다크」인 사람은 첫 순간 밝게 그려졌다가 바로 어두워질 수 있다. 운영체제 다크 사용자는 CSS 미디어 쿼리가 먼저 처리해 깜박이지 않는다.

## 📖 용어 사전
쉬운 말 순서로 적었다. 모르는 말이 나오면 여기서 찾는다.

- **웹페이지 / 브라우저**: 인터넷 주소로 여는 화면 한 장 / 그 화면을 보여 주는 프로그램(Chrome 등).
- **HTML**: 화면의 **뼈대와 내용**을 적는 언어. `<h1>제목</h1>` 처럼 꺾쇠 이름표(태그)로 감싼다.
- **CSS**: 색·크기·배치 같은 **꾸밈**을 적는 언어.
- **JavaScript(JS)**: 클릭하면 뭔가 바뀌게 하는 **동작**을 적는 언어.
- **태그 / 시맨틱 태그**: HTML 이름표 / `header`·`nav`·`footer` 처럼 이름만 봐도 역할을 아는 이름표.
- **VS Code**: 코드를 쓰는 무료 편집기. **확장**은 거기에 끼우는 추가 기능.
- **Live Server**: 내 폴더를 작은 웹 서버로 열고, 저장할 때마다 브라우저를 자동 새로고침해 주는 VS Code 확장.
- **서버 / 로컬 서버**: 파일을 달라는 요청에 답해 주는 프로그램 / 내 컴퓨터 안에서만 도는 서버(`localhost`, `127.0.0.1` = 내 컴퓨터).
- **포트(8010, 5500)**: 한 컴퓨터 안 여러 서버를 구분하는 문 번호.
- **터미널 / 명령**: 글자로 컴퓨터에 일을 시키는 창 / 거기에 치는 한 줄.
- **CDN**: 글꼴·아이콘 같은 파일을 인터넷에서 바로 빌려 쓰게 해 주는 창고. Pretendard·Font Awesome 을 여기서 불러온다.
- **반응형 / 모바일 퍼스트**: 화면 폭에 맞춰 배치가 바뀌는 것 / 휴대폰 화면을 먼저 만들고 넓은 화면용 규칙을 덧붙이는 순서.
- **브레이크포인트 / 미디어 쿼리**: 「이 폭부터 배치를 바꾼다」는 경계(768px, 1024px) / 그걸 적는 CSS 문법 `@media (min-width: 768px)`.
- **CSS 변수**: `--color-primary` 처럼 이름 붙인 값. 한 번 바꾸면 쓰는 곳 전부 바뀐다.
- **Flexbox / Grid**: 한 줄로 늘어놓는 배치 도구 / 바둑판으로 칸을 나누는 배치 도구.
- **hover / transition / box-shadow**: 마우스를 올린 상태 / 모습이 바뀔 때 스르륵 바뀌게 하는 것 / 상자 그림자.
- **햄버거 메뉴**: 줄 세 개(☰) 버튼. 누르면 숨은 메뉴가 펼쳐진다.
- **DOM**: 브라우저가 HTML 을 읽어 만든 「요소 나무」. JS 는 이 나무의 가지를 찾아 고친다.
- **querySelector**: CSS 선택자(`#id`, `.class`)로 DOM 에서 요소를 찾는 함수.
- **이벤트 / addEventListener**: 클릭·스크롤·입력 같은 「일어난 일」 / 「그 일이 생기면 이 함수를 불러 줘」라고 등록하는 함수.
- **preventDefault**: 브라우저가 원래 하려던 동작(폼 제출 시 페이지 이동 등)을 막는 것.
- **classList**: 요소에 붙은 클래스 목록. `add`(붙이기) · `remove`(떼기) · `toggle`(있으면 떼고 없으면 붙이기).
- **textContent / innerHTML**: 요소 안 글자만 바꾸기 / 요소 안을 HTML 째로 바꾸기(외부 글은 이스케이프 필수).
- **이스케이프**: `<` 를 `&lt;` 로 바꾸는 식으로, 글자가 태그로 실행되지 않게 하는 것.
- **defer**: 「HTML 을 다 읽은 다음에 이 JS 를 실행해」라는 `<script>` 표시.
- **const / let / var**: 변수 만드는 말. `const` = 다시 안 바꿈, `let` = 바꿀 수 있음, `var` = 옛날 방식(이 과제에서 금지).
- **화살표 함수**: `(x) => x * 2` 처럼 짧게 쓰는 함수.
- **템플릿 리터럴**: 백틱(`` ` ``)으로 감싸 `${값}` 을 끼워 넣는 문자열.
- **구조분해 할당**: `const { name } = repo` 처럼 객체·배열에서 값을 꺼내 바로 변수로 만드는 문법.
- **map / filter / forEach**: 배열을 「바꿔서 새 배열」 / 「골라서 새 배열」 / 「하나씩 돌며 일하기」.
- **API / GitHub API**: 프로그램끼리 데이터를 주고받는 창구 / GitHub 이 저장소 정보를 JSON 으로 주는 창구.
- **JSON**: 데이터를 `{"name": "…"}` 모양 글자로 적는 형식.
- **fetch / 비동기 / async·await**: 인터넷에 데이터를 요청하는 함수 / 기다리는 동안 다른 일을 멈추지 않는 방식 / 「여기서 답을 기다렸다가 다음 줄로」를 읽기 쉽게 쓰는 문법.
- **try / catch**: 「해 보고(try), 실패하면 여기서 받아서 처리(catch)」.
- **HTTP 상태 코드**: 서버 답장의 결과 번호. 200 = 성공, 403 = 거절(한도 초과 포함), 404 = 없음, 500 = 서버 고장.
- **레이트 리밋**: 「한 시간에 60번까지만」 같은 사용 횟수 제한. 넘으면 GitHub 이 403 을 준다.
- **CORS**: 다른 사이트의 데이터를 JS 가 읽어도 되는지 정하는 브라우저 규칙. 서버가 허락한 헤더만 읽힌다.
- **상태(state) / 렌더링**: 지금 화면이 어떤 모습이어야 하는지 적어 둔 장부 / 그 장부를 보고 화면을 그리는 일.
- **localStorage**: 브라우저 안 작은 메모장. 새로고침·재접속해도 남는다(다크 모드 기억).
- **Intersection Observer**: 「이 요소가 화면에 얼마나 보이나」를 지켜보다 알려 주는 브라우저 기능. **threshold 0.2** = 20% 보이면 알림.
- **prefers-color-scheme / prefers-reduced-motion**: 운영체제의 「다크 모드」 / 「움직임 줄이기」 설정을 CSS·JS 가 읽는 방법.
- **headless**: 화면에 창을 띄우지 않고 브라우저를 돌리는 방식(자동 점검·스크린샷용).
- **Playwright**: 브라우저를 프로그램으로 조종해 클릭·확인을 대신 해 주는 도구.
- **GitHub Pages / GitHub Actions**: 저장소 파일을 웹사이트로 띄워 주는 무료 서비스 / push 할 때 자동으로 일(배포)을 해 주는 기능.
- **포크(fork)**: 남의 저장소를 내 계정으로 복사해 온 것.
- **커밋 / push**: 변경 내용을 기록하는 것 / 그 기록을 GitHub 에 올리는 것.

## 📁 파일 구성
```text
.
├── index.html
├── css/style.css
├── js/utils.js · theme.js · nav.js · typing.js · projects.js · form.js
├── images/logo.svg · profile.svg
├── docs/screenshots/        # desktop · desktop-hero · mobile · mobile-menu · dark · state-*(5)
├── tests/
│   ├── utils.test.mjs       # Node 단위 테스트 12개
│   ├── test_e2e.py          # 브라우저 점검 23개(Playwright)
│   ├── take_screenshots.py  # 스크린샷 다시 찍기
│   └── fixtures/repos.json  # 가짜 GitHub 응답
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```
