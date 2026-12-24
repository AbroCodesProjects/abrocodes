import { useEffect, useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Clipboard, Mail, Menu, X } from 'lucide-react'
import AdminPage from './Admin.jsx'
import { DEFAULT_CONTENT, mergeContent } from './content.js'
import logoImage from './abrocodes_logo.webp'

const PROFILE_EMAIL = DEFAULT_CONTENT.settings.email

const safeExternalUrl = (url) => {
  if (typeof url !== 'string') return ''
  const trimmed = url.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : ''
}

function CapabilityVisual({ capability }) {
  if (capability.tone === 'mint') {
    return (
      <>
        <div className="visual-window">
          <span />
          <span />
          <span />
          <div className="visual-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="visual-orb" />
      </>
    )
  }

  if (capability.tone === 'peach') {
    return (
      <>
        <div className="visual-sun" />
        <div className="visual-arc arc-a" />
        <div className="visual-arc arc-b" />
        <span className="visual-word">{capability.visualLabel || capability.category}</span>
      </>
    )
  }

  if (capability.tone === 'lilac') {
    return (
      <div className="visual-kg">
        <div className="kg-ring" />
        <span className="kg-line kg-line-a" />
        <span className="kg-line kg-line-b" />
        <span className="kg-line kg-line-c" />
        <span className="kg-line kg-line-d" />
        <span className="kg-node kg-node-hub" />
        <span className="kg-node kg-node-a" />
        <span className="kg-node kg-node-b" />
        <span className="kg-node kg-node-c" />
        <span className="kg-node kg-node-d" />
      </div>
    )
  }

  return (
    <>
      <div className="visual-grid" />
      <div className="visual-cursor">↗</div>
      <div className="visual-panel">
        <i />
        <i />
        <i />
      </div>
    </>
  )
}

function Portfolio() {
  const [content, setContent] = useState(DEFAULT_CONTENT)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('')
  const [capabilityFilter, setCapabilityFilter] = useState('All')
  const [selectedCapability, setSelectedCapability] = useState(null)

  const profileEmail = content.settings?.email || PROFILE_EMAIL
  const regionTag = content.settings?.regionTag || 'LAGOS → OSOGBO'

  const orderedFeatures = useMemo(() => {
    const list = Array.isArray(content.features)
      ? content.features
      : Array.isArray(DEFAULT_CONTENT.features)
        ? DEFAULT_CONTENT.features
        : []
    const flaggedIndex = list.findIndex((item) => item?.featured)
    if (flaggedIndex <= 0) return list
    return [
      list[flaggedIndex],
      ...list.slice(0, flaggedIndex),
      ...list.slice(flaggedIndex + 1),
    ]
  }, [content.features])

  const [leadFeature, ...moreFeatures] = orderedFeatures
  const hasFeatures = Boolean(leadFeature)
  const totalSections = hasFeatures ? '05' : '04'

  const navItems = useMemo(
    () => [
      { label: 'Home', href: '#home', key: 'home' },
      { label: 'Skills', href: '#skills', key: 'skills' },
      { label: 'About', href: '#about', key: 'about' },
      ...(hasFeatures ? [{ label: 'Press', href: '#press', key: 'press' }] : []),
      { label: 'Contact', href: '#contact', key: 'contact' },
    ],
    [hasFeatures],
  )

  const capabilities = useMemo(
    () => (Array.isArray(content.capabilities) ? content.capabilities : []),
    [content.capabilities],
  )

  const filters = useMemo(
    () => ['All', ...new Set(capabilities.map((item) => item.category).filter(Boolean))],
    [capabilities],
  )

  const visibleCapabilities = useMemo(
    () =>
      capabilityFilter === 'All'
        ? capabilities
        : capabilities.filter((item) => item.category === capabilityFilter),
    [capabilities, capabilityFilter],
  )

  const marqueeItems = useMemo(
    () => (Array.isArray(content.marquee) && content.marquee.length > 0 ? content.marquee : DEFAULT_CONTENT.marquee),
    [content.marquee],
  )

  const footerSocials = useMemo(
    () =>
      [
        { label: 'GitHub', url: safeExternalUrl(content.settings?.githubUrl) },
        { label: 'LinkedIn', url: safeExternalUrl(content.settings?.linkedinUrl) },
        { label: 'Wikidata', url: safeExternalUrl(content.settings?.wikidataUrl) },
        { label: 'IMDb', url: safeExternalUrl(content.settings?.imdbUrl) },
      ].filter((item) => Boolean(item.url)),
    [content.settings],
  )

  useEffect(() => {
    fetch('/api/content')
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!payload?.content) return
        setContent((current) => mergeContent(current, payload.content))
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const sections = navItems.map(({ key }) => document.getElementById(key)).filter(Boolean)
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

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setSelectedCapability(null)
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = selectedCapability ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [selectedCapability])

  const closeMenu = () => setMenuOpen(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileEmail)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = profileEmail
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

  const inquireAboutCapability = (capability) => {
    setFormState((current) =>
      current.message.trim()
        ? current
        : {
            ...current,
            message: `Hi Areo, I'd like to talk about ${capability.title}. `,
          },
    )
    setSelectedCapability(null)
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
    window.location.href = `mailto:${profileEmail}?subject=${subject}&body=${body}`
  }

  const selectedDeliverables = Array.isArray(selectedCapability?.deliverables)
    ? selectedCapability.deliverables.map((item) => item.trim()).filter(Boolean)
    : []

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Abrocodes home">
          <img src={logoImage} alt="Abrocodes logo" className="wordmark-logo" width="32" height="32" />
          <span>{content.settings?.displayName || 'abrocodes'}</span>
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
            <span>NG · WAT</span>
          </div>
          <div className="availability-pill reveal-up">
            <span className="pulse-dot" />
            {content.hero.availability}
            <span className="availability-year">{content.hero.year}</span>
          </div>
          <div className="hero-heading reveal-up delay-1">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>
              Hey, I&apos;m <span className="hero-name">{content.hero.name}</span>
              <br />
              I build <span className="hero-accent">{content.hero.accent}</span>
              <br />
              {content.hero.titleTail}
            </h1>
          </div>
          <div className="hero-grid">
            <div className="hero-copy reveal-up delay-2">
              <p className="intro-copy">{content.hero.description}</p>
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
                {content.hero.microNote}
              </div>
            </div>
            <div className="hero-art reveal-up delay-3" aria-label="Abstract code sculpture">
              <div className="art-topline">
                <span>ABRO / CAPABILITIES</span>
                <span>SCROLL TO EXPLORE</span>
              </div>
              <div className="art-stage">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="code-sculpture">
                  <span className="code-slash">&lt;/&gt;</span>
                  <span className="code-caption">
                    thoughtful
                    <br />
                    by default
                  </span>
                </div>
                <div className="art-coordinate">
                  {regionTag}
                  <br />
                  UTC +01:00
                </div>
                <div className="art-spark spark-one">✦</div>
                <div className="art-spark spark-two">+</div>
              </div>
              <div className="art-bottomline">
                <span>WEB · INFRA · SEARCH · WIKI</span>
                <span className="scroll-arrow">
                  <ArrowDownRight size={17} />
                </span>
              </div>
            </div>
          </div>
          <div className="hero-footer-line reveal-up delay-3">
            <span>Scroll to explore capabilities</span>
            <span className="line" />
            <span>01 / {totalSections}</span>
          </div>
        </section>

        <section className="marquee-band" aria-label="Abrocodes capabilities">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
                {marqueeItems.map((item, idx) => (
                  <span className="marquee-item" key={`${dup}-${idx}`}>
                    <span>{item}</span>
                    <b>✳</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="capabilities section-pad" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / Capabilities</p>
              <h2>
                Skills built for
                <br />
                <em>real delivery.</em>
              </h2>
            </div>
            <p className="section-side-copy">
              Focused on what I bring to a brief today — full-stack engineering, self-hosted systems, search visibility, and structured knowledge work.
            </p>
          </div>
          <div className="capability-filter-bar" aria-label="Filter capabilities">
            <span className="filter-label">Discipline /</span>
            <div className="filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={capabilityFilter === filter ? 'active' : ''}
                  onClick={() => setCapabilityFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="filter-count">
              {visibleCapabilities.length}{' '}
              {visibleCapabilities.length === 1 ? 'discipline' : 'disciplines'}
            </span>
          </div>
          <div className={`capability-list ${visibleCapabilities.length === 1 ? 'is-single' : ''}`}>
            {visibleCapabilities.map((capability, idx) => (
              <button
                className={`capability-card ${capability.tone || 'mint'}`}
                onClick={() => setSelectedCapability(capability)}
                key={capability.id || `${capability.title}-${idx}`}
                aria-label={`View what ${capability.title} covers`}
              >
                <div className="capability-meta">
                  <span>{capability.number || String(idx + 1).padStart(2, '0')}</span>
                  <span>{capability.category}</span>
                </div>
                <div className="capability-visual" aria-hidden="true">
                  <CapabilityVisual capability={capability} />
                </div>
                <div className="capability-bottom">
                  <div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                  </div>
                  <span className="card-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <div className="tag-row">
                  {(capability.tags || [])
                    .map((tag) => tag.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
              </button>
            ))}
          </div>
          {visibleCapabilities.length === 0 && (
            <div className="empty-capabilities">
              No capability sits under “{capabilityFilter}” yet.
            </div>
          )}
          <div className="capability-endnote">
            <span className="line" />
            Click any card to see what&apos;s covered <ArrowUpRight size={15} />
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="about-topline">
            <p className="section-kicker">03 / The person behind the stack</p>
            <span className="about-coordinate">AREO ABRAHAM TEMITOPE / ABROCODES</span>
          </div>
          <div className="about-layout">
            <div className="about-statement">
              <h2>
                {content.about.heading}
                <br />
                <span>{content.about.headingAccent}</span>
              </h2>
              <div className="about-signature">{content.about.signature}</div>
            </div>
            <div className="about-copy">
              <p className="about-lede">{content.about.lede}</p>
              <p>{content.about.body}</p>
              <p>{content.about.secondary}</p>
              <a className="text-link" href="#contact">
                Start a conversation <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="skills-wrap">
            <div className="skills-label">
              <span>Technical toolkit /</span>
              <span>{(content.skills || []).length} tools &amp; areas</span>
            </div>
            <div className="skills-grid">
              {(content.skills || []).map((skill, index) => (
                <div className="skill-item" key={skill.id || `${skill.label}-${index}`}>
                  <span className="skill-mark">{skill.mark}</span>
                  <span className="skill-name">{skill.label}</span>
                  <span className="skill-detail">{skill.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {leadFeature && (() => {
          const leadUrl = safeExternalUrl(leadFeature.url)
          const leadIndex = '01'

          return (
            <section className="featured section-pad" id="press" aria-labelledby="featured-heading">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">04 / Featured in</p>
                  <h2 id="featured-heading">
                    Selected press
                    <br />
                    <em>&amp; recognition.</em>
                  </h2>
                </div>
                <p className="section-side-copy">
                  Conversations, profiles, and write-ups covering the work and the path behind it.
                </p>
              </div>

              <article className="press-feature">
                <div className="press-feature-meta">
                  <div className="press-index-row">
                    <span className="press-number">{leadIndex}</span>
                    <span className="press-badge">Featured</span>
                  </div>

                  <div className="press-publication">
                    {leadFeature.logo ? (
                      <img
                        src={leadFeature.logo}
                        alt={`${leadFeature.publication} logo`}
                        className="press-logo"
                      />
                    ) : (
                      <span className="press-masthead">{leadFeature.publication}</span>
                    )}
                    {leadFeature.domain && <span className="press-domain">{leadFeature.domain}</span>}
                  </div>

                  <div className="press-meta-tags">
                    {leadFeature.type && <span>{leadFeature.type}</span>}
                    {leadFeature.dateLabel &&
                      (leadFeature.isoDate ? (
                        <time dateTime={leadFeature.isoDate}>{leadFeature.dateLabel}</time>
                      ) : (
                        <span>{leadFeature.dateLabel}</span>
                      ))}
                  </div>
                </div>

                <div className="press-feature-body">
                  <h3>{leadFeature.title}</h3>
                  {leadFeature.excerpt && <p className="press-excerpt">{leadFeature.excerpt}</p>}
                  {leadUrl && (
                    <a
                      className="press-cta"
                      href={leadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read "${leadFeature.title}" on ${leadFeature.publication}`}
                    >
                      Read full article <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>

              {moreFeatures.length > 0 && (
                <ol className="press-list" start={2} aria-label="More press features">
                  {moreFeatures.map((item, idx) => {
                    const itemUrl = safeExternalUrl(item.url)
                    const number = String(idx + 2).padStart(2, '0')
                    const key = item.id || `${item.publication}-${idx}`
                    const rowContent = (
                      <>
                        <span className="press-row-index">{number}</span>
                        <span className="press-row-pub">{item.publication}</span>
                        <span className="press-row-title">{item.title}</span>
                        <span className="press-row-meta">
                          {item.type && <span>{item.type}</span>}
                          {item.dateLabel && <span>{item.dateLabel}</span>}
                        </span>
                        {itemUrl && (
                          <span className="press-row-arrow" aria-hidden="true">
                            <ArrowUpRight size={17} />
                          </span>
                        )}
                      </>
                    )

                    return (
                      <li key={key}>
                        {itemUrl ? (
                          <a
                            className="press-row"
                            href={itemUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {rowContent}
                          </a>
                        ) : (
                          <div className="press-row is-static">{rowContent}</div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              )}

              <div className="press-endnote">
                <span className="line" />
                <span>More features coming soon</span>
                <a href="#contact">
                  Media enquiries <ArrowUpRight size={15} />
                </a>
              </div>
            </section>
          )
        })()}

        <section className="contact section-pad" id="contact">
          <div className="contact-card">
            <div className="contact-topline">
              <p className="section-kicker">
                {hasFeatures ? '05' : '04'} / Let&apos;s make something useful
              </p>
              <span className="contact-status">
                <span className="pulse-dot" /> Freelance &amp; white-label ready
              </span>
            </div>
            <div className="contact-layout">
              <div className="contact-heading">
                <h2>
                  {content.contact.heading}
                  <br />
                  <em>{content.contact.headingAccent}</em>
                </h2>
                <p>{content.contact.description}</p>
                <a className="contact-email" href={`mailto:${profileEmail}`}>
                  {profileEmail} <ArrowUpRight size={18} />
                </a>
              </div>
              <form className="contact-form" onSubmit={submitForm}>
                <label>
                  <span>Your name</span>
                  <input
                    name="name"
                    value={formState.name}
                    onChange={updateField}
                    placeholder="Jane / Company"
                    autoComplete="name"
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={updateField}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </label>
                <label>
                  <span>What are we working on?</span>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={updateField}
                    placeholder="A quick note on the scope, skill set needed, or brief..."
                    rows={4}
                  />
                </label>
                {formStatus && (
                  <p
                    className={`form-status ${formStatus.startsWith('Please') ? 'error' : ''}`}
                    role="status"
                  >
                    {formStatus}
                  </p>
                )}
                <button className="button button-light form-submit" type="submit">
                  Send enquiry <ArrowUpRight size={17} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <div className="footer-main">
          <a className="wordmark footer-wordmark" href="#home">
            <img src={logoImage} alt="Abrocodes logo" className="wordmark-logo" width="32" height="32" />
            <span>{content.settings?.displayName || 'abrocodes'}</span>
          </a>
          <p>
            Built with intent in {content.settings?.location || 'Osogbo, Nigeria'}
            <br />
            Available remote, direct, or white-label.
          </p>
          <div className="footer-links">
            {footerSocials.map((item) => (
              <a key={item.label} href={item.url} target="_blank" rel="noreferrer">
                <ArrowUpRight size={15} /> {item.label}
              </a>
            ))}
            <a href={`mailto:${profileEmail}`}>
              <Mail size={15} /> Email
            </a>
            <a href="/admin">
              Admin editor <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Abrocodes</span>
          <span>Designed &amp; developed by Areo Abraham Temitope</span>
          <a href="#home">
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>

      {selectedCapability && (
        <div
          className="capability-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedCapability(null)}
        >
          <article
            className={`capability-modal ${selectedCapability.tone || 'mint'}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="capability-modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setSelectedCapability(null)}
              aria-label="Close capability details"
            >
              <X size={20} />
            </button>
            <div className="modal-kicker">
              <span>
                {selectedCapability.number} / {selectedCapability.category}
              </span>
              <span>Core capability</span>
            </div>
            <h2 id="capability-modal-title">{selectedCapability.title}</h2>
            <p className="modal-description">
              {selectedCapability.details || selectedCapability.description}
            </p>
            {selectedDeliverables.length > 0 && (
              <div className="modal-deliverables">
                <p className="modal-subhead">What this covers</p>
                <ul>
                  {selectedDeliverables.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="modal-tags">
              {(selectedCapability.tags || [])
                .map((tag) => tag.trim())
                .filter(Boolean)
                .map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
            </div>
            <div className="modal-footer">
              <span>Available standalone or white-label.</span>
              <a
                className="modal-action"
                href="#contact"
                onClick={() => inquireAboutCapability(selectedCapability)}
              >
                Discuss this capability <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      )}
    </div>
  )
}

function App() {
  return window.location.pathname === '/admin' ? <AdminPage /> : <Portfolio />
}

export default App
