import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { callAnthropic } from './api/_anthropic.js'

// Proxy server-side para a API da Claude EM DEV (npm run dev).
// A chave (ANTHROPIC_API_KEY) fica SÓ no servidor de dev — nunca vai pro browser.
// Em produção, quem responde /api/claude é a função serverless em api/claude.js.
// Os dois caminhos chamam a MESMA lógica (callAnthropic), então o comportamento é idêntico.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.ANTHROPIC_API_KEY
  const defaultModel = env.CLAUDE_MODEL || 'claude-sonnet-4-6'

  return {
    plugins: [
      react(),
      {
        name: 'claude-proxy',
        configureServer(server) {
          server.middlewares.use('/api/claude', (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405
              return res.end('Method Not Allowed')
            }
            if (!apiKey) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              return res.end(
                JSON.stringify({
                  error: 'ANTHROPIC_API_KEY não configurada. Crie um arquivo .env com a sua chave.',
                })
              )
            }
            let body = ''
            req.on('data', (chunk) => (body += chunk))
            req.on('end', async () => {
              try {
                const payload = JSON.parse(body || '{}')
                const { status, data } = await callAnthropic({ apiKey, payload, defaultModel })
                res.statusCode = status
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify(data))
              } catch (err) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: String(err) }))
              }
            })
          })
        },
      },
    ],
  }
})
