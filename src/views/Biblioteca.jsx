import { useState } from 'react'
import { midia } from '../lib/store.js'

const empty = { nome: '', tags: '', url: '', tipo: 'broll' }

export default function Biblioteca() {
  const [form, setForm] = useState(empty)
  const [, force] = useState(0)
  const lista = midia.all()

  const salvar = () => {
    if (!form.nome.trim()) return alert('Dê um nome à mídia.')
    midia.add(form)
    setForm(empty)
    force((n) => n + 1)
  }

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Acervo</div>
        <h2 className="view-title">Biblioteca de mídia</h2>
        <p className="view-sub">
          Seu B-roll próprio (dark/gold, antes-depois, bastidores). As tags alimentam a sugestão
          de imagem do storyboard — quanto melhor descritas, melhor o match.
        </p>
      </div>

      <div className="card">
        <div className="grid-2">
          <div>
            <label>Nome</label>
            <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Splint sendo retirado — close" />
          </div>
          <div>
            <label>Tipo</label>
            <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
              <option value="broll">B-roll</option>
              <option value="imagem">Imagem</option>
            </select>
          </div>
        </div>
        <label>Tags (separadas por vírgula)</label>
        <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="splint, pós-op, dia 7, close, consultório" />
        <label>URL ou caminho do arquivo</label>
        <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://… ou /broll/splint.mp4" />
        <div className="btn-row">
          <button className="btn" onClick={salvar}>Adicionar à biblioteca</button>
        </div>
      </div>

      {lista.length === 0 ? (
        <div className="empty">
          <div className="empty-mark">Biblioteca vazia.</div>
          <p className="muted">Sem mídia própria, o storyboard sugere apenas o tipo de imagem ideal.</p>
        </div>
      ) : (
        lista.map((m) => (
          <div className="card" key={m.id}>
            <div className="card-row">
              <div style={{ flex: 1 }}>
                <strong>{m.nome}</strong>
                <p className="muted" style={{ margin: '4px 0 8px' }}>{m.tipo} · {m.url || 'sem link'}</p>
                <div>{m.tags.split(',').filter(Boolean).map((t, i) => <span className="tag" key={i}>{t.trim()}</span>)}</div>
              </div>
              <button className="btn-ghost btn btn-sm" onClick={() => { midia.remove(m.id); force((n) => n + 1) }}>Remover</button>
            </div>
          </div>
        ))
      )}
    </section>
  )
}
