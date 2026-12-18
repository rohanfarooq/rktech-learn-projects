import { createApp } from './app.js'

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing. Copy .env.example to .env')
const port = Number(process.env.PORT ?? 4000)
createApp().listen(port, () => console.log(`Books API on http://localhost:${port}`))
