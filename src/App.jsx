import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clipboard,
  Mail,
  Menu,
  X,
} from 'lucide-react'

const PROFILE_EMAIL = 'hello@abrocodes.dev'

const projects = [
  {
    number: '01',
    title: 'Fieldnote',
    type: 'Product platform',
    description:
      'A calm operations hub for small teams to turn scattered updates into a shared, searchable rhythm.',
    tags: ['React', 'Node.js', 'MongoDB'],
    tone: 'mint',
    link: 'https://github.com/abrocodes',
  },
  {
    number: '02',
    title: 'Monument',
    type: 'Commerce system',
    description:
      'A focused storefront experience that keeps product storytelling expressive while checkout stays quick.',
    tags: ['TypeScript', 'Express', 'REST API'],
    tone: 'peach',
    link: 'https://github.com/abrocodes',
  },
  {
    number: '03',
    title: 'Relay room',
    type: 'Internal tooling',
    description:
      'A live support workspace that gives distributed teams the context they need without adding more noise.',
    tags: ['React', 'WebSockets', 'Deployment'],
    tone: 'blue',
    link: 'https://github.com/abrocodes',
  },
]

const skills = [
  { label: 'MongoDB', detail: 'Data models & queries', mark: 'M' },
  { label: 'Express', detail: 'Lean APIs & middleware', mark: 'E' },
  { label: 'React', detail: 'Interfaces with intent', mark: 'R' },
  { label: 'Node.js', detail: 'Reliable server-side flow', mark: 'N' },
  { label: 'TypeScript', detail: 'Confidence at scale', mark: 'TS' },
  { label: 'REST APIs', detail: 'Clear system contracts', mark: 'API' },
  { label: 'Deployment', detail: 'From local to live', mark: '↗' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('')

  const navItems = useMemo(
    () => [
      { label: 'Home', href: '#home', key: 'home' },
      { label: 'Work', href: '#work', key: 'work' },
      { label: 'About', href: '#about', key: 'about' },
      { label: 'Contact', href: '#contact', key: 'contact' },
    ],
    [],
  )

  useEffect(() => {
    const sections = navItems
      .map(({ key }) => document.getElementById(key))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35, 0.65] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [navItems])

  const closeMenu = () => setMenuOpen(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_EMAIL)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = PROFILE_EMAIL
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      textArea.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  const updateField = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
    if (formStatus) setFormStatus('')
  }

  const submitForm = (event) => {
    event.preventDefault()
    const { name, email, message } = formState
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus('Please complete all three fields before sending.')
      return
    }
    const subject = encodeURIComponent(`Project enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`)
    setFormStatus('Opening your email client — almost there.')
    window.location.href = `mailto:${PROFILE_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Abrocodes home">
          <span className="wordmark-mark">A</span>
          <span>abrocodes</span>
        </a>

        <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.key}
              className={activeSection === item.key ? 'active' : ''}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-talk" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-rail" aria-hidden="true">
            <span>ABR / 001</span>
            <span className="rail-line" />
            <span>06°27&apos; N</span>
          </div>

          <div className="availability-pill reveal-up">
            <span className="pulse-dot" />
            Available for select work
            <span className="availability-year">2026</span>
          </div>

          <div className="hero-heading reveal-up delay-1">
            <p className="eyebrow">MERN FullStack Developer · Nigeria</p>
            <h1>
              Hey, I&apos;m <span className="hero-name">Areo.</span>
              <br />
              I build <span className="hero-accent">useful</span>
              <br />
              things for the web.
            </h1>
          </div>

          <div className="hero-grid">
            <div className="hero-copy reveal-up delay-2">
              <p className="intro-copy">
                Abrocodes is the studio name of Areo Abraham Temitope — a full-stack developer who cares about the quiet details: a clear interface, a dependable API, and software that earns its place in someone&apos;s day.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">
                  Hire me <ArrowUpRight size={17} />
                </a>
                <button className="button button-secondary" onClick={copyEmail}>
                  {copied ? <Check size={17} /> : <Clipboard size={17} />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </div>
              <div className="micro-note">
                <span className="micro-index">01</span>
                Currently building with intention, from first route to final deploy.
              </div>
            </div>

            <div className="hero-art reveal-up delay-3" aria-label="Abstract code sculpture">
              <div className="art-topline">
                <span>ABRO / SYSTEMS</span>
                <span>SCROLL TO EXPLORE</span>
              </div>
              <div className="art-stage">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="code-sculpture">
                  <span className="code-slash">&lt;/&gt;</span>
                  <span className="code-caption">thoughtful<br />by default</span>
                </div>
                <div className="art-coordinate">06.5244° N<br />03.3792° E</div>
                <div className="art-spark spark-one">✦</div>
                <div className="art-spark spark-two">+</div>
              </div>
              <div className="art-bottomline">
                <span>FULL-STACK / FRONT TO BACK</span>
                <span className="scroll-arrow"><ArrowDownRight size={17} /></span>
              </div>
            </div>
          </div>

          <div className="hero-footer-line reveal-up delay-3">
            <span>Scroll to see selected work</span>
            <span className="line" />
            <span>01 / 04</span>
          </div>
        </section>

        <section className="marquee-band" aria-label="Abrocodes capabilities">
          <div className="marquee-track">
            <span>Interfaces with intention</span><b>✳</b><span>Systems that hold up</span><b>✳</b><span>Interfaces with intention</span><b>✳</b><span>Systems that hold up</span>
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / Selected work</p>
              <h2>Good work should<br /><em>feel inevitable.</em></h2>
            </div>
            <p className="section-side-copy">A few places where product thinking, interface craft, and full-stack engineering met in the middle.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <a className={`project-card ${project.tone}`} href={project.link} target="_blank" rel="noreferrer" key={project.number}>
                <div className="project-meta">
                  <span>{project.number}</span>
                  <span>{project.type}</span>
                </div>
                <div className="project-visual" aria-hidden="true">
                  {project.tone === 'mint' && <><div className="visual-window"><span /><span /><span /><div className="visual-lines"><i /><i /><i /><i /></div></div><div className="visual-orb" /></>}
                  {project.tone === 'peach' && <><div className="visual-sun" /><div className="visual-arc arc-a" /><div className="visual-arc arc-b" /><span className="visual-word">MONUMENT</span></>}
                  {project.tone === 'blue' && <><div className="visual-grid" /><div className="visual-cursor">↗</div><div className="visual-panel"><i /><i /><i /></div></>}
                </div>
                <div className="project-bottom">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="card-arrow"><ArrowUpRight size={19} /></span>
                </div>
                <div className="tag-row">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </a>
            ))}
          </div>
          <div className="work-endnote"><span className="line" />More case studies are taking shape <ArrowUpRight size={15} /></div>
        </section>

        <section className="about section-pad" id="about">
          <div className="about-topline">
            <p className="section-kicker">03 / The person behind the code</p>
            <span className="about-coordinate">AREO ABRAHAM TEMITOPE / ABROCODES</span>
          </div>
          <div className="about-layout">
            <div className="about-statement">
              <h2>I make the complex<br /><span>feel considered.</span></h2>
              <div className="about-signature">— Areo</div>
            </div>
            <div className="about-copy">
              <p className="about-lede">The best software does more than work. It gives people a little more confidence in what happens next.</p>
              <p>I&apos;m a MERN FullStack Developer based in Nigeria, working across the seam between product ideas and the systems that bring them to life. I like sturdy architecture, expressive interfaces, and teams that value clarity over ceremony.</p>
              <p>When I&apos;m not shipping, I&apos;m usually studying how a small interaction can make a whole product feel more human.</p>
              <a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <div className="skills-wrap">
            <div className="skills-label"><span>Toolkit /</span><span>07 disciplines</span></div>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-item" key={skill.label}>
                  <span className={`skill-mark mark-${index}`}>{skill.mark}</span>
                  <span className="skill-name">{skill.label}</span>
                  <span className="skill-detail">{skill.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-card">
            <div className="contact-topline">
              <p className="section-kicker">04 / Let&apos;s make something useful</p>
              <span className="contact-status"><span className="pulse-dot" /> Open to good problems</span>
            </div>
            <div className="contact-layout">
              <div className="contact-heading">
                <h2>Have a problem<br />worth <em>solving?</em></h2>
                <p>Tell me where you want to go. I&apos;ll bring a clear head, a full-stack toolkit, and a soft spot for the last 10%.</p>
                <a className="contact-email" href={`mailto:${PROFILE_EMAIL}`}>{PROFILE_EMAIL} <ArrowUpRight size={18} /></a>
              </div>
              <form className="contact-form" onSubmit={submitForm}>
                <label>
                  <span>Your name</span>
                  <input name="name" value={formState.name} onChange={updateField} placeholder="Jane / Company" autoComplete="name" />
                </label>
                <label>
                  <span>Email address</span>
                  <input name="email" type="email" value={formState.email} onChange={updateField} placeholder="you@company.com" autoComplete="email" />
                </label>
                <label>
                  <span>What are we making?</span>
                  <textarea name="message" value={formState.message} onChange={updateField} placeholder="A short note about the project, problem, or possibility..." rows="4" />
                </label>
                {formStatus && <p className={`form-status ${formStatus.startsWith('Please') ? 'error' : ''}`} role="status">{formStatus}</p>}
                <button className="button button-light form-submit" type="submit">Send enquiry <ArrowUpRight size={17} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <div className="footer-main">
          <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">A</span><span>abrocodes</span></a>
          <p>Built with intent in Lagos<br />and wherever the work takes me.</p>
          <div className="footer-links">
            <a href="https://github.com/abrocodes" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> GitHub</a>
            <a href="https://www.linkedin.com/in/areo-abraham-temitope" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> LinkedIn</a>
            <a href={`mailto:${PROFILE_EMAIL}`}><Mail size={15} /> Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Abrocodes</span>
          <span>Designed &amp; developed by Areo Abraham Temitope</span>
          <a href="#home">Back to top <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </div>
  )
}

export default App
