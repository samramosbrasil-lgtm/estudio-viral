// Função serverless da Vercel — proxy para a API da Claude EM PRODUÇÃO.
// A chave (ANTHROPIC_API_KEY) fica SÓ no servidor, em variável de ambiente da Vercel —
// nunca é exposta no browser.
//
// Em DEV local (npm run dev), quem responde /api/claude é o proxy do Vite
// (vite.config.js). Em produção (Vercel), é esta função.

import { callAnthropic } from './_anthropic.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    res.status(500).json({
      error:
        'ANTHROPIC_API_KEY não configurada. Adicione a chave em Settings → Environment Variables no painel da Vercel.',
    })
    return
  }

  try {
    // Na runtime Node da Vercel o body já vem parseado; toleramos string por garantia.
    const payload =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

    const { status, data } = await callAnthropic({
      apiKey,
      payload,
      defaultModel: process.env.CLAUDE_MODEL || 'claude-sonnet-4-6',
    })

    res.status(status).json(data)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
}
