import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import jwt from 'jsonwebtoken'
import { sql, eq } from 'drizzle-orm'
import { createApp } from '../src/app.js'
import { db, pool } from '../src/db/index.js'
import { users } from '../src/db/schema.js'

const app = createApp()
let ali, sara, admin

async function register(email, name) {
  const res = await request(app).post('/api/auth/register').send({ email, name, password: 'correct-horse-1' })
  expect(res.status).toBe(201)
  return res.body
}
const auth = (u) => ({ Authorization: `Bearer ${u.token}` })

beforeAll(async () => {
  await db.execute(sql`TRUNCATE books, users RESTART IDENTITY CASCADE`)
  ali = await register('ali@example.com', 'Ali Khan')
  sara = await register('sara@example.com', 'Sara Malik')
  admin = await register('admin@example.com', 'Admin')
  await db.update(users).set({ role: 'admin' }).where(eq(users.email, 'admin@example.com'))
  admin = (await request(app).post('/api/auth/login').send({ email: 'admin@example.com', password: 'correct-horse-1' })).body
})
afterAll(() => pool.end())

describe('auth', () => {
  it('never returns the password hash', () => {
    expect(ali.user).toEqual({ id: 1, email: 'ali@example.com', name: 'Ali Khan', role: 'user' })
    expect(JSON.stringify(ali)).not.toContain('password')
  })
  it('rejects a duplicate email with 409', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'ALI@example.com', name: 'Ali 2', password: 'correct-horse-1' })
    expect(res.status).toBe(409)
  })
  it('validates the body with Zod and names each bad field', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'nope', name: 'A', password: '123' })
    expect(res.status).toBe(400)
    expect(res.body.issues.map((i) => i.field).sort()).toEqual(['email', 'name', 'password'])
  })
  it('gives the same 401 for a wrong password and an unknown email', async () => {
    const a = await request(app).post('/api/auth/login').send({ email: 'ali@example.com', password: 'wrong-password' })
    const b = await request(app).post('/api/auth/login').send({ email: 'ghost@example.com', password: 'wrong-password' })
    expect([a.status, b.status]).toEqual([401, 401])
    expect(a.body).toEqual(b.body)
  })
  it('logs in and returns a token that works', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'ali@example.com', password: 'correct-horse-1' })
    expect(res.status).toBe(200)
    expect((await request(app).get('/api/books').set({ Authorization: `Bearer ${res.body.token}` })).status).toBe(200)
  })
})

describe('protected routes', () => {
  it('401 without a token', async () => {
    const res = await request(app).get('/api/books')
    expect(res.status).toBe(401)
    expect(res.body.error).toMatch(/Bearer token/)
  })
  it('401 with a token signed by someone else', async () => {
    const fake = jwt.sign({ sub: '1', role: 'admin' }, 'not-our-secret')
    expect((await request(app).get('/api/books').set({ Authorization: `Bearer ${fake}` })).status).toBe(401)
  })
  it('401 with an expired token', async () => {
    const old = jwt.sign({ sub: '1', role: 'user', exp: Math.floor(Date.now() / 1000) - 60 }, process.env.JWT_SECRET)
    expect((await request(app).get('/api/books').set({ Authorization: `Bearer ${old}` })).body.error).toBe('Invalid or expired token')
  })
  it('403 for a normal user on an admin route, 200 for the admin', async () => {
    expect((await request(app).get('/api/admin/users').set(auth(ali))).status).toBe(403)
    const res = await request(app).get('/api/admin/users').set(auth(admin))
    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(3)
  })
})

describe('books CRUD', () => {
  let bookId
  it('creates a book (201 + Location) owned by the caller', async () => {
    const res = await request(app).post('/api/books').set(auth(ali)).send({ title: 'Dune', author: 'Frank Herbert', year: '1965' })
    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ title: 'Dune', year: 1965, ownerId: ali.user.id })
    expect(res.headers.location).toBe(`/api/books/${res.body.id}`)
    bookId = res.body.id
  })
  it('400 with field messages for a bad book', async () => {
    const res = await request(app).post('/api/books').set(auth(ali)).send({ title: '', year: 3000 })
    expect(res.status).toBe(400)
    expect(res.body.issues.map((i) => i.field).sort()).toEqual(['author', 'title', 'year'])
  })
  it('400 for broken JSON', async () => {
    const res = await request(app).post('/api/books').set(auth(ali)).set('Content-Type', 'application/json').send('{"title": "Dune",')
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Body is not valid JSON')
  })
  it('reads, updates and deletes it', async () => {
    expect((await request(app).get(`/api/books/${bookId}`).set(auth(ali))).body.title).toBe('Dune')
    const up = await request(app).patch(`/api/books/${bookId}`).set(auth(ali)).send({ notes: 'Re-read in 2026' })
    expect(up.body.notes).toBe('Re-read in 2026')
    expect((await request(app).patch(`/api/books/${bookId}`).set(auth(ali)).send({})).status).toBe(400)
    expect((await request(app).delete(`/api/books/${bookId}`).set(auth(ali))).status).toBe(204)
    expect((await request(app).get(`/api/books/${bookId}`).set(auth(ali))).status).toBe(404)
  })
  it("someone else's book is a 404 for a user, visible to an admin", async () => {
    const res = await request(app).post('/api/books').set(auth(sara)).send({ title: 'Sara Private Diary', author: 'Sara Malik' })
    expect((await request(app).get(`/api/books/${res.body.id}`).set(auth(ali))).status).toBe(404)
    expect((await request(app).delete(`/api/books/${res.body.id}`).set(auth(ali))).status).toBe(404)
    expect((await request(app).get(`/api/books/${res.body.id}`).set(auth(admin))).status).toBe(200)
  })
  it('400 for a non-numeric id, 404 for an unknown route', async () => {
    expect((await request(app).get('/api/books/abc').set(auth(ali))).status).toBe(400)
    expect((await request(app).get('/api/nope')).status).toBe(404)
  })
})

describe('search + pagination', () => {
  beforeAll(async () => {
    for (let i = 1; i <= 23; i++) await request(app).post('/api/books').set(auth(ali)).send({ title: `Book ${i}`, author: i % 2 ? 'Odd Author' : 'Even Author' })
    await request(app).post('/api/books').set(auth(ali)).send({ title: 'The Hobbit', author: 'J.R.R. Tolkien' })
  })
  it('pages through results', async () => {
    const p1 = await request(app).get('/api/books?limit=10').set(auth(ali))
    expect(p1.body).toMatchObject({ page: 1, limit: 10, total: 24, pages: 3 })
    expect(p1.body.data).toHaveLength(10)
    const p3 = await request(app).get('/api/books?limit=10&page=3').set(auth(ali))
    expect(p3.body.data).toHaveLength(4)
  })
  it('searches title and author, case-insensitive', async () => {
    expect((await request(app).get('/api/books?search=hobbit').set(auth(ali))).body.total).toBe(1)
    expect((await request(app).get('/api/books?search=tolkien').set(auth(ali))).body.total).toBe(1)
    expect((await request(app).get('/api/books?search=odd').set(auth(ali))).body.total).toBe(12)
  })
  it("SQL injection in search is just text: no one else's books", async () => {
    const res = await request(app).get('/api/books').query({ search: "' OR 1=1 --" }).set(auth(ali))
    expect(res.status).toBe(200)
    expect(res.body.total).toBe(0)
    const all = await request(app).get('/api/books?limit=50').set(auth(ali))
    expect(all.body.data.some((b) => b.title === 'Sara Private Diary')).toBe(false)
  })
  it('rejects limit above 50', async () => {
    expect((await request(app).get('/api/books?limit=500').set(auth(ali))).status).toBe(400)
  })
})
