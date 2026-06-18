// Camada de dados local. Roda 100% no browser via localStorage.
// Quando quiser backend real, troque estas funções por chamadas HTTP.

const KEYS = {
  referencias: 'ev_referencias',
  roteiros: 'ev_roteiros',
  cenas: 'ev_cenas',
  midia: 'ev_midia',
}

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]')
  } catch {
    return []
  }
}
function write(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr))
}
const uid = () => Math.random().toString(36).slice(2, 10)

function makeStore(key) {
  return {
    all: () => read(key),
    get: (id) => read(key).find((r) => r.id === id),
    add: (obj) => {
      const arr = read(key)
      const rec = { id: uid(), criado_em: Date.now(), ...obj }
      arr.push(rec)
      write(key, arr)
      return rec
    },
    update: (id, patch) => {
      const arr = read(key).map((r) => (r.id === id ? { ...r, ...patch } : r))
      write(key, arr)
      return arr.find((r) => r.id === id)
    },
    remove: (id) => write(key, read(key).filter((r) => r.id !== id)),
  }
}

export const referencias = makeStore(KEYS.referencias)
export const roteiros = makeStore(KEYS.roteiros)
export const cenas = makeStore(KEYS.cenas)
export const midia = makeStore(KEYS.midia)
