import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    env: {
      DATABASE_URL: 'postgres://booksapi:booksapi_local@localhost:5432/books_api_test',
      JWT_SECRET: 'test-secret-not-for-production',
    },
    fileParallelism: false, // one shared test database
  },
})
