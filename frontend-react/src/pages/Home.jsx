import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="app homeContainer">
      {/* Header app centrado */}
      <div className="appHeader">
        <h1 className="appTitle">buSKapp</h1>
        <p className="appSubtitle">Todo lo que necesitas, cerca de ti</p>
      </div>

      {/* Botón grande para ir a Buscar */}
      <button className="btnPrimary" onClick={() => navigate('/buscar')}>
        🔍 Buscar ahora
      </button>
    </div>
  )
}
