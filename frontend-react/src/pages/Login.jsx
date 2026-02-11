import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async () => {
    try {
      if (!username || !password) {
        setError('Ingresa usuario y contraseña')
        return
      }
      await login({ username, password }) // tu función de login en AuthContext
      navigate('/') // redirige a Home
    } catch (err) {
      setError('Usuario o contraseña incorrectos')
    }
  }

  return (
    <div className="loginContainer">
      {/* Nombre de la app centrado arriba */}
      <h1 className="appTitle">buSKapp</h1>

      {/* Subtítulo o mensaje */}
      <p className="appSubtitle">Tu guía de locales cercanos</p>

      {/* Mensaje de error */}
      {error && <p className="error">{error}</p>}

      {/* Inputs de usuario y contraseña */}
      <input
        type="text"
        className="searchInput"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        className="searchInput"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Botón principal: iniciar sesión */}
      <button className="btnPrimary" onClick={handleLogin}>
        Iniciar sesión
      </button>

      {/* Botón secundario: registrarse */}
      <button className="btnSecondary" onClick={() => navigate('/register')}>
        Registrarse
      </button>
    </div>
  )
}
