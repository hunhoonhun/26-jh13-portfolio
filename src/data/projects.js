// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    GitHub 저장소 주소 (내 Fork 또는 수업 원본 저장소)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '장지훈',
  intro: '웹과 보안 기술을 배우며 만든 프로젝트와 배운 점을 모았습니다.',
  github: 'https://github.com/hunhoonhun',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/calculator/',
    code: 'https://github.com/hunhoonhun/calculator',
    status: '구현 및 배포 확인',
    summary: 'Gemini로 만든 사칙연산 계산기입니다.',
    learned: 'VS Code에서 HTML·CSS·JavaScript를 나눠 다루고 계산 결과를 브라우저에서 확인하는 과정이 새롭고 신기했습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/profilecard/',
    code: 'https://github.com/hunhoonhun/profilecard',
    status: '구현 및 배포 확인',
    summary: '프로필 소개와 SNS 링크, 다크 모드를 담은 반응형 프로필 카드입니다.',
    learned: 'VS Code에서 화면 스타일과 버튼 동작을 직접 고치며 반응형 레이아웃과 다크 모드가 코드로 이어지는 점을 배웠습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w05-web-inline/',
    code: 'https://github.com/hunhoonhun/26-w05-web-inline',
    status: '구현 및 배포 확인',
    summary: '서비스, 회사 소개, 문의 섹션을 갖춘 보안회사 원페이지 웹사이트입니다.',
    learned: 'VS Code 인라인 요청으로 HTML과 CSS를 조금씩 만들며 한 섹션씩 결과를 확인하는 작업 방식이 새로웠습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w05-web-plan/',
    code: 'https://github.com/hunhoonhun/26-w05-web-plan',
    status: '구현 및 배포 확인',
    summary: 'Plan 모드로 구현 순서를 세워 만든 보안회사 원페이지 웹사이트입니다.',
    learned: 'Plan에서 구현 순서를 세우고 Agent로 여러 파일을 함께 수정해 계획이 실제 코드가 되는 흐름을 배웠습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/jh-w06-apple/',
    code: 'https://github.com/hunhoonhun/jh-w06-apple',
    status: '배포 확인',
    summary: '사과를 선택해 조건에 맞춰 없애는 퍼즐 게임입니다.',
    learned: 'VS Code에서 게임 규칙을 코드와 화면 동작으로 연결하고 점수와 타이머를 구현하는 과정이 신기했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/jh-w06-minesweeper/',
    code: 'https://github.com/hunhoonhun/jh-w06-minesweeper',
    status: '구현 및 배포 확인',
    summary: '숫자 힌트를 이용해 지뢰 위치를 찾아내는 지뢰찾기 게임입니다.',
    learned: '난이도별 보드와 지뢰 계산, 승리·패배 조건을 나누어 구현하며 게임 로직을 정리하는 법을 배웠습니다.',
    image: 'w07-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w08-todo/',
    code: 'https://github.com/hunhoonhun/26-w08-todo',
    status: '구현 및 배포 확인',
    summary: '할 일을 추가하고 완료 상태를 관리하는 웹 투두리스트입니다.',
    learned: 'Bootstrap과 Tailwind로 같은 To-Do 기능을 비교하며 화면 스타일 도구가 달라도 JavaScript 로직을 재사용할 수 있음을 배웠습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://hunhoonhun.github.io/26-w09-diary/',
    code: 'https://github.com/hunhoonhun/26-w09-diary',
    status: 'Pages·Netlify 배포 · Supabase 설정 필요',
    summary: '감정 기록을 작성하고 저장해 다시 확인하는 React 일기 앱입니다.',
    learned: 'React 화면과 데이터 저장을 분리하고, Supabase 환경 설정이 없을 때 상태를 안내하는 방식을 새롭게 배웠습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://hunhoonhun.github.io/26-w10-weather/',
    code: 'https://github.com/hunhoonhun/26-w10-weather',
    status: 'Pages·Netlify 배포 확인',
    summary: 'Open-Meteo 데이터를 이용해 지역 날씨와 대기질을 확인하는 대시보드입니다.',
    learned: 'Open-Meteo API의 날씨·대기질 데이터를 화면에 연결하고 검색, 로딩, 오류 상태를 함께 다루는 방법을 배웠습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://hunhoonhun.github.io/26-w11-mobile-otp-jh-/',
    code: 'https://github.com/hunhoonhun/26-w11-mobile-otp-jh-',
    status: 'Pages·Netlify 배포 확인',
    summary: 'TOTP 방식으로 일회용 인증 코드를 관리하는 모바일 OTP 웹앱입니다.',
    learned: 'Web Crypto API로 학습용 TOTP와 30초 코드를 만들며 시간 기반 인증이 동작하는 원리를 배웠습니다.',
    image: 'w11-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://hunhoonhun.github.io/26-w12-password/',
    code: 'https://github.com/hunhoonhun/26-w12-password',
    status: 'Pages·Netlify 배포 확인',
    summary: '비밀번호 보안과 유출 여부를 확인하는 웹 보안 도구입니다.',
    learned: 'crypto.getRandomValues와 HIBP 접두사 조회를 다루며 비밀번호 생성과 유출 확인의 보안 처리 과정을 배웠습니다.',
    image: 'w12-password.png',
  },
]
