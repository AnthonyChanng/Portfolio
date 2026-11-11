const resumeUrl = '/Anthony-Channg-Resume.pdf'

function Icon({ name, ...props }) {
  const paths = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    external: 'M7 17 17 7M7 7h10v10',
    download: 'M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5',
    mail: 'M3 5h18v14H3zM3 5l9 8 9-8',
    github: 'M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.7-1.4 5.7-6.2A4.8 4.8 0 0 0 19 7.1a4.4 4.4 0 0 0-.1-3.3s-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6.6 0C6.2 3.5 5.1 3.8 5.1 3.8A4.4 4.4 0 0 0 5 7.1a4.8 4.8 0 0 0-1.3 3.3c0 4.8 2.9 5.9 5.7 6.2-.6.6-.6 1.2-.5 2V22',
    linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z',
  }
  return <svg viewBox="0 0 24 24" fill={name === 'linkedin' ? 'currentColor' : 'none'} stroke={name === 'linkedin' ? 'none' : 'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name]} /></svg>
}

function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function SectionHeading({ number, label, title, id, children }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> / {label}</p><h2 id={id}>{title}</h2></div>{children}</div>
}

const experience = [
  {
    company: 'AlumHub',
    role: 'Founder & Lead Software Developer',
    dates: 'May 2025 — Mar 2026',
    location: 'Remote',
    description: 'Built and deployed a student–alumni networking platform that scaled to 5,000+ students across 24 states.',
    detail: 'Turned feedback from 50+ trial users into 5+ shipped features, diagnosed production issues, and built data and observability infrastructure with MongoDB, AWS, and Datadog.',
    tags: ['React', 'Node.js', 'Firebase', 'Vercel'],
  },
  {
    company: 'Factor(U,T)',
    role: 'AI Safety Researcher',
    dates: 'Jul 2025 — Nov 2025',
    location: 'Remote',
    description: 'Built a three-stage LLM monitoring pipeline and evaluated it across 342 BigCodeBench tasks to study how well monitors detect malicious plans.',
    detail: 'Measured a drop from 0.96 to 0.52 AUROC with limited context and ran 1,000-iteration bootstrap safety evaluations. Co-authored research accepted to the AAAI Trustworthy Agentic AI Workshop.',
    tags: ['LLM evaluation', 'AI safety', 'Research'],
  },
  {
    company: 'iCode',
    role: 'Computer Science Instructor',
    dates: 'Sep 2024 — Mar 2026',
    location: 'Bridgewater, NJ',
    description: 'Taught project-based programming to 50+ students ages 5–12, helping them turn ideas into working programs.',
    detail: 'Led classes of 10+ students through debugging, algorithmic thinking, and software fundamentals using Python, HTML/CSS, and Scratch.',
    tags: ['Python', 'HTML / CSS', 'Scratch'],
  },
]

const skillGroups = [
  { label: 'Languages', items: 'Java, Python, JavaScript, SQL, Swift' },
  { label: 'Frameworks', items: 'React, Node.js, FastAPI, SwiftUI' },
  { label: 'Tools & platforms', items: 'PostgreSQL, Firebase, MongoDB, ARKit, Core ML, Git, Vercel' },
  { label: 'AI & machine learning', items: 'XGBoost, SHAP, RAG, reinforcement learning, computer vision, LLM evaluation' },
]

function LensDiagram() {
  return (
    <div className="lens-diagram" role="img" aria-label="Lens system overview: recognize medications with on-device vision, retrieve information from over 1,800 OpenFDA records, and add patient context through a FastAPI and MongoDB backend.">
      <div className="diagram-top"><span className="lens-wordmark"><span className="lens-symbol" />lens</span><span className="diagram-caption">System overview</span></div>
      <div className="diagram-flow">
        <div className="flow-step"><span className="flow-number">01</span><div><strong>Recognize</strong><span>On-device medication scanning</span></div><span className="flow-indicator" /></div>
        <div className="flow-connector"><span>Vision · Core ML · ARKit</span></div>
        <div className="flow-step"><span className="flow-number">02</span><div><strong>Retrieve</strong><span>1,800+ OpenFDA drug records</span></div><span className="flow-indicator" /></div>
        <div className="flow-connector"><span>Grounded retrieval + Q&A</span></div>
        <div className="flow-step"><span className="flow-number">03</span><div><strong>Add context</strong><span>Patient-aware medication checks</span></div><span className="flow-indicator" /></div>
      </div>
      <div className="diagram-bottom"><span>SwiftUI → FastAPI → MongoDB</span><span>23 REST endpoints</span></div>
    </div>
  )
}

function ImpactEvaluation() {
  const benchmarks = [
    { label: 'Constant-prior baseline', value: 0.6931 },
    { label: 'Calibrated XGBoost', value: 0.6356 },
  ]
  return (
    <figure className="impact-evaluation" aria-labelledby="impact-evaluation-title">
      <figcaption id="impact-evaluation-title"><span className="diagram-caption">Model evaluation</span><strong>Predict the next round.</strong><span>Pre-round information. Chronological evaluation.</span></figcaption>
      <dl className="impact-metrics"><div><dt>Held-out rounds</dt><dd>39,585</dd></div><div><dt>Lower log loss vs. prior</dt><dd>8.3<span>%</span></dd></div></dl>
      <div className="impact-benchmarks"><p className="diagram-caption">Log loss · lower is better</p>{benchmarks.map((benchmark, i) => <div className={`impact-benchmark ${i === 1 ? 'selected' : ''}`} key={benchmark.label}><div><span>{benchmark.label}</span><strong>{benchmark.value.toFixed(4)}</strong></div><div className="benchmark-track" aria-hidden="true"><span style={{ width: `${benchmark.value / 0.75 * 100}%` }} /></div></div>)}</div>
      <p className="impact-evaluation-note">Both models evaluated on the same held-out rounds. Professional matches from 2020–2022.</p>
    </figure>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page" id="top">
        <header className="topbar">
          <a className="wordmark" href="#top" aria-label="Anthony Channg, back to top">ac<span>.</span></a>
          <nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#work">Experience</a><a href="#about">About</a></nav>
          <a className="nav-resume" href={resumeUrl} target="_blank" rel="noreferrer">Resume <Icon name="external" /></a>
        </header>

        <main id="main" tabIndex="-1">
          <section className="hero" aria-labelledby="intro-heading">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Computer Science @ Georgia Tech</p>
            <h1 id="intro-heading">Anthony Channg<span>.</span></h1>
            <div className="hero-bottom">
              <div className="hero-copy">
                <p>I build useful products.<br />And explore what’s next in <em>AI.</em></p>
                <p className="hero-description">Full-stack development, AI safety research, and a curiosity for turning complex problems into thoughtful software.</p>
                <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" /></a><a className="text-link" href={resumeUrl} download>Download resume <Icon name="download" /></a></div>
              </div>
              <div className="hero-aside"><span className="location">Georgia Tech · Atlanta, GA</span><div className="socials"><a href="https://github.com/AnthonyChanng" target="_blank" rel="noreferrer" aria-label="Anthony on GitHub"><Icon name="github" /></a><a href="https://linkedin.com/in/anthony-channg" target="_blank" rel="noreferrer" aria-label="Anthony on LinkedIn"><Icon name="linkedin" /></a><a href="mailto:anthony.m.channg@gmail.com" aria-label="Email Anthony"><Icon name="mail" /></a></div></div>
            </div>
          </section>

          <section className="section" id="projects" aria-labelledby="projects-heading">
            <SectionHeading number="01" label="Selected work" title="Ideas, built into reality." id="projects-heading"><a className="text-link section-link" href="https://github.com/AnthonyChanng" target="_blank" rel="noreferrer">GitHub profile <Icon name="external" /></a></SectionHeading>
            <article className="featured-project impact-project" aria-labelledby="impact-project-title">
              <div className="featured-copy">
                <div className="project-meta"><span className="featured-label">Latest project</span><span>2026</span></div>
                <h3 id="impact-project-title">ImpactAI<span className="title-period">.</span></h3>
                <p className="project-subtitle">Performance, explained.</p>
                <p className="project-description">A full-stack analytics platform for historical professional VALORANT, built around 132,280 player-game records across 13,228 games.</p>
                <p className="project-description">Connects pre-round win predictions, SHAP-based player-model explanations, and contextual peer comparisons in a React dashboard.</p>
                <Tags items={['Python', 'React', 'FastAPI', 'PostgreSQL', 'XGBoost', 'SHAP']} />
                <details className="project-details"><summary>Inside the build <span className="details-symbol" aria-hidden="true" /></summary><ul><li>Series-grouped chronological splits, training-only preprocessing, and separate model selection and calibration.</li><li>A calibrated round model with 0.6356 held-out log loss and 0.6650 ROC-AUC, compared against simple baselines.</li><li>Evidence-grounded coaching that compares earlier same-agent performances and links review priorities to source records.</li><li>The contextual performance index is heuristic; postgame association and SHAP explanations do not establish causal player impact.</li></ul></details>
                <div className="project-actions"><a className="text-link" href="https://github.com/AnthonyChanng/ImpactAI" target="_blank" rel="noreferrer">Project repository <Icon name="github" /></a><span className="project-status">Hosted demo planned</span></div>
              </div>
              <ImpactEvaluation />
            </article>
            <article className="featured-project">
              <div className="featured-copy">
                <div className="project-meta"><span className="featured-label">Featured project</span><span>Sep 2026</span></div>
                <h3>Lens<span className="title-period">.</span></h3>
                <p className="project-subtitle">A spatial clinical copilot.</p>
                <p className="project-description">An iOS app that connects medication recognition with grounded drug information and patient context.</p>
                <p className="project-description">Combines on-device scanning, an AR interface, and retrieval-augmented Q&A over 1,800+ OpenFDA drug records.</p>
                <Tags items={['SwiftUI', 'ARKit', 'Core ML', 'FastAPI', 'MongoDB', 'RAG']} />
                <details className="project-details"><summary>Inside the build <span className="details-symbol" aria-hidden="true" /></summary><ul><li>Custom Create ML medication recognition, Vision barcode scanning, and OCR.</li><li>A FastAPI and MongoDB backend with 23 REST endpoints.</li><li>Guidance adapted to healthcare professional specialty and scan history, with allergy, medication-overlap, and reconciliation checks.</li></ul></details>
              </div>
              <LensDiagram />
            </article>
            <div className="project-grid">
              <article className="project-card"><div className="project-meta"><span>Full-stack platform</span><span>2025 — 2026</span></div><h3>AlumHub</h3><p className="project-description">Connecting students with the alumni who’ve been there. Built and scaled a networking platform across 24 states, with features shaped by real student feedback.</p><p className="project-result"><strong>5,000+</strong> students. <strong>24</strong> states.</p><Tags items={['React', 'Node.js', 'Firebase', 'Vercel']} /></article>
              <article className="project-card"><div className="project-meta"><span>Machine learning</span><span>Jun 2025</span></div><h3>Reinforcement Learning Poker Agent</h3><p className="project-description">Exploring how an agent learns to make better decisions. Implemented a poker agent using iterative training and reward optimization to develop its strategy.</p><p className="project-result">Learn. Play. <strong>Improve.</strong></p><Tags items={['Python', 'Reinforcement learning', 'Neural networks']} /></article>
            </div>
          </section>

          <section className="section" id="work" aria-labelledby="work-heading">
            <SectionHeading number="02" label="Experience" title="Building, researching, teaching." id="work-heading" />
            <div className="experience-list">{experience.map(item => <article className="experience" key={item.company}><div className="experience-meta"><h3>{item.company}</h3><p>{item.dates}</p><span>{item.location}</span></div><div className="experience-copy"><h4>{item.role}</h4><p>{item.description}</p><p>{item.detail}</p><Tags items={item.tags} /></div></article>)}</div>
          </section>

          <section className="section" id="about" aria-labelledby="about-heading">
            <SectionHeading number="03" label="A little more about me" title="A foundation. A growing toolkit." id="about-heading" />
            <div className="about-grid">
              <div className="education"><div className="education-top"><span className="education-mark" aria-hidden="true">GT</span><span className="eyebrow">Education</span></div><h3>Georgia Institute<br />of Technology</h3><p className="degree">B.S. Computer Science <span>Expected May 2029</span></p><p className="education-description">Threads in Artificial Intelligence and Systems & Architecture.</p><p className="coursework"><span>Coursework</span>Data Structures & Algorithms, Discrete Mathematics, Object-Oriented Programming</p><div className="awards"><span>USACO Gold</span><span>Lockheed Martin CodeQuest · Top 10</span></div></div>
              <dl className="skills">{skillGroups.map(group => <div className="skill-group" key={group.label}><dt>{group.label}</dt><dd>{group.items}</dd></div>)}</dl>
            </div>
          </section>

          <section className="contact" aria-labelledby="contact-heading"><div><p className="eyebrow">Let’s connect</p><h2 id="contact-heading">Have something in mind?</h2><p>I’d love to hear about your project, research, or next big idea.</p></div><a className="button contact-button" href="mailto:anthony.m.channg@gmail.com">Say hello <Icon name="external" /></a></section>
        </main>
        <footer><span>© {new Date().getFullYear()} Anthony Channg</span><a href="#top">Back to top <span aria-hidden="true">↑</span></a></footer>
      </div>
    </>
  )
}

export default App
