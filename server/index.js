import express from 'express'
import { createServer as createViteServer } from 'vite'
import pg from 'pg'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULT_CONTENT } from '../src/content.js'

const { Pool } = pg
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const port = Number(process.env.PORT || 3000)
const isProduction = process.env.NODE_ENV === 'production'
const configuredDatabaseUrl = process.env.DATABASE_URL
const adminPassword = process.env.ADMIN_PASSWORD

const clone = (value) => JSON.parse(JSON.stringify(value))
let memoryContent = clone(DEFAULT_CONTENT)
let pool = null
let databaseState = configuredDatabaseUrl ? 'connecting' : 'not-configured'

function externalSslConfig(connectionString) {
  try {
    const parsed = new URL(connectionString)
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1' || parsed.searchParams.get('sslmode') === 'disable') return false
  } catch {
    return { rejectUnauthorized: false }
  }
  return { rejectUnauthorized: false }
}

function safeDatabaseError(error) {
  const message = String(error?.message || '').replace(configuredDatabaseUrl || '', '[redacted]')
  return message.replace(/password=[^&\s]+/gi, 'password=[redacted]').slice(0, 240)
}

async function connectDatabase() {
  if (!configuredDatabaseUrl) return
  pool = new Pool({
    connectionString: configuredDatabaseUrl,
    ssl: externalSslConfig(configuredDatabaseUrl),
    connectionTimeoutMillis: 5000,
    max: 5,
  })

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS abrocodes_content (
        id INTEGER PRIMARY KEY,
        payload JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `)
    const result = await pool.query('SELECT payload FROM abrocodes_content WHERE id = 1')
    if (result.rows[0]?.payload) {
      memoryContent = result.rows[0].payload
    } else {
      await pool.query(
        'INSERT INTO abrocodes_content (id, payload) VALUES (1, $1::jsonb)',
        [JSON.stringify(memoryContent)],
      )
    }
    databaseState = 'connected'
    console.log('Content store: PostgreSQL connected')
  } catch (error) {
    databaseState = 'unavailable'
    console.warn(`Content store: PostgreSQL unavailable (${error.code || error.name || 'connection error'}: ${safeDatabaseError(error)}); using local fallback`)
    await pool.end().catch(() => {})
    pool = null
  }
}

function isAdmin(req) {
  return Boolean(adminPassword && req.get('x-admin-password') && req.get('x-admin-password') === adminPassword)
}

function mergeContent(nextContent) {
  const incoming = nextContent && typeof nextContent === 'object' ? nextContent : {}
  return {
    settings: { ...DEFAULT_CONTENT.settings, ...(incoming.settings || {}) },
    hero: { ...DEFAULT_CONTENT.hero, ...(incoming.hero || {}) },
    about: { ...DEFAULT_CONTENT.about, ...(incoming.about || {}) },
    contact: { ...DEFAULT_CONTENT.contact, ...(incoming.contact || {}) },
    skills: Array.isArray(incoming.skills) ? incoming.skills.slice(0, 20) : DEFAULT_CONTENT.skills,
    projects: Array.isArray(incoming.projects)
      ? incoming.projects.slice(0, 40).map((project, index) => ({
        ...DEFAULT_CONTENT.projects[index % DEFAULT_CONTENT.projects.length],
        ...project,
        id: project.id || `project-${index + 1}`,
        number: project.number || String(index + 1).padStart(2, '0'),
        tags: Array.isArray(project.tags) ? project.tags.filter(Boolean).slice(0, 12) : [],
      }))
      : DEFAULT_CONTENT.projects,
  }
}

async function readContent() {
  if (!pool || databaseState !== 'connected') return { content: memoryContent, source: 'fallback' }
  try {
    const result = await pool.query('SELECT payload FROM abrocodes_content WHERE id = 1')
    if (result.rows[0]?.payload) memoryContent = result.rows[0].payload
    return { content: memoryContent, source: 'postgres' }
  } catch {
    databaseState = 'unavailable'
    return { content: memoryContent, source: 'fallback' }
  }
}

async function writeContent(nextContent) {
  const content = mergeContent(nextContent)
  memoryContent = content
  if (!pool || databaseState !== 'connected') return { content, source: 'fallback' }
  try {
    await pool.query(
      `INSERT INTO abrocodes_content (id, payload, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()`,
      [JSON.stringify(content)],
    )
    return { content, source: 'postgres' }
  } catch {
    databaseState = 'unavailable'
    return { content, source: 'fallback' }
  }
}

const app = express()
app.use(express.json({ limit: '300kb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: databaseState === 'connected' ? 'connected' : 'fallback',
    source: databaseState === 'connected' ? 'PostgreSQL' : configuredDatabaseUrl ? 'Local fallback (database unavailable)' : 'Local fallback (DATABASE_URL not configured)',
  })
})

app.get('/api/content', async (_req, res) => {
  const result = await readContent()
  res.json(result)
})

app.get('/api/admin/verify', (req, res) => {
  if (!adminPassword) return res.status(503).json({ error: 'ADMIN_PASSWORD is not configured on the server.' })
  if (!isAdmin(req)) return res.status(401).json({ error: 'Invalid admin password.' })
  res.json({ ok: true })
})

app.put('/api/content', async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Admin password required.' })
  const result = await writeContent(req.body)
  res.json(result)
})

await connectDatabase()

if (isProduction) {
  app.use(express.static(path.join(root, 'dist')))
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(root, 'dist', 'index.html'))
  })
} else {
  const vite = await createViteServer({
    root,
    server: { middlewareMode: true, host: '0.0.0.0' },
    appType: 'spa',
  })
  app.use(vite.middlewares)
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Abrocodes server listening on ${port}`)
})
