import { useState } from 'react'
import { referencias, roteiros } from '../lib/store.js'
import { callClaude, parseJson } from '../lib/claude.js'
import { SYS_ADAPTACAO } from '../prompts.js'

export default function Adaptacao({ refId, setRoteiroId, go }) {
  const ref = refId ? referencias.get(refId) : null
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [roteiro, setRoteiro] = useState(null)

  if (!ref) {
    return (
      <section className="view">
        <div className="empty">
          <div className="empty-mark">Selecione uma referência primeiro.</div>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={() => go('inbox')}>Ir para Referências</button>
          </div>
        </div>
      </section>
    )
  }

  const gerar = async () => {
    setErr(''); setLoading(true)
    try {
      const user = `Transcript original (${ref.tema || 'nicho diverso'}):\n\n${ref.transcript}`
      const out = await callClaude({ system: SYS_ADAPTACAO, user, max_tokens: 2500 })
      const data = parseJson(out)
      const rec = roteiros.add({
        referencia_id: ref.id,
        titulo: data.titulo,
        gancho: data.gancho,
        corpo: data.corpo,
        cta: data.cta || '',
        fact_check: data.fact_check || [],
        versao: 1,
      })
      referencias.update(ref.id, { status: 'adaptada' })
      setRoteiro(rec)
      setRoteiroId(rec.id)
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Etapa 3</div>
        <h2 className="view-title">Adaptação para rinoplastia</h2>
        <p className="view-sub">
          Mesma estrutura de retenção do original, tom cirúrgico AAA aplicado em cada frase.
        </p>
      </div>

      <div className="card">
        <p className="muted" style={{ marginTop: 0 }}>Referência: {ref.tema || ref.transcript.slice(0, 80) + '…'}</p>
        <div className="btn-row">
          <button className="btn" onClick={gerar} disabled={loading}>
            {loading ? 'Gerando…' : 'Gerar roteiro adaptado'}
          </button>
          {roteiro && <button className="btn-ghost btn" onClick={() => go('storyboard')}>Montar storyboard →</button>}
        </div>
        {loading && <p className="loading">Conduzindo o tom cirúrgico…</p>}
        {err && <div className="flag">Erro: {err}</div>}
      </div>

      {roteiro && (
        <div className="card">
          <div className="eyebrow">{roteiro.titulo}</div>
          <hr className="divider" />
          <label>Hook</label>
          <p className="script" style={{ marginTop: 0 }}>{roteiro.gancho}</p>
          <label>Body</label>
          <p className="script" style={{ marginTop: 0 }}>{roteiro.corpo}</p>
          {roteiro.cta && (<><label>CTA</label><p className="script" style={{ marginTop: 0 }}>{roteiro.cta}</p></>)}
          {roteiro.fact_check?.length > 0 && (
            <>
              <hr className="divider" />
              <label>Pendente de fact-check (Dr. Edson)</label>
              {roteiro.fact_check.map((f, i) => <div className="flag" key={i}>{f}</div>)}
            </>
          )}
        </div>
      )}
    </section>
  )
}
