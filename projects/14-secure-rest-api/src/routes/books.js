import { Router } from 'express'
import { z } from 'zod'
import { and, eq, ilike, or, desc, count } from 'drizzle-orm'
import { db } from '../db/index.js'
import { books } from '../db/schema.js'
import { HttpError } from '../errors.js'
import { requireAuth } from '../middleware/auth.js'

export const booksRouter = Router()
booksRouter.use(requireAuth) // every book route needs a logged-in user

const bookSchema = z.object({
  title: z.string({ error: 'Title is required' }).trim().min(1, 'Title is required').max(200),
  author: z.string({ error: 'Author is required' }).trim().min(1, 'Author is required').max(200),
  year: z.coerce.number({ error: 'Year must be a number' }).int().min(0).max(new Date().getFullYear(), 'Year can\'t be in the future').optional(),
  notes: z.string().max(2000).optional(),
})
const listSchema = z.object({
  search: z.string().trim().max(100).default(''),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
})
const idSchema = z.coerce.number().int().positive()

// Users see their own books. Admins see everyone's.
function visibleTo(user) {
  return user.role === 'admin' ? undefined : eq(books.ownerId, user.id)
}

async function findBookFor(user, rawId) {
  const id = idSchema.parse(rawId)
  const book = await db.query.books.findFirst({ where: and(eq(books.id, id), visibleTo(user)) })
  if (!book) throw new HttpError(404, 'Book not found') // 404, not 403: don't reveal other people's ids
  return book
}

// GET /api/books?search=dune&page=2&limit=5
booksRouter.get('/', async (req, res) => {
  const { search, page, limit } = listSchema.parse(req.query)
  // Drizzle sends `search` as a parameter ($1), never glued into the SQL text.
  const matches = search ? or(ilike(books.title, `%${search}%`), ilike(books.author, `%${search}%`)) : undefined
  const where = and(visibleTo(req.user), matches)
  const [{ total }] = await db.select({ total: count() }).from(books).where(where)
  const data = await db.select().from(books).where(where).orderBy(desc(books.createdAt), desc(books.id)).limit(limit).offset((page - 1) * limit)
  res.json({ data, page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) })
})

booksRouter.get('/:id', async (req, res) => {
  res.json(await findBookFor(req.user, req.params.id))
})

booksRouter.post('/', async (req, res) => {
  const input = bookSchema.parse(req.body)
  const [book] = await db.insert(books).values({ ...input, ownerId: req.user.id }).returning()
  res.status(201).location(`/api/books/${book.id}`).json(book)
})

booksRouter.patch('/:id', async (req, res) => {
  const book = await findBookFor(req.user, req.params.id)
  const changes = bookSchema.partial().parse(req.body)
  if (Object.keys(changes).length === 0) throw new HttpError(400, 'Send at least one field to change')
  const [updated] = await db.update(books).set(changes).where(eq(books.id, book.id)).returning()
  res.json(updated)
})

booksRouter.delete('/:id', async (req, res) => {
  const book = await findBookFor(req.user, req.params.id)
  await db.delete(books).where(eq(books.id, book.id))
  res.status(204).end()
})
