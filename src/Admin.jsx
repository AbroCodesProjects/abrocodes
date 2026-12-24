import { useEffect, useState } from 'react'
import { ArrowLeft, Check, Database, LockKeyhole, Plus, RefreshCw, Save, Trash2 } from 'lucide-react'
import { DEFAULT_CONTENT, mergeContent } from './content'

const clone = (value) => JSON.parse(JSON.stringify(value))

function AdminPage() {
  const [draft, setDraft] = useState(clone(DEFAULT_CONTENT))
  const [password, setPassword] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [status, setStatus] = useState('')
  const [statusTone, setStatusTone] = useState('ok')
  const [health, setHealth] = useState({ status: 'checking', database: 'checking', source: 'checking' })
  const [saving, setSaving] = useState(false)

  const showStatus = (message, tone = 'ok') => {
    setStatus(message)
    setStatusTone(tone)
  }

  const loadContent = async () => {
    try {
      const response = await fetch('/api/content')
      const payload = await response.json()
      if (payload?.content) setDraft(mergeContent(DEFAULT_CONTENT, payload.content))
    } catch {
      showStatus('The API is unavailable. Check that the server is running on port 3000.', 'error')
    }
  }

  const loadHealth = async () => {
    try {
      const response = await fetch('/api/health')
      const payload = await response.json()
      setHealth(payload)
    } catch {
      setHealth({ status: 'offline', database: 'offline', source: 'unavailable' })
    }
  }

  useEffect(() => {
    loadContent()
    loadHealth()
  }, [])

  const unlock = async (event) => {
    event.preventDefault()
    setStatus('')
    try {
      const response = await fetch('/api/admin/verify', { headers: { 'x-admin-password': password } })
      if (!response.ok) throw new Error('invalid')
      setUnlocked(true)
      showStatus('Editor unlocked. Changes will be written to the connected content store.')
    } catch {
      showStatus('That password did not unlock the editor.', 'error')
    }
  }

  const save = async () => {
    setSaving(true)
    showStatus('Saving content…')
    const normalized = {
      ...clone(draft),
      capabilities: (draft.capabilities || []).map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, '0'),
        tags: (item.tags || []).map((tag) => tag.trim()).filter(Boolean),
        deliverables: (item.deliverables || []).map((line) => line.trim()).filter(Boolean),
      })),
      skills: (draft.skills || []).map((skill) => ({
        ...skill,
        label: (skill.label || '').trim(),
        detail: (skill.detail || '').trim(),
        mark: (skill.mark || '').trim(),
      })),
    }

    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify(normalized),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || 'Save failed')
      setDraft(mergeContent(DEFAULT_CONTENT, payload.content))
      showStatus(
        payload.source === 'postgres'
          ? 'Saved to PostgreSQL.'
          : 'Saved to the local fallback store. Add DATABASE_URL for persistent storage.',
      )
      loadHealth()
    } catch (error) {
      showStatus(error.message || 'Could not save the changes.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const update = (section, key, value) => {
    setDraft((current) => ({ ...current, [section]: { ...current[section], [key]: value } }))
  }

  const updateCapability = (index, key, value) => {
    setDraft((current) => ({
      ...current,
      capabilities: current.capabilities.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }))
  }

  const addCapability = () => {
    setDraft((current) => ({
      ...current,
      capabilities: [
        ...(current.capabilities || []),
        {
          id: `capability-${Date.now()}`,
          number: String((current.capabilities || []).length + 1).padStart(2, '0'),
          category: 'Engineering',
          title: 'New capability',
          visualLabel: 'SKILL',
          description: 'Add a concise summary of what this skill solves.',
          details: 'Add the longer explanation displayed inside the capability modal.',
          deliverables: ['Deliverable or scope item one', 'Deliverable or scope item two'],
          tags: ['Tool'],
          tone: 'mint',
        },
      ],
    }))
  }

  const removeCapability = (index) => {
    setDraft((current) => ({
      ...current,
      capabilities: current.capabilities.filter((_, itemIndex) => itemIndex !== index),
    }))
  }

  const updateSkill = (index, key, value) => {
    setDraft((current) => ({
      ...current,
      skills: current.skills.map((skill, skillIndex) =>
        skillIndex === index ? { ...skill, [key]: value } : skill,
      ),
    }))
  }

  const addSkill = () => {
    setDraft((current) => ({
      ...current,
      skills: [
        ...(current.skills || []),
        { id: `skill-${Date.now()}`, label: 'New skill', detail: 'Short capability note', mark: '↗' },
      ],
    }))
  }

  const removeSkill = (index) => {
    setDraft((current) => ({
      ...current,
      skills: current.skills.filter((_, skillIndex) => skillIndex !== index),
    }))
  }

  if (!unlocked) {
    return (
      <div className="admin-shell admin-login-shell">
        <div className="grain" aria-hidden="true" />
        <a className="admin-back-link" href="/"><ArrowLeft size={16} /> Back to portfolio</a>
        <main className="admin-login-card">
          <span className="admin-icon"><LockKeyhole size={22} /></span>
          <p className="admin-kicker">Abrocodes / Content studio</p>
          <h1>Unlock the<br /><em>editor.</em></h1>
          <p className="admin-lede">Edit the copy, contact details, capabilities, and technical toolkit that power the public portfolio.</p>
          <form onSubmit={unlock} className="admin-login-form">
            <label>
              <span>Admin password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </label>
            <button className="button button-light" type="submit">
              Unlock editor <ArrowLeft size={16} className="flip-arrow" />
            </button>
          </form>
          {status && <p className={`admin-status ${statusTone === 'error' ? 'error' : ''}`} role="status">{status}</p>}
        </main>
      </div>
    )
  }

  return (
    <div className="admin-shell">
      <div className="grain" aria-hidden="true" />
      <header className="admin-header">
        <a className="wordmark" href="/"><span className="wordmark-mark">A</span><span>abrocodes</span></a>
        <div className="admin-header-actions">
          <a className="admin-preview-link" href="/" target="_blank" rel="noreferrer">
            View live site <ArrowLeft size={15} className="flip-arrow" />
          </a>
          <button className="button button-light" onClick={save} disabled={saving}>
            {saving ? 'Saving…' : <><Save size={15} /> Save changes</>}
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-title-row">
          <div>
            <p className="admin-kicker">Content studio / 01</p>
            <h1>Edit the <em>signal.</em></h1>
            <p className="admin-lede">Every field below maps to the public portfolio. Existing Press entries are preserved automatically when you save.</p>
          </div>
          <div className={`db-badge ${health.database === 'connected' ? 'is-connected' : ''}`}>
            <Database size={16} />
            <span>
              <strong>{health.database === 'connected' ? 'PostgreSQL connected' : 'Local fallback'}</strong>
              <small>{health.source || 'Checking connection…'}</small>
            </span>
            <button onClick={loadHealth} aria-label="Refresh database status"><RefreshCw size={14} /></button>
          </div>
        </div>

        {status && <div className={`admin-status ${statusTone === 'error' ? 'error' : ''}`} role="status">{status}</div>}

        <section className="admin-section">
          <div className="admin-section-heading">
            <span>01</span>
            <div><h2>Site details</h2><p>Contact, location, and profile links used across the hero, footer, and contact block.</p></div>
          </div>
          <div className="admin-fields admin-fields-3">
            <label><span>Display name</span><input value={draft.settings.displayName || ''} onChange={(event) => update('settings', 'displayName', event.target.value)} /></label>
            <label><span>Location</span><input value={draft.settings.location || ''} onChange={(event) => update('settings', 'location', event.target.value)} /></label>
            <label><span>Hero region tag</span><input value={draft.settings.regionTag || ''} onChange={(event) => update('settings', 'regionTag', event.target.value)} placeholder="LAGOS → OSOGBO" /></label>
            <label><span>Contact email</span><input type="email" value={draft.settings.email || ''} onChange={(event) => update('settings', 'email', event.target.value)} /></label>
            <label><span>GitHub URL</span><input value={draft.settings.githubUrl || ''} onChange={(event) => update('settings', 'githubUrl', event.target.value)} /></label>
            <label><span>LinkedIn URL</span><input value={draft.settings.linkedinUrl || ''} onChange={(event) => update('settings', 'linkedinUrl', event.target.value)} /></label>
            <label><span>Wikidata URL</span><input value={draft.settings.wikidataUrl || ''} onChange={(event) => update('settings', 'wikidataUrl', event.target.value)} /></label>
            <label><span>IMDb URL</span><input value={draft.settings.imdbUrl || ''} onChange={(event) => update('settings', 'imdbUrl', event.target.value)} /></label>
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-heading">
            <span>02</span>
            <div><h2>Hero content</h2><p>Update the first impression without touching the layout.</p></div>
          </div>
          <div className="admin-fields admin-fields-2">
            <label><span>Availability label</span><input value={draft.hero.availability || ''} onChange={(event) => update('hero', 'availability', event.target.value)} /></label>
            <label><span>Availability year</span><input value={draft.hero.year || ''} onChange={(event) => update('hero', 'year', event.target.value)} /></label>
            <label className="field-span-2"><span>Eyebrow</span><input value={draft.hero.eyebrow || ''} onChange={(event) => update('hero', 'eyebrow', event.target.value)} /></label>
            <label><span>Name line</span><input value={draft.hero.name || ''} onChange={(event) => update('hero', 'name', event.target.value)} /></label>
            <label><span>Accent word</span><input value={draft.hero.accent || ''} onChange={(event) => update('hero', 'accent', event.target.value)} /></label>
            <label className="field-span-2"><span>Final headline line</span><input value={draft.hero.titleTail || ''} onChange={(event) => update('hero', 'titleTail', event.target.value)} /></label>
            <label className="field-span-2"><span>Hero description</span><textarea rows={4} value={draft.hero.description || ''} onChange={(event) => update('hero', 'description', event.target.value)} /></label>
            <label className="field-span-2"><span>Micro note</span><input value={draft.hero.microNote || ''} onChange={(event) => update('hero', 'microNote', event.target.value)} /></label>
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-heading">
            <span>03</span>
            <div><h2>About story</h2><p>Shape the positioning and narrative behind your capabilities.</p></div>
          </div>
          <div className="admin-fields admin-fields-2">
            <label><span>Statement line</span><input value={draft.about.heading || ''} onChange={(event) => update('about', 'heading', event.target.value)} /></label>
            <label><span>Statement accent</span><input value={draft.about.headingAccent || ''} onChange={(event) => update('about', 'headingAccent', event.target.value)} /></label>
            <label className="field-span-2"><span>Lede</span><textarea rows={3} value={draft.about.lede || ''} onChange={(event) => update('about', 'lede', event.target.value)} /></label>
            <label className="field-span-2"><span>About paragraph</span><textarea rows={4} value={draft.about.body || ''} onChange={(event) => update('about', 'body', event.target.value)} /></label>
            <label className="field-span-2"><span>Secondary paragraph</span><textarea rows={3} value={draft.about.secondary || ''} onChange={(event) => update('about', 'secondary', event.target.value)} /></label>
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-heading">
            <span>04</span>
            <div><h2>Capabilities</h2><p>Manage the filterable skill cards and detail modal shown in section 02.</p></div>
            <button className="button button-outline" onClick={addCapability}><Plus size={15} /> Add capability</button>
          </div>
          <div className="admin-capabilities">
            {(draft.capabilities || []).map((capability, index) => (
              <article className="admin-capability-card" key={capability.id || index}>
                <div className="admin-capability-top">
                  <span className="admin-capability-number">{String(index + 1).padStart(2, '0')}</span>
                  <button className="icon-button danger" onClick={() => removeCapability(index)} aria-label={`Remove ${capability.title}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="admin-fields admin-fields-2">
                  <label><span>Title</span><input value={capability.title || ''} onChange={(event) => updateCapability(index, 'title', event.target.value)} /></label>
                  <label><span>Category (filter pill)</span><input value={capability.category || ''} onChange={(event) => updateCapability(index, 'category', event.target.value)} /></label>
                  <label><span>Short card description</span><textarea rows={2} value={capability.description || ''} onChange={(event) => updateCapability(index, 'description', event.target.value)} /></label>
                  <label><span>Modal overview</span><textarea rows={2} value={capability.details || ''} onChange={(event) => updateCapability(index, 'details', event.target.value)} /></label>
                  <label className="field-span-2">
                    <span>What this covers (one bullet per line)</span>
                    <textarea
                      rows={4}
                      value={(capability.deliverables || []).join('\n')}
                      onChange={(event) => updateCapability(index, 'deliverables', event.target.value.split('\n'))}
                    />
                  </label>
                  <label>
                    <span>Tags, comma separated</span>
                    <input
                      value={(capability.tags || []).join(', ')}
                      onChange={(event) =>
                        updateCapability(
                          index,
                          'tags',
                          event.target.value.split(',').map((tag) => tag.replace(/^\s+/, '')),
                        )
                      }
                    />
                  </label>
                  <label>
                    <span>Card tone</span>
                    <select value={capability.tone || 'mint'} onChange={(event) => updateCapability(index, 'tone', event.target.value)}>
                      <option value="mint">Mint (window)</option>
                      <option value="blue">Blue (grid &amp; panel)</option>
                      <option value="peach">Peach (search sun)</option>
                      <option value="lilac">Lilac (knowledge graph)</option>
                    </select>
                  </label>
                  <label>
                    <span>Short visual label (used on Peach card)</span>
                    <input
                      value={capability.visualLabel || ''}
                      onChange={(event) => updateCapability(index, 'visualLabel', event.target.value)}
                      placeholder="SEARCH"
                    />
                  </label>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-heading">
            <span>05</span>
            <div><h2>Technical toolkit</h2><p>Manage the compact skill grid displayed in the About section (multiples of 4 stay balanced).</p></div>
            <button className="button button-outline" onClick={addSkill}><Plus size={15} /> Add skill</button>
          </div>
          <div className="admin-skill-list">
            {(draft.skills || []).map((skill, index) => (
              <div className="admin-skill-row" key={skill.id || index}>
                <input className="admin-skill-mark" aria-label="Skill mark" value={skill.mark || ''} onChange={(event) => updateSkill(index, 'mark', event.target.value)} />
                <input aria-label="Skill name" value={skill.label || ''} onChange={(event) => updateSkill(index, 'label', event.target.value)} />
                <input aria-label="Skill detail" value={skill.detail || ''} onChange={(event) => updateSkill(index, 'detail', event.target.value)} />
                <button className="icon-button danger" onClick={() => removeSkill(index)} aria-label={`Remove ${skill.label}`}><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-section admin-final-section">
          <div className="admin-section-heading">
            <span>06</span>
            <div><h2>Contact block</h2><p>Control the closing invitation on the public page.</p></div>
          </div>
          <div className="admin-fields admin-fields-2">
            <label><span>Heading line</span><input value={draft.contact.heading || ''} onChange={(event) => update('contact', 'heading', event.target.value)} /></label>
            <label><span>Heading accent</span><input value={draft.contact.headingAccent || ''} onChange={(event) => update('contact', 'headingAccent', event.target.value)} /></label>
            <label className="field-span-2"><span>Contact description</span><textarea rows={3} value={draft.contact.description || ''} onChange={(event) => update('contact', 'description', event.target.value)} /></label>
          </div>
        </section>

        <button className="button button-light admin-save-bottom" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : <><Check size={15} /> Save all changes</>}
        </button>
      </main>
    </div>
  )
}

export default AdminPage
