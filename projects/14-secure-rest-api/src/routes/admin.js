import { Router } from 'express'
import { asc } from 'drizzle-orm'
import { db } from '../db/index.js'
import { users } from '../db/schema.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

export const adminRouter = Router()
adminRouter.use(requireAuth, requireRole('admin'))

adminRouter.get('/users', async (req, res) => {
  const rows = await db.select({ id: users.id, email: users.email, name: users.name, role: users.role }).from(users).orderBy(asc(users.id))
  res.json(rows)
})
