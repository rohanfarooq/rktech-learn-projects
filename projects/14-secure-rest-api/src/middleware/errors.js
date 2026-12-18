import { ZodError } from 'zod'
import { HttpError } from '../errors.js'

export function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.path}` })
}

// Express 5 sends errors from async routes here automatically. Four arguments = error handler.
export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      issues: err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    })
  }
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message })
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Body is not valid JSON' })
  // Drizzle wraps the Postgres error, so the code lives on err.cause. 23505 = unique violation.
  if ((err.cause?.code ?? err.code) === '23505') return res.status(409).json({ error: 'That already exists' })
  console.error(err)
  res.status(500).json({ error: 'Something went wrong on our side' }) // never leak the stack to the client
}
