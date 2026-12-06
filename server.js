import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'

const app = new Hono()

let userMemory = { name: null }

// INI YANG PALING PENTING: Untuk membaca folder 'publik'
app.use('/*', serveStatic({ root: './publik' }))

app.post('/api/chat', async (c) => {
  const body = await c.req.json()
  const message = body.message ? body.message.toLowerCase().trim() : ""
  let reply = "Namaku MINDORA, asisten virtual yang siap membantu kamu!"

  if (message.startsWith('namaku ')) {
    userMemory.name = message.replace('namaku ', '').trim()
    userMemory.name = userMemory.name.charAt(0).toUpperCase() + userMemory.name.slice(1);
    reply = `Salam kenal, ${userMemory.name}! Ada yang bisa aku bantu?`;
  } else if (message.includes('siapa namaku')) {
    reply = userMemory.name ? `Namamu adalah ${userMemory.name}!` : 'Aku belum tahu namamu.'
  }

  return c.json({ reply: reply })
})

const port = 3000
console.log(`MINDORA berjalan di http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})