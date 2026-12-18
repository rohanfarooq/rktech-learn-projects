import jwt from 'jsonwebtoken'
import { HttpError } from '../errors.js'

export function signToken(user) {
  return jwt.sign({ sub: String(user.id), role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' })
}

// Reads "Authorization: Bearer <token>", checks the signature, and puts the user on req.user.
export function requireAuth(req, res, next) {
  const header = req.get('authorization') ?? ''
  const [type, token] = header.split(' ')
  if (type !== 'Bearer' || !token) throw new HttpError(401, 'Log in first: missing Bearer token')
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: Number(payload.sub), role: payload.role }
    next()
  } catch {
    throw new HttpError(401, 'Invalid or expired token')
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) throw new HttpError(403, `Only ${role}s can do that`)
    next()
  }
}
