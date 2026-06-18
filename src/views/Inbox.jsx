import { useState } from 'react'
import { referencias } from '../lib/store.js'

const empty = { url: '', plataforma: 'Instagram', transcript: '', views: '', seguidores_conta: '' }

export default function Inbox({ setRefId, go }) {
  const [form, setForm] = useState(empty)
  const [tick, setTick] = useState(0)
  const refresh = () => setTick((t) => t + 1)

  const lista = referencias
    .all()
    .map((r) => ({ ...r, score: score(r) }))
    .sort((a, b) => b.score - a.score)

  const salvar = () => {
    if (!form.transcript.trim()) return alert('Cole o transcript do reel.')
    referencias.add({
      ...form,
      views: Number(form.views) || 0,
      seguidores_conta: Number(form.seguidores_conta) || 0,
      status: 'nova',
    })
    setForm(empty)
    refresh()
  }

  const analisar = (id) => {
    setRefId(id)
    go('analise')
  }

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Etapa 1</div>
        <h2 className="view-title">Inbox de referências</h2>
        <p className="view-sub">
          Cole reels que viralizaram em qualquer nicho. O app ordena por score de outlier
          (views ÷ seguidores) — quanto mais alto, mais o vídeo estourou acima da própria conta.
        </p>
      </div>

      <div className="card">
        <div className="grid-2">
          <div>
            <label>URL do reel</label>
            <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://instagram.com/reel/..." />
          </div>
          <div>
            <label>Plataforma</label>
            <select value={form.plataforma} onChange={(e) => setForm({ ...form, plataforma: e.target.value })}>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>YouTube</option>
            </select>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <label>Views</label>
            <input type="number" value={form.views} onChange={(e) => setForm({ ...form, views: e.target.value })} placeholder="1200000" />
          </div>
          <div>
            <label>Seguidores da conta</label>
            <input type="number" value={form.seguidores_conta} onChange={(e) => setForm({ ...form, seguidores_conta: e.target.value })} placeholder="80000" />
          </div>
        </div>
        <label>Transcript</label>
        <textarea value={form.transcript} onChange={(e) => setForm({ ...form, transcript: e.target.value })} placeholder="Cole aqui a transcrição do vídeo..." />
        <div className="btn-row">
          <button className="btn" onClick={salvar}>Adicionar referência</button>
        </div>
      </div>

      {lista.length === 0 ? (
        <div className="empty">
          <div className="empty-mark">Nenhuma referência ainda.</div>
          <p className="muted">Cole o primeiro reel acima para começar.</p>
        </div>
      ) : (
        lista.map((r) => (
          <div className="card" key={r.id}>
            <div className="card-row">
              <div style={{ flex: 1 }}>
                <span className={`pill ${r.status}`}>{r.status}</span>
                <p className="muted" style={{ margin: '10px 0 4px' }}>
                  {r.plataforma} · {Number(r.views).toLocaleString('pt-BR')} views ·{' '}
                  {Number(r.seguidores_conta).toLocaleString('pt-BR')} seguidores
                </p>
                <p style={{ margin: 0 }}>{r.tema || r.transcript.slice(0, 110) + '…'}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="score">{r.score.toFixed(1)}×</div>
                <div className="score-label">outlier</div>
              </div>
            </div>
            <div className="btn-row">
              <button className="btn btn-sm" onClick={() => analisar(r.id)}>Analisar</button>
              <button className="btn-ghost btn-sm btn" onClick={() => { referencias.remove(r.id); refresh() }}>Remover</button>
            </div>
          </div>
        ))
      )}
    </section>
  )
}

function score(r) {
  const s = Number(r.seguidores_conta) || 0
  const v = Number(r.views) || 0
  return s > 0 ? v / s : 0
}
