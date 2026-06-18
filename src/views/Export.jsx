import { useState } from 'react'
import { roteiros } from '../lib/store.js'

export default function Export({ roteiroId, go }) {
  const roteiro = roteiroId ? roteiros.get(roteiroId) : null
  const [copiado, setCopiado] = useState(false)

  if (!roteiro) {
    return (
      <section className="view">
        <div className="empty">
          <div className="empty-mark">Nenhum roteiro pra exportar.</div>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={() => go('adaptacao')}>Ir para Adaptação</button>
          </div>
        </div>
      </section>
    )
  }

  const texto = [
    '🎬 HOOK (0-7s)',
    roteiro.gancho,
    '',
    '📚 BODY',
    roteiro.corpo,
    ...(roteiro.cta ? ['', '🎯 CTA', roteiro.cta] : []),
  ].join('\n')

  const copiar = async () => {
    await navigator.clipboard.writeText(texto)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <section className="view">
      <div className="view-head">
        <div className="eyebrow">Etapa 5</div>
        <h2 className="view-title">Export para o editor</h2>
        <p className="view-sub">Texto puro, pronto pra colar no teleprompter ou mandar pro editor.</p>
      </div>

      <div className="card">
        <div className="card-row">
          <div className="eyebrow">{roteiro.titulo}</div>
          <button className="btn btn-sm" onClick={copiar}>{copiado ? 'Copiado ✓' : 'Copiar roteiro'}</button>
        </div>
        <hr className="divider" />
        <pre className="script" style={{ margin: 0, fontFamily: 'var(--sans)' }}>{texto}</pre>
        {roteiro.fact_check?.length > 0 && (
          <>
            <hr className="divider" />
            <label>Confirmar antes de gravar</label>
            {roteiro.fact_check.map((f, i) => <div className="flag" key={i}>{f}</div>)}
          </>
        )}
      </div>
    </section>
  )
}
