// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '장지훈',      // 이름 (또는 닉네임)
  intro: '웹과 사이버보안을 연결하며 성장하는 개발자 지망생의 학기별 프로젝트 모음입니다.',     // 한 줄 소개
  github: 'https://github.com/hunhoonhun',    // https://github.com/<내아이디>
}

// summary와 learned는 과제 주제 기반의 예시입니다. 실제 구현 및 회고에 맞게 확인·수정하세요.
export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/calculator/', code: 'https://github.com/hunhoonhun/calculator', summary: '사칙연산을 수행하는 웹 계산기', learned: '이벤트 처리와 연산 로직의 분리', image: '',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: '', code: 'https://github.com/hunhoonhun/profilecard', summary: '화면 크기에 따라 배치가 달라지는 프로필 카드', learned: '반응형 CSS와 정보 계층 구성', image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: '', code: '', summary: '보안 서비스와 회사 정보를 소개하는 웹사이트', learned: 'HTML 구조와 인라인 AI 코딩', image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: '', code: '', summary: '계획을 바탕으로 구성한 보안회사 웹사이트', learned: '요구사항을 계획으로 정리하고 구현하기', image: '',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://hunhoonhun.github.io/jh-w06-apple/', code: 'https://github.com/hunhoonhun/jh-w06-apple', summary: '사과를 선택해 점수를 얻는 퍼즐 게임', learned: '게임 상태와 사용자 입력 처리', image: '',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: '', code: 'https://github.com/hunhoonhun/jh-w06-minesweeper', summary: '지뢰를 피하고 안전한 칸을 찾는 퍼즐 게임', learned: '격자 데이터와 게임 규칙 구현', image: '',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: '', code: '', summary: '할 일을 추가하고 완료 상태를 관리하는 도구', learned: '목록 업데이트와 상태 관리', image: '',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: '', code: '', summary: '감정과 하루의 기록을 남기는 웹 일기', learned: 'React와 데이터베이스 연동', image: '',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: '', code: '', summary: '날씨와 미세먼지 정보를 확인하는 대시보드', learned: '외부 API 데이터 처리와 시각화', image: '',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: '', code: 'https://github.com/hunhoonhun/26-w11-mobile-otp-jh-', summary: '시간 기반 일회용 비밀번호를 생성하는 도구', learned: 'OTP 원리와 Web Crypto API', image: '',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: '', code: '', summary: '비밀번호 안전성을 점검하는 보안 도구', learned: '비밀번호 강도와 유출 여부 확인 원리', image: '',
  },
]
