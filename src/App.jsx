const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.25H3V21h3.5V8.25ZM4.75 3A2.04 2.04 0 1 0 4.75 7.08 2.04 2.04 0 0 0 4.75 3ZM21 13.7c0-3.84-2.05-5.63-4.79-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9V21h3.47v-6.31c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H21v-7.3Z"/></svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3v-13Zm1.7 1.7 7.3 5.54 7.3-5.54H4.7Zm14.6 9.6V9.33L12 14.87 4.7 9.33v7.47h14.6Z"/></svg>
)

const experience = [
  { number: '01', title: 'Founder & Lead Developer', meta: 'Alumhub · May 2025 - Mar 2026', description: 'Built and deployed a full-stack student-alumni networking platform serving 5,000+ students across 24 states.', tags: ['React', 'Node.js', 'Firebase', 'Vercel'] },
  { number: '02', title: 'AI Safety Researcher', meta: 'Factor(U,T) · Jul 2025 - Nov 2025', description: 'Developed a three-stage LLM monitoring pipeline and evaluated an AI-safety protocol across 342 BigCodeBench tasks.', tags: ['LLMs', 'Model evaluation', 'Research'] },
  { number: '03', title: 'Computer Science Instructor', meta: 'iCode · Sep 2024 - Mar 2026', description: 'Designed and taught project-based programming lessons to more than 50 students, ages 5-12.', tags: ['Python', 'HTML', 'CSS', 'Scratch'] },
]

const projects = [
  { number: '01', title: 'Alumhub', meta: 'Student-alumni networking platform', description: 'Scaled a full-stack platform to 5,000+ students and shipped features shaped by feedback from more than 50 trial users.', tags: ['React', 'Node.js', 'Firebase'] },
  { number: '02', title: 'AI Monitor Research', meta: 'Factor(U,T)', description: 'Built a blue-team monitoring system for detecting malicious task decompositions and co-authored an AAAI workshop paper.', tags: ['LLMs', 'Bootstrap evaluation', 'AUROC'] },
  { number: '03', title: 'Financial AI Models', meta: 'Inspirit AI', description: 'Developed and compared regression, CNN, LSTM, and BERT models for financial prediction and sentiment analysis.', tags: ['Python', 'BERT', 'CNN', 'LSTM'] },
  { number: '04', title: 'Poker RL Agent', meta: 'Harvard Computer Society AI Boot Camp', description: 'Implemented a reinforcement-learning agent that learned poker strategies through iterative, reward-based training.', tags: ['Python', 'Reinforcement learning', 'Neural networks'] },
]

const education = [
  {
    school: 'Georgia Institute of Technology',
    degree: 'B.S. Computer Science',
    location: 'GPA: N/A',
    dates: '2026 — 2029',
    href: 'https://www.gatech.edu/',
  },
  {
    school: 'Bridgewater-Raritan High School',
    degree: 'High School Diploma',
    location: 'GPA: 4.7',
    dates: '2022 — 2026',
    href: 'https://hs.brrsd.org/',
    mark: 'BR',
  },
]

function App() {
  return (
    <main id="top">
      <div className="page">
        <header className="profile">
          <div>
            <h1>Anthony Channg</h1>
            <p>Computer Science @ Georgia Tech</p>
            <p>Interested in AI, full-stack products, and thoughtful interfaces.</p>
          </div>
          <div className="socials">
            <a href="https://github.com/AnthonyChanng" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href="https://linkedin.com/in/anthony-channg" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="mailto:anthony.m.channg@gmail.com" aria-label="Email Anthony"><MailIcon /></a>
          </div>
        </header>

        <section id="work" className="section">
          <div className="section-label"><span>01</span> Experience</div>
          <div className="project-list">
            {experience.map((item) => (
              <article className="project" key={item.title}>
                <span className="project-number">{item.number}</span>
                <div className="project-heading"><h2>{item.title}</h2><small>{item.meta}</small></div>
                <p>{item.description}</p>
                <div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-label"><span>02</span> Projects & research</div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <span className="project-number">{project.number}</span>
                <div className="project-heading"><h2>{project.title}</h2><small>{project.meta}</small></div>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-label"><span>03</span> Education</div>
          <div className="education-grid">
            {education.map((item) => (
              <a className="education-card" href={item.href} target="_blank" rel="noreferrer" key={item.school}>
                <div className="education-card-top">
                  <span className="education-mark" aria-hidden="true">{item.mark || 'GT'}</span>
                  <span className="education-arrow" aria-hidden="true">↗</span>
                </div>
                <div>
                  <h2>{item.school}</h2>
                  <p>{item.degree}</p>
                </div>
                <div className="education-meta">
                  <span>{item.location}</span>
                  <span>{item.dates}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="closing">
          <p>Have a project, opportunity, or idea worth building?</p>
          <a href="mailto:anthony.m.channg@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
        </section>
        <footer><span>© 2026 Anthony Channg</span><a href="#top">Back to top ↑</a></footer>
      </div>
    </main>
  )
}

export default App
