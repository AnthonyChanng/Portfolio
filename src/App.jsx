const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.25H3V21h3.5V8.25ZM4.75 3A2.04 2.04 0 1 0 4.75 7.08 2.04 2.04 0 0 0 4.75 3ZM21 13.7c0-3.84-2.05-5.63-4.79-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9V21h3.47v-6.31c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H21v-7.3Z"/></svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3v-13Zm1.7 1.7 7.3 5.54 7.3-5.54H4.7Zm14.6 9.6V9.33L12 14.87 4.7 9.33v7.47h14.6Z"/></svg>
)

const interests = [
  { icon: '♫', title: 'Music', text: 'Always looking for a new song to keep on repeat and a better playlist for the moment.' },
  { icon: '◈', title: 'Video games', text: 'Competitive games, cozy worlds, and anything that is more fun with friends.' },
  { icon: '✦', title: 'Pokémon card chasing', text: 'Hunting for favorite artwork, opening the occasional pack, and growing the collection.' },
]

const projects = [
  { number: '01', title: 'Relay', description: 'A collaborative workspace that turns scattered team updates into clear, actionable momentum.', tags: ['React', 'Node.js', 'PostgreSQL'] },
  { number: '02', title: 'Atlas', description: 'A lightweight trip planner for collecting places, building itineraries, and sharing the journey.', tags: ['Next.js', 'Mapbox', 'TypeScript'] },
  { number: '03', title: 'Tempo', description: 'A focused productivity app that pairs deep-work sessions with music that matches your pace.', tags: ['React Native', 'Spotify API'] },
]

function App() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="wordmark" href="#top">Anthony Channg<span>°</span></a>
        <nav aria-label="Page sections"><a href="#about">About</a><a href="#work">Work</a><a href="#interests">Interests</a></nav>
        <a className="say-hi" href="mailto:anthony.m.channg@gmail.com">Say hello ↗</a>
      </header>

      <section className="hero">
        <p className="eyebrow">Software engineer · New York</p>
        <h1>Building useful things<br />with a little <em>personality.</em></h1>
        <div className="hero-bottom">
          <p>I’m Anthony, a software engineer focused on thoughtful products, clean code, and interfaces that feel effortless.</p>
          <div className="socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="mailto:anthony.m.channg@gmail.com" aria-label="Email Anthony"><MailIcon /></a>
          </div>
        </div>
      </section>

      <div className="page">
        <section id="about" className="section about">
          <div className="section-label"><span>01</span> About</div>
          <div className="about-copy">
            <p className="lead">I like making complicated ideas feel simple.</p>
            <div><p>I care about the thoughtful interaction, the clean component, and the moment when a difficult problem finally clicks. I’m happiest working where design and engineering meet.</p><p>Outside of code, I’m usually listening to music, playing video games, or chasing the next card for my Pokémon collection.</p></div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-label"><span>02</span> Selected work</div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <span className="project-number">{project.number}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <span className="project-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section id="interests" className="section">
          <div className="section-label"><span>03</span> Off screen</div>
          <h2 className="interests-title">Some things I’m<br />always down to talk about.</h2>
          <div className="interest-list">
            {interests.map((interest) => (
              <article className="interest" key={interest.title}>
                <span className="interest-icon" aria-hidden="true">{interest.icon}</span>
                <div><h2>{interest.title}</h2><p>{interest.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="closing">
          <p>Have a project, opportunity, or just a good song recommendation?</p>
          <a href="mailto:anthony.m.channg@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
        </section>
        <footer><span>© 2026 Anthony Channg</span><a href="#top">Back to top ↑</a></footer>
      </div>
    </main>
  )
}

export default App
