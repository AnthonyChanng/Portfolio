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
    company: 'Envite',
    role: 'Software Engineering Intern',
    dates: 'Incoming — Spring 2027',
    location: 'Remote',
    description: 'Joining the mobile team to build features for Envite’s consumer-facing iOS app in React Native.',
    tags: ['React Native', 'iOS'],
  },
  {
    company: 'AlumHub',
    role: 'Founder & Lead Software Developer',
    dates: 'May 2025 — Mar 2026',
    location: 'Remote',
    description: 'Founded and built a student–alumni networking platform that reached 5,000+ student signups across 24 states, helping students find and message alumni from their own schools.',
    detail: 'Ran a 50+ user beta and shipped 5 features from its feedback, including threaded messaging, growing the platform 28%. Cut feed and account load times 75%, from 8 s to 2 s, by profiling MongoDB query plans and indexing user and post lookups, and ended duplicate email and Google accounts by linking Firebase credentials to one identity, verified server-side.',
    tags: ['React', 'Node.js', 'MongoDB', 'Firebase'],
  },
  {
    company: 'Algoverse AI Research',
    role: 'AI Safety Researcher',
    dates: 'Jul 2025 — Nov 2025',
    location: 'Remote',
    description: 'Second author of “Factor(U,T): Controlling Untrusted AI by Monitoring their Plans,” accepted to the AAAI 2026 Workshop on Trust and Control in Agentic AI.',
    detail: 'Designed blue-team monitor prompts for a three-stage AI control pipeline that screens untrusted models’ code for hidden backdoors, evaluated on 342 BigCodeBench tasks. Showed that code-aware monitors catch backdoors far better than plan-only monitors (0.96 against 0.52 AUROC, with 1,000-iteration bootstrap confidence intervals), cutting attack success rate from 13.2% to 1.2%.',
    tags: ['AI control', 'LLM evaluation', 'Research'],
  },
]

const skillGroups = [
  { label: 'Languages', items: 'Python, TypeScript, JavaScript, Go, Swift, Java, SQL' },
  { label: 'Web & mobile', items: 'React, React Native, Next.js, SwiftUI, ARKit, Xcode' },
  { label: 'Backend & infrastructure', items: 'Node.js, FastAPI, PostgreSQL, MongoDB, Firebase, Docker, GitHub Actions, Playwright' },
  { label: 'AI & machine learning', items: 'XGBoost, SHAP, RAG, Core ML, LLM evaluation' },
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

function QueueDiagram() {
  return (
    <div className="lens-diagram queue-diagram" role="img" aria-label="QueueFlow job lifecycle: a job is enqueued over HTTP or inside the caller's transaction, claimed in a batch under a lease, run while heartbeats renew the lease, and recovered by another worker if its lease expires. In ten chaos runs of 50,000 jobs each, 132 worker kills lost no job.">
      <div className="diagram-top"><span className="queue-wordmark"><span className="queue-symbol" />queueflow</span><span className="diagram-caption">Job lifecycle</span></div>
      <div className="diagram-flow">
        <div className="flow-step"><span className="flow-number">01</span><div><strong>Enqueue</strong><span>Over HTTP or inside the caller’s transaction</span></div><span className="flow-indicator" /></div>
        <div className="flow-connector"><span>FOR UPDATE SKIP LOCKED</span></div>
        <div className="flow-step"><span className="flow-number">02</span><div><strong>Claim</strong><span>A batch of due jobs, each under a lease</span></div><span className="flow-indicator" /></div>
        <div className="flow-connector"><span>Heartbeat every third of the lease</span></div>
        <div className="flow-step"><span className="flow-number">03</span><div><strong>Run</strong><span>Succeed, retry with backoff, or end as dead</span></div><span className="flow-indicator" /></div>
        <div className="flow-connector"><span>Lease expired</span></div>
        <div className="flow-step"><span className="flow-number">04</span><div><strong>Recover</strong><span>A crashed worker’s jobs run again</span></div><span className="flow-indicator" /></div>
      </div>
      <div className="diagram-bottom"><span>Go → PostgreSQL, no broker</span><span>132 kills, 0 jobs lost</span></div>
    </div>
  )
}

function ImpactEvaluation() {
  // Log loss on the 2026 test season, from the ImpactAI README (model version v1-4755c6c4a49d).
  // Every bar starts at zero and shares one scale.
  const scale = 0.75
  const groups = [
    {
      title: 'Round model',
      summary: 'Win estimate before the round',
      count: '25,293',
      unit: 'held-out rounds',
      rows: [
        { label: 'Constant 50%', value: 0.6931 },
        { label: 'Buy class alone', value: 0.6345 },
        { label: 'Logistic regression', value: 0.6302 },
        { label: 'ImpactAI', value: 0.6223, selected: true },
      ],
    },
    {
      title: 'Player model',
      summary: 'A stat line’s link to a win',
      count: '15,870',
      unit: 'held-out player rows',
      rows: [
        { label: 'ACS alone', value: 0.6482 },
        { label: 'K/D alone', value: 0.5326 },
        { label: 'ImpactAI', value: 0.423, selected: true },
      ],
    },
  ]
  return (
    <figure className="impact-evaluation" aria-labelledby="impact-evaluation-title">
      <figcaption id="impact-evaluation-title"><span className="diagram-caption">Model evaluation</span><strong>Scored once on an unseen season.</strong><span>Trained through 2024. Tuned on 2025. Tested on 2026.</span></figcaption>
      <div className="impact-benchmarks">
        <p className="diagram-caption">Log loss · lower is better</p>
        <div className="impact-groups">
          {groups.map(group => (
            <div className="impact-group" key={group.title}>
              <p className="impact-group-title">{group.title}</p>
              <p className="impact-group-summary">{group.summary}</p>
              <p className="impact-group-count"><strong>{group.count}</strong> {group.unit}</p>
              {group.rows.map(row => <div className={`impact-benchmark${row.selected ? ' selected' : ''}`} key={row.label}><div><span>{row.label}</span><strong>{row.value.toFixed(4)}</strong></div><div className="benchmark-track" aria-hidden="true"><span style={{ width: `${row.value / scale * 100}%` }} /></div></div>)}
            </div>
          ))}
        </div>
      </div>
      <p className="impact-evaluation-note">Within each model, every predictor is scored on the same 2026 rows. Round figures cover the rounds with recorded economy.</p>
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
                <div className="project-meta"><span className="featured-label">Featured project</span><span>Nov 2026 — Present</span></div>
                <h3 id="impact-project-title">ImpactAI<span className="title-period">.</span></h3>
                <p className="project-subtitle">Performance, explained.</p>
                <p className="project-description">A full-stack analytics platform for professional VALORANT, built on six Champions Tour seasons (2021–2026): 27,380 maps, 559,386 rounds, and 273,800 player records.</p>
                <p className="project-description">Connects pre-round win estimates, SHAP-based player-model explanations, and contextual peer comparisons in a Next.js dashboard.</p>
                <Tags items={['Python', 'FastAPI', 'PostgreSQL', 'XGBoost', 'SHAP', 'Next.js', 'Playwright']} />
                <details className="project-details"><summary>Inside the build <span className="details-symbol" aria-hidden="true" /></summary><ul><li>Both models were trained on seasons through 2024, chosen and calibrated on 2025, then scored once on the unseen 2026 season, with 95% intervals from 1,000 bootstrap resamples of whole series.</li><li>Round model: 0.6223 log loss on 25,293 held-out rounds, against 0.6345 for a one-input buy-class baseline and 0.6302 for logistic regression on the same inputs.</li><li>Player model: 0.4230 log loss and 0.8832 ROC-AUC on 15,870 held-out player rows, against 0.5326 and 0.8046 for K/D alone.</li><li>A review plan that compares one performance with up to nine of the player’s earlier maps on the same agent, and links each observation to the map it came from.</li><li>Cut the player list’s p99 latency 29×, from 966 ms to 34 ms with 8 concurrent clients, by precomputing per-player totals at import after <code>EXPLAIN ANALYZE</code> showed every request aggregating 132K rows. On today’s larger dataset it measures 21.9 ms.</li><li>The API peaks at 265 MiB inside a 512 MiB container, and no request failed in a 69,000-request benchmark across 23 endpoints. All timings are from one laptop.</li><li>Deployed on the free plans of Vercel, Render and Neon. The API wakes from sleep in 47 s, then answers a listing in about 55 ms and a round estimate in about 200 ms (medians, one client). Per-visitor and overall rate limits and a shared secret keep requests on the site’s CDN.</li><li>Limits: the round model’s margin over simple baselines is small, and in overtime it is no better than a coin flip. The player model and its SHAP explanations describe association, not causal impact.</li></ul></details>
                <div className="project-actions"><a className="text-link" href="https://impactai-hazel.vercel.app" target="_blank" rel="noreferrer">Live demo <Icon name="external" /></a><a className="text-link" href="https://github.com/AnthonyChanng/ImpactAI" target="_blank" rel="noreferrer">Project repository <Icon name="github" /></a></div>
              </div>
              <ImpactEvaluation />
            </article>
            <article className="featured-project" aria-labelledby="queue-project-title">
              <div className="featured-copy">
                <div className="project-meta"><span className="featured-label">Benchmarked and chaos-tested</span><span>Nov 2026 — Present</span></div>
                <h3 id="queue-project-title">QueueFlow<span className="title-period">.</span></h3>
                <p className="project-subtitle">Background jobs that survive a crash.</p>
                <p className="project-description">A durable, at-least-once job queue written in Go on PostgreSQL alone, with no Redis or separate broker.</p>
                <p className="project-description">Workers claim jobs with <code>FOR UPDATE SKIP LOCKED</code>, renew their leases with heartbeats while handlers run, and recover the jobs of workers that crash.</p>
                <p className="project-description">Measured with PostgreSQL limited to 4 CPUs: 3,170 jobs a second draining a backlog, and no job lost across 132 worker kills over 500,000 jobs.</p>
                <Tags items={['Go', 'PostgreSQL', 'pgx', 'LISTEN/NOTIFY', 'Docker', 'GitHub Actions']} />
                <details className="project-details"><summary>Inside the build <span className="details-symbol" aria-hidden="true" /></summary><ul><li>Throughput: 4 workers drained a backlog at 3,170 jobs/s (2,988 to 3,215 over three runs), and one worker reached 2,294. 16 workers were no faster and 32 were slower, because PostgreSQL’s 4 CPUs were full and completions waited for row locks held by other workers’ claims.</li><li>Chaos: ten runs of 50,000 jobs, with a worker process killed by <code>kill -9</code> every 5 to 10 s. 132 kills lost no job, and a recorded kill explains each of the 2,038 jobs that ran more than once. A killed worker’s jobs were back in the queue a median of 2.0 to 2.1 s later, with a 2 s lease.</li><li>Start latency: at 100 jobs/s, <code>LISTEN/NOTIFY</code> started a job on an idle worker 0.84 ms after it was enqueued at the median (33 ms at p99), against 509 ms with polling once a second. The price is enqueue speed under load: 1,336 jobs/s with notifications and 3,873 without.</li><li>Concurrent claiming: 8 claimers over 10,000 jobs took each job exactly once. Idempotency keys make a repeated submission return the first job: 16 concurrent identical submissions created one job.</li><li>An outcome is recorded only for the current, unexpired lease, and database triggers reject illegal state transitions, even from raw SQL. Failures retry with full-jitter backoff up to an attempt limit, then the job ends as dead.</li><li>Every benchmark run ends with a check that each job ran the number of times it should have, counted by the handler and not by the queue. All 139 runs passed, and five planted bugs each made a run fail.</li><li>240 unit tests and subtests and 81 PostgreSQL integration tests run in CI with the race detector. Prometheus metrics, JSON logs, and an admin command line are built in.</li><li>Limits: every number is from one laptop that the benchmark and PostgreSQL shared, and runs of one setup with 16 or 32 workers differ by up to 56%. The repository records the command, the commit, and the setup behind each figure.</li></ul></details>
                <div className="project-actions"><a className="text-link" href="https://github.com/AnthonyChanng/queueflow" target="_blank" rel="noreferrer">Project repository <Icon name="github" /></a><a className="text-link" href="https://github.com/AnthonyChanng/queueflow/blob/main/docs/benchmarks.md" target="_blank" rel="noreferrer">Benchmarks and chaos runs <Icon name="external" /></a></div>
              </div>
              <QueueDiagram />
            </article>
            <article className="featured-project">
              <div className="featured-copy">
                <div className="project-meta"><span className="featured-label">Top 5 · HackGT 13 AR track</span><span>Sep 2026</span></div>
                <h3>Lens<span className="title-period">.</span></h3>
                <p className="project-subtitle">A spatial clinical copilot.</p>
                <p className="project-description">An AR assistant for iOS that identifies pill bottles through the camera and overlays drug information on them in real time. Built with a three-person team at HackGT 13.</p>
                <p className="project-description">Combines on-device scanning, an AR interface, and retrieval-augmented Q&A over 1,800+ OpenFDA drug records.</p>
                <Tags items={['SwiftUI', 'ARKit', 'Core ML', 'FastAPI', 'MongoDB', 'RAG']} />
                <details className="project-details"><summary>Inside the build <span className="details-symbol" aria-hidden="true" /></summary><ul><li>Custom Create ML medication recognition, Vision barcode scanning, and OCR.</li><li>A FastAPI and MongoDB backend with 23 REST endpoints.</li><li>Guidance adapted to healthcare professional specialty and scan history, with allergy, medication-overlap, and reconciliation checks.</li></ul></details>
              </div>
              <LensDiagram />
            </article>
            <div className="project-grid">
              <article className="project-card project-card-wide"><div className="project-meta"><span>Full-stack platform</span><span>2025 — 2026</span></div><div className="project-card-body"><div><h3>AlumHub</h3><p className="project-description">Connecting students with the alumni who’ve been there. Built and scaled a networking platform across 24 states, with features shaped by real student feedback.</p></div><div><p className="project-result"><strong>5,000+</strong> student signups. <strong>24</strong> states.</p><Tags items={['React', 'Node.js', 'MongoDB', 'Firebase']} /></div></div></article>
              
            </div>
          </section>

          <section className="section" id="work" aria-labelledby="work-heading">
            <SectionHeading number="02" label="Experience" title="Building and researching." id="work-heading" />
            <div className="experience-list">{experience.map(item => <article className="experience" key={item.company}><div className="experience-meta"><h3>{item.company}</h3><p>{item.dates}</p><span>{item.location}</span></div><div className="experience-copy"><h4>{item.role}</h4><p>{item.description}</p>{item.detail && <p>{item.detail}</p>}<Tags items={item.tags} /></div></article>)}</div>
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
