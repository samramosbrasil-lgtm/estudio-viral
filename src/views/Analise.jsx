import { useState } from 'react'
import { referencias } from '../lib/store.js'
import { callClaude, parseJson } from '../lib/claude.js'
import { SYS_ANALISE } from '../prompts.js'

export default function Analise({ refId, go }) {
  const ref = refId ? referencias.get(refId) : null
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [, force] = useState(0)

  if (!ref) {
    return (
      <section className="view">
        <div className="empty">
          <div className="empty-mark">Nenhuma referência selecionada.</div>
          <p className="muted">Volte às Referências e clique em “Analisar”.</p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={() => go('inbox')}>Ir para Referências</button>
          </div>
        </div>
      </section>
    )
  }

  const analisar = async () => {
    setErr(''); setLoading(true)
    try {
      const out = await callClaude({ system: SYS_ANALISE, user: ref.transcript })
      const data = parseJson(out)
      referencias.update(ref.id, { ...data, status: 'aprovada' })
      force((n) => n + 1)
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  const atual = referencias.get(refId)

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Etapa 2</div>
        <h2 className="view-title">Análise de retenção</h2>
        <p className="view-sub">A IA faz engenharia reversa do que segurou o espectador no original.</p>
      </div>

      <div className="card">
        <label>Transcript</label>
        <p className="script">{atual.transcript}</p>
        <div className="btn-row">
          <button className="btn" onClick={analisar} disabled={loading}>
            {loading ? 'Analisando…' : 'Analisar com IA'}
          </button>
          {atual.tema && <button className="btn-ghost btn" onClick={() => go('adaptacao')}>Ir para Adaptação →</button>}
        </div>
        {loading && <p className="loading">Lendo mecanismos de retenção…</p>}
        {err && <div className="flag">Erro: {err}</div>}
      </div>

      {atual.tema && (
        <div className="card">
          <label>Tema</label>
          <p style={{ marginTop: 0 }}>{atual.tema}</p>
          <hr className="divider" />
          <label>Gancho</label>
          <p style={{ marginTop: 0 }}>{atual.gancho}</p>
          <hr className="divider" />
          <label>Por que funcionou</label>
          <p style={{ marginTop: 0 }}>{atual.por_que_funcionou}</p>
        </div>
      )}
    </section>
  )
}
