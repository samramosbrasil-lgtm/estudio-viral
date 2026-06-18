// Lógica compartilhada da chamada à API da Claude.
// Usada pelo proxy de DEV (vite.config.js) e pela função SERVERLESS (api/claude.js).
// O prefixo "_" no nome faz a Vercel ignorar este arquivo como rota — é só um módulo.

export async function callAnthropic({ apiKey, payload, defaultModel = 'claude-sonnet-4-6' }) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: payload.model || defaultModel,
      max_tokens: payload.max_tokens || 2000,
      system: payload.system,
      messages: payload.messages,
    }),
  })
  const data = await r.json()
  return { status: r.status, data }
}
