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
    learned: 'AI 코드 확인과 GitHub Pages 배포 흐름을 복습할 수 있습니다.',
    image: '',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/profilecard/',
    code: 'https://github.com/hunhoonhun/profilecard',
    status: '구현 및 배포 확인',
    summary: '프로필 소개와 SNS 링크, 다크 모드를 담은 반응형 프로필 카드입니다.',
    learned: '반응형 프로필 화면과 테마 전환을 구성하는 방법을 정리해 보세요.',
    image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w05-web-inline/',
    code: 'https://github.com/hunhoonhun/26-w05-web-inline',
    status: '구현 및 배포 확인',
    summary: '서비스, 회사 소개, 문의 섹션을 갖춘 보안회사 원페이지 웹사이트입니다.',
    learned: '과제를 완료한 뒤 인라인 생성으로 화면을 구성한 경험을 기록해 주세요.',
    image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w05-web-plan/',
    code: 'https://github.com/hunhoonhun/26-w05-web-plan',
    status: '구현 및 배포 확인',
    summary: 'Plan 모드로 구현 순서를 세워 만든 보안회사 원페이지 웹사이트입니다.',
    learned: '과제를 완료한 뒤 Plan과 Agent를 함께 사용한 경험을 기록해 주세요.',
    image: '',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/jh-w06-apple/',
    code: 'https://github.com/hunhoonhun/jh-w06-apple',
    status: '배포 확인',
    summary: '사과를 선택해 조건에 맞춰 없애는 퍼즐 게임입니다.',
    learned: 'PRD와 Copilot Agent로 게임을 구현한 과정을 돌아볼 수 있습니다.',
    image: '',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/jh-w06-minesweeper/',
    code: 'https://github.com/hunhoonhun/jh-w06-minesweeper',
    status: '구현 및 배포 확인',
    summary: '숫자 힌트를 이용해 지뢰 위치를 찾아내는 지뢰찾기 게임입니다.',
    learned: 'PRD로 게임 규칙을 구체화한 경험을 직접 정리해 주세요.',
    image: '',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/26-w08-todo/',
    code: 'https://github.com/hunhoonhun/26-w08-todo',
    status: '구현 및 배포 확인',
    summary: '할 일을 추가하고 완료 상태를 관리하는 웹 투두리스트입니다.',
    learned: '과제를 완료한 뒤 요구사항과 Tailwind CSS 사용 경험을 기록해 주세요.',
    image: '',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://hunhoonhun.github.io/26-w09-diary/',
    code: 'https://github.com/hunhoonhun/26-w09-diary',
    status: 'Pages 배포 · Supabase 설정 필요',
    summary: '감정 기록을 작성하고 저장해 다시 확인하는 React 일기 앱입니다.',
    learned: '과제를 완료한 뒤 React와 Supabase를 연결한 경험을 기록해 주세요.',
    image: '',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://hunhoonhun.github.io/26-w10-weather/',
    code: 'https://github.com/hunhoonhun/26-w10-weather',
    status: 'Pages 배포 · Netlify 미배포',
    summary: 'Open-Meteo 데이터를 이용해 지역 날씨와 대기질을 확인하는 대시보드입니다.',
    learned: '과제를 완료한 뒤 외부 API 연결과 검색 동작을 구현한 경험을 기록해 주세요.',
    image: '',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://hunhoonhun.github.io/26-w11-mobile-otp-jh-/',
    code: 'https://github.com/hunhoonhun/26-w11-mobile-otp-jh-',
    status: 'Pages 배포 · Netlify 미배포',
    summary: 'TOTP 방식으로 일회용 인증 코드를 관리하는 모바일 OTP 웹앱입니다.',
    learned: '과제를 완료한 뒤 Web Crypto API와 OTP 원리를 학습한 내용을 기록해 주세요.',
    image: '',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://hunhoonhun.github.io/26-w12-password/',
    code: 'https://github.com/hunhoonhun/26-w12-password',
    status: 'Pages 배포 · Netlify 미배포',
    summary: '비밀번호 보안과 유출 여부를 확인하는 웹 보안 도구입니다.',
    learned: '과제를 완료한 뒤 비밀번호 보안과 외부 API 사용 경험을 기록해 주세요.',
    image: '',
  },
]
