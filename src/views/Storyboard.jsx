import { useState } from 'react'
import { roteiros, midia } from '../lib/store.js'
import { callClaude, parseJson } from '../lib/claude.js'
import { SYS_BROLL } from '../prompts.js'

export default function Storyboard({ roteiroId, go }) {
  const roteiro = roteiroId ? roteiros.get(roteiroId) : null
  const [cenas, setCenas] = useState([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  if (!roteiro) {
    return (
      <section className="view">
        <div className="empty">
          <div className="empty-mark">Nenhum roteiro gerado ainda.</div>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={() => go('adaptacao')}>Ir para Adaptação</button>
          </div>
        </div>
      </section>
    )
  }

  const linhas = [roteiro.gancho, ...roteiro.corpo.split('\n').filter((l) => l.trim()), roteiro.cta]
    .filter(Boolean)

  const sugerir = async () => {
    setErr(''); setLoading(true)
    const biblioteca = midia.all().map((m) => `${m.nome} [${m.tags}]`).join('; ') || '(biblioteca vazia)'
    try {
      const resultado = []
      for (const linha of linhas) {
        const out = await callClaude({
          system: SYS_BROLL,
          user: `Linha do roteiro: "${linha}"\n\nMídias disponíveis: ${biblioteca}`,
          max_tokens: 400,
        })
        resultado.push({ linha, ...parseJson(out) })
      }
      setCenas(resultado)
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Etapa 4</div>
        <h2 className="view-title">Storyboard &amp; B-roll</h2>
        <p className="view-sub">
          Cada linha do roteiro vira uma cena com sugestão visual. A IA prioriza a sua biblioteca —
          popule a aba Biblioteca pra sair com a sua cara, não com banco genérico.
        </p>
      </div>

      <div className="card">
        <div className="eyebrow">{roteiro.titulo}</div>
        <div className="btn-row">
          <button className="btn" onClick={sugerir} disabled={loading}>
            {loading ? 'Dirigindo…' : 'Sugerir B-roll por cena'}
          </button>
          {cenas.length > 0 && <button className="btn-ghost btn" onClick={() => go('export')}>Exportar roteiro →</button>}
        </div>
        {loading && <p className="loading">Casando imagem com texto, cena a cena…</p>}
        {err && <div className="flag">Erro: {err}</div>}
      </div>

      {cenas.map((c, i) => (
        <div className="card" key={i}>
          <div className="score-label">Cena {i + 1}</div>
          <p className="script" style={{ margin: '6px 0 12px' }}>{c.linha}</p>
          <hr className="divider" />
          <label>Palavras-chave visuais</label>
          <div>{(c.palavras_chave_visuais || []).map((k, j) => <span className="tag" key={j}>{k}</span>)}</div>
          <label>Sugestão de B-roll</label>
          <p style={{ marginTop: 0 }}>{c.sugestao_broll}</p>
          {c.midia_sugerida ? (
            <p className="muted">Da biblioteca: <strong style={{ color: 'var(--gold-soft)' }}>{c.midia_sugerida}</strong></p>
          ) : (
            <p className="muted">Sem match na biblioteca — gravar/captar novo.</p>
          )}
        </div>
      ))}
    </section>
  )
}
