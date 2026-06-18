// Cliente da API da Claude. Chama o proxy local /api/claude (definido em vite.config.js).
// A chave nunca passa pelo browser.

export async function callClaude({ system, user, max_tokens = 2000 }) {
  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system,
      max_tokens,
      messages: [{ role: 'user', content: user }],
    }),
  })
  const data = await res.json()
  if (data.error) {
    throw new Error(typeof data.error === 'string' ? data.error : data.error.message)
  }
  return (data.content || [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim()
}

// Extrai um bloco JSON de uma resposta (tolera ```json e texto ao redor).
export function parseJson(text) {
  const cleaned = text.replace(/```json|```/g, '').trim()
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  return JSON.parse(cleaned.slice(start, end + 1))
}
