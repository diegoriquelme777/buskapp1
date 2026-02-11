import { useState, useEffect } from 'react'
import { searchPlaces } from '../services/places'

// 🔹 Función Haversine para distancia
function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export default function Buscar() {
  const [text, setText] = useState('')
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(false)
  const [location, setLocation] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Tu navegador no soporta geolocalización')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => {
        if (err.code === 1) setError('Permiso de ubicación denegado')
        else if (err.code === 2) setError('No se pudo obtener tu ubicación')
        else if (err.code === 3) setError('Tiempo de espera agotado')
        else setError('Error desconocido de ubicación')
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    )
  }, [])

  const handleSearch = async () => {
    if (!text || !location) return
    setLoading(true)
    const rawResults = await searchPlaces(text, location.lat, location.lon)
    const filtered = rawResults
      .map((p) => {
        const distance = calcularDistancia(location.lat, location.lon, Number(p.lat), Number(p.lon))
        return { ...p, distance }
      })
      .filter((p) => p.distance <= 2)
      .sort((a, b) => a.distance - b.distance)
    setPlaces(filtered)
    setLoading(false)
  }

  return (
    <div className="app">
      {/* Header de la app */}
      <div className="appHeader">
        <h1 className="appTitle">buSKapp</h1>
        <p className="appSubtitle">Todo lo que necesitas, cerca de ti</p>
      </div>

      {!location && !error && <p className="info">📍 Obteniendo ubicación...</p>}
      {error && <p className="error">{error}</p>}

      <input
        type="text"
        className="searchInput"
        placeholder="Ej: farmacia, comida, peluquería"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btnPrimary" onClick={handleSearch} disabled={!location || loading}>
        {loading ? 'Buscando...' : 'Buscar'}
      </button>

      <div className="cardsContainer">
        {places.map((p, i) => (
          <div key={i} className="card">
            <strong className="cardName">{p.name || p.display_name || 'Local sin nombre'}</strong>
            <p className="cardDistance">📍 {p.distance.toFixed(2)} km</p>
            <p className="cardAddress">{p.address?.road || ''} {p.address?.city || ''}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
