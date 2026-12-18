// npm run db:seed  -> two demo users with a few books each (wipes the dev tables first)
import bcrypt from 'bcryptjs'
import { sql } from 'drizzle-orm'
import { db, pool } from './index.js'
import { users, books } from './schema.js'

await db.execute(sql`TRUNCATE books, users RESTART IDENTITY CASCADE`)
const passwordHash = await bcrypt.hash('correct-horse-1', 10)
const [ali, sara] = await db.insert(users).values([
  { email: 'ali@example.com', name: 'Ali Khan', passwordHash },
  { email: 'sara@example.com', name: 'Sara Malik', passwordHash },
  { email: 'admin@example.com', name: 'Admin', passwordHash, role: 'admin' },
]).returning()
await db.insert(books).values([
  { title: 'Dune', author: 'Frank Herbert', year: 1965, ownerId: ali.id },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, ownerId: ali.id },
  { title: 'Clean Code', author: 'Robert C. Martin', year: 2008, ownerId: ali.id },
  { title: 'Sara Private Diary', author: 'Sara Malik', notes: 'Do not share', ownerId: sara.id },
  { title: 'Atomic Habits', author: 'James Clear', year: 2018, ownerId: sara.id },
])
console.log('Seeded 3 users and 5 books. Password for everyone: correct-horse-1')
await pool.end()
