import { profile, projects } from './data/projects.js'

const screenshotVersion = '126ed77'

function App() {
  const githubUrl = profile.github.replace(/\/$/, '')

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="포트폴리오 처음으로">
          <span className="wordmark-mark" aria-hidden="true">W</span>
          <span>WEB ARCHIVE</span>
        </a>
        <nav className="site-nav" aria-label="주요 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#about">소개</a>
          {githubUrl && (
            <a className="nav-github" href={githubUrl} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </nav>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="main-content">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> 2026 · WEB CONTENTS</p>
            <h1 id="main-content" tabIndex="-1">
              장지훈의
              <br />
              <span>한 학기 기록.</span>
            </h1>
            <p className="hero-intro">
              {profile.intro || '웹과 보안 기술을 배우며 만든 웹 프로젝트를 모았습니다.'}
            </p>
            <a className="primary-link" href="#projects">
              결과물 둘러보기 <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-top">
              <span>SEMESTER<br />ARCHIVE</span>
              <span className="hero-spark" aria-hidden="true">✳</span>
            </div>
            <div className="hero-card-number">{String(projects.length).padStart(2, '0')}</div>
            <div className="hero-card-bottom">
              <span>PROJECTS COLLECTED</span>
              <span>W04 — W12</span>
            </div>
            <div className="hero-card-orbit orbit-one" aria-hidden="true" />
            <div className="hero-card-orbit orbit-two" aria-hidden="true" />
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span><span className="index-line" /><span>{String(projects.length).padStart(2, '0')}</span>
          </div>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK · 2026</p>
              <h2 id="projects-title">만든 것들<span className="heading-period">.</span></h2>
            </div>
            <p className="section-count"><span>{String(projects.length).padStart(2, '0')}</span> works</p>
          </div>

          <ul className="project-grid" role="list">
            {projects.map((project, index) => {
              const repositoryUrl = project.code || (
                githubUrl ? `${githubUrl}/${project.repo}` : ''
              )

              return (
                <li className="project-item" key={project.repo}>
                  <article className="project-card">
                    <div className="project-visual">
                      {project.image ? (
                        <img
                          className="project-image"
                          src={`./screenshots/${project.image}?v=${screenshotVersion}`}
                          alt={`${project.title} 프로젝트 화면`}
                          width="640"
                          height="420"
                          loading="lazy"
                          decoding="async"
                          style={{ '--image-scale': project.imageScale }}
                        />
                      ) : (
                        <div className="image-placeholder">
                          <span className="placeholder-index">{String(index + 1).padStart(2, '0')}</span>
                          <span className="placeholder-week">W{String(project.week).padStart(2, '0')}</span>
                          <span className="placeholder-caption">SCREENSHOT<br />COMING SOON</span>
                          <span className="placeholder-shape" aria-hidden="true" />
                        </div>
                      )}
                      <span className="week-label">WEEK {String(project.week).padStart(2, '0')}</span>
                    </div>

                    <div className="project-content">
                      <p className="project-number">PROJECT {String(index + 1).padStart(2, '0')}</p>
                      <h3>{project.title}</h3>
                      {project.status && <p className="project-status">{project.status}</p>}
                      <p className="project-summary">
                        {project.summary || '한 줄 소개를 src/data/projects.js에 추가해 주세요.'}
                      </p>

                      <div className="learning-note">
                        <span className="learning-mark" aria-hidden="true">↳</span>
                        <p><span className="learning-label">배운 점 · </span>{project.learned || '직접 배운 점을 정리해 주세요.'}</p>
                      </div>

                      {project.tools?.length > 0 && (
                        <ul className="tool-list" aria-label="사용 도구">
                          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                        </ul>
                      )}

                      <div className="project-actions">
                        {project.url ? (
                          <a href={project.url} target="_blank" rel="noreferrer">
                            라이브 보기 <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="link-pending">배포 준비 중</span>
                        )}
                        {repositoryUrl ? (
                          <a
                            href={repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub 원본 저장소 보기`}
                          >
                            GitHub 원본 <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="link-pending">저장소 준비 중</span>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-label">
            <span className="about-star" aria-hidden="true">✳</span>
            <p className="eyebrow">A LITTLE ABOUT ME</p>
          </div>
          <div className="about-copy">
            <h2 id="about-title">{profile.name || '배우고, 만들고, 기록합니다.'}</h2>
            <p>{profile.intro || '계산기부터 보안 도구까지, 한 학기 동안 만든 웹 결과물과 그 과정에서 배운 점을 기록한 포트폴리오입니다.'}</p>
            {githubUrl && (
              <a className="about-github" href={githubUrl} target="_blank" rel="noreferrer">
                GitHub 프로필 보기 <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true">W</span>
          <span>WEB ARCHIVE</span>
        </a>
        <p>한 학기의 배움을 다음 프로젝트로 이어갑니다.</p>
        <a href="#top" className="back-to-top">맨 위로 ↑</a>
      </footer>
    </>
  )
}

export default App
