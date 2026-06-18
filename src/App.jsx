import { useState } from 'react'
import Inbox from './views/Inbox.jsx'
import Analise from './views/Analise.jsx'
import Adaptacao from './views/Adaptacao.jsx'
import Storyboard from './views/Storyboard.jsx'
import Export from './views/Export.jsx'
import Biblioteca from './views/Biblioteca.jsx'

const TABS = [
  { id: 'inbox', label: 'Referências' },
  { id: 'analise', label: 'Análise' },
  { id: 'adaptacao', label: 'Adaptação' },
  { id: 'storyboard', label: 'Storyboard' },
  { id: 'export', label: 'Export' },
  { id: 'biblioteca', label: 'Biblioteca' },
]

export default function App() {
  const [tab, setTab] = useState('inbox')
  // ids selecionados que viajam entre as telas
  const [refId, setRefId] = useState(null)
  const [roteiroId, setRoteiroId] = useState(null)

  const go = (t) => setTab(t)
  const ctx = { refId, setRefId, roteiroId, setRoteiroId, go }

  return (
    <div className="app">
      <header className="brand-bar">
        <div className="brand-eyebrow">Rhino Center · Salvador</div>
        <h1 className="brand-title">
          Estúdio <em>Viral</em>
        </h1>
        <nav className="nav">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? 'active' : ''}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {tab === 'inbox' && <Inbox {...ctx} />}
      {tab === 'analise' && <Analise {...ctx} />}
      {tab === 'adaptacao' && <Adaptacao {...ctx} />}
      {tab === 'storyboard' && <Storyboard {...ctx} />}
      {tab === 'export' && <Export {...ctx} />}
      {tab === 'biblioteca' && <Biblioteca {...ctx} />}
    </div>
  )
}
