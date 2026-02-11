import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useContext(AuthContext) // función de registro en tu AuthContext

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleRegister = async () => {
    try {
      if (!username || !email || !password) {
        setError('Completa todos los campos')
        return
      }
      await register({ username, email, password }) // registra el usuario
      navigate('/login') // redirige al login después de registrarse
    } catch (err) {
      setError('Error al registrar usuario')
    }
  }

  return (
    <div className="loginContainer">
      {/* Nombre de la app centrado arriba */}
      <h1 className="appTitle">buSKapp</h1>

      {/* Subtítulo */}
      <p className="appSubtitle">Crea tu cuenta para empezar</p>

      {/* Mensaje de error */}
      {error && <p className="error">{error}</p>}

      {/* Inputs de registro */}
      <input
        type="text"
        className="searchInput"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="email"
        className="searchInput"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        className="searchInput"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Botón principal: Registrarse */}
      <button className="btnPrimary" onClick={handleRegister}>
        Registrarse
      </button>

      {/* Botón secundario: Volver al login */}
      <button className="btnSecondary" onClick={() => navigate('/login')}>
        Volver al login
      </button>
    </div>
  )
}
