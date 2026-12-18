import express from 'express'
import { authRouter } from './routes/auth.js'
import { booksRouter } from './routes/books.js'
import { adminRouter } from './routes/admin.js'
import { notFound, errorHandler } from './middleware/errors.js'

// Build the app in its own file (no listen) so tests can use it without opening a port.
export function createApp() {
  const app = express()
  app.use(express.json({ limit: '100kb' }))
  app.get('/api/health', (req, res) => res.json({ ok: true }))
  app.use('/api/auth', authRouter)
  app.use('/api/books', booksRouter)
  app.use('/api/admin', adminRouter)
  app.use(notFound)
  app.use(errorHandler)
  return app
}
