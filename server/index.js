import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'your-bot-token'

app.use(cors())
app.use(express.json())

// Verify Telegram auth data
function verifyTelegramAuth(data: Record<string, string>): boolean {
  const { hash, ...params } = data

  // Sort keys alphabetically
  const secretKey = crypto
    .createHash('sha256')
    .update(TELEGRAM_BOT_TOKEN)
    .digest()
  const dataCheckString = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('\n')

  const hmac = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex')

  return hmac === hash
}

// Login endpoint
app.post('/api/auth/telegram', (req, res) => {
  const { id, first_name, last_name, username, photo_url, auth_date, hash } = req.body

  // Verify auth data
  const authData = { id, first_name, last_name, username, photo_url, auth_date, hash }
  if (!verifyTelegramAuth(authData)) {
    return res.status(401).json({ error: 'Invalid authentication data' })
  }

  // Check auth_date is not too old (max 24 hours)
  const maxAge = 86400 // 24 hours in seconds
  if (Date.now() / 1000 - auth_date > maxAge) {
    return res.status(401).json({ error: 'Authentication data expired' })
  }

  // Generate JWT
  const token = jwt.sign(
    { telegramId: id, username, firstName: first_name },
    JWT_SECRET,
    { expiresIn: '7d' }
  )

  res.json({
    success: true,
    token,
    user: { id, first_name, last_name, username, photo_url }
  })
})

// Email login endpoint (example)
app.post('/api/auth/email', (req, res) => {
  const { email, password } = req.body

  // In production: validate against database
  // This is just an example
  if (email && password) {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '7d' })
    return res.json({ success: true, token })
  }

  res.status(400).json({ error: 'Invalid credentials' })
})

// Protected route example
app.get('/api/user', (req, res) => {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    res.json({ user: decoded })
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
})

// Serve static files in production
app.use(express.static('dist'))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
