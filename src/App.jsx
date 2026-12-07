import { useState } from 'react'
import { profile, projects } from './data/projects.js'

const weeks = [...new Set(projects.map(p => p.week))]
const symbols = ['⌗', '◉', '◇', '▤', '✳', '▦', '✓', '✎', '☀', '⏱', '⌘']

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <article className="project-card">
      <div className={`cover cover-${index % 4}`}>
        {project.image && !imageFailed ? (
          <img src={`./screenshots/${project.image}`} alt={`${project.title} 실행 화면`} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
        ) : (
          <div className="cover-placeholder">
            <span className="cover-symbol" aria-hidden="true">{symbols[index % symbols.length]}</span>
            <small>SCREENSHOT PENDING</small>
          </div>
        )}
        <span className="week-label">WEEK {String(project.week).padStart(2, '0')}</span>
      </div>
      <div className="card-body">
        <div className="card-meta"><span>PROJECT {String(index + 1).padStart(2, '0')}</span><span className={project.url ? 'status live' : 'status'}>{project.url ? '배포 링크 등록' : '준비 중'}</span></div>
        <h3>{project.title}</h3>
        <p className="summary">{project.summary || '프로젝트 설명을 입력하세요.'}</p>
        <div className="learning"><strong>LEARNING POINT</strong><p>{project.learned || '배운 점을 입력하세요.'}</p></div>
        <ul className="tags" aria-label="사용 기술">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <div className="links">
          {project.url ? <a className="primary-link" href={project.url} aria-label={`배포 사이트: ${project.title}`} target="_blank" rel="noopener noreferrer">배포 사이트 ↗</a> : <span className="disabled-link">배포 준비 중</span>}
          {project.code ? <a className="secondary-link" href={project.code} aria-label={`저장소: ${project.title}`} target="_blank" rel="noopener noreferrer">저장소 ↗</a> : <span className="disabled-link">저장소 미등록</span>}
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [week, setWeek] = useState('all')
  const [query, setQuery] = useState('')
  const filtered = projects.filter(p => (week === 'all' || p.week === Number(week)) && [p.title, p.summary, p.learned, ...p.tools].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <a className="skip" href="#projects">결과물로 바로가기</a>
      <header className="header shell">
        <a href="#" className="brand"><span className="logo">W.</span> WEB PORTFOLIO</a>
        <nav aria-label="주 메뉴"><a href="#about">소개</a><a href="#projects">프로젝트</a>{profile.github && <a href={profile.github}>GitHub ↗</a>}</nav>
      </header>
      <main className="shell">
        <section className="hero" id="about">
          <div className="hero-copy">
            <div className="eyebrow"><span className="dot"/> CYBERSECURITY · WEB CONTENTS · 2026</div>
            <h1>작은 코드에서<br/> <em>가능성</em>으로.</h1>
            <p className="name">{profile.name || '이름 미입력'} <span> / 개발 포트폴리오</span></p>
            <p className="intro">{profile.intro}</p>
            <a href="#projects" className="hero-button">프로젝트 둘러보기 <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orb"><span>&lt;/&gt;</span></div>
            <span className="art-label">BUILD · LEARN · GROW</span>
            <span className="art-index">01 / {projects.length}</span>
          </div>
        </section>
        <div className="stats"><div><strong>{projects.length}</strong><span>PROJECTS</span></div><div><strong>{weeks.length}</strong><span>WEEKS</span></div><div><strong>{projects.filter(p => p.url).length}</strong><span>DEPLOYED LINKS</span></div></div>
        <section id="projects" className="gallery">
          <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>프로젝트 갤러리</h2><p>4주차부터 12주차까지, 한 학기의 웹 개발 여정.</p></div><span className="count" aria-live="polite">{filtered.length}개의 프로젝트</span></div>
          <div className="filters">
            <label>주차 선택 <select value={week} onChange={e => setWeek(e.target.value)}><option value="all">전체 주차</option>{weeks.map(w => <option key={w} value={w}>{w}주차</option>)}</select></label>
            <label>검색 <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="프로젝트 또는 기술 검색"/></label>
          </div>
          <div className="grid">{filtered.map(p => <ProjectCard key={p.repo} project={p} index={projects.indexOf(p)}/>)}</div>
          {!filtered.length && <div className="empty">검색 결과가 없습니다. <button onClick={() => {setQuery(''); setWeek('all')}}>필터 초기화</button></div>}
          <p className="notice">※ 설명 및 학습 포인트는 과제 주제에 기반한 초안이며, 실제 결과물과 회고에 맞게 수정해야 합니다.</p>
        </section>
      </main>
      <footer className="footer shell"><span>© 2026 {profile.name || 'WEB PORTFOLIO'}</span><a href="#">맨 위로 ↑</a></footer>
    </>
  )
}
