import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { users } from '../db/schema.js'
import { HttpError } from '../errors.js'
import { signToken } from '../middleware/auth.js'

export const authRouter = Router()

const registerSchema = z.object({
  email: z.email('Enter a valid email').transform((e) => e.toLowerCase()),
  name: z.string().trim().min(2, 'Name needs at least 2 letters'),
  password: z.string().min(8, 'Password needs at least 8 characters'),
})
const loginSchema = z.object({ email: z.email().transform((e) => e.toLowerCase()), password: z.string().min(1) })

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role })

authRouter.post('/register', async (req, res) => {
  const { email, name, password } = registerSchema.parse(req.body)
  const passwordHash = await bcrypt.hash(password, 10)
  const [user] = await db.insert(users).values({ email, name, passwordHash }).returning()
  res.status(201).json({ user: publicUser(user), token: signToken(user) })
})

authRouter.post('/login', async (req, res) => {
  const { email, password } = loginSchema.parse(req.body)
  const user = await db.query.users.findFirst({ where: eq(users.email, email) })
  // Same message for "no such user" and "wrong password", so attackers can't fish for emails.
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(401, 'Wrong email or password')
  res.json({ user: publicUser(user), token: signToken(user) })
})
