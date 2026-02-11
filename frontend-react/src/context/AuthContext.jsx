import { createContext, useState } from 'react'

// 1️⃣ Crear contexto
export const AuthContext = createContext()

// 2️⃣ Proveedor de autenticación
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null) // usuario logueado

  // 3️⃣ Función login
  const login = async ({ username, password }) => {
    // Aquí podrías agregar validación real con backend
    // Por ahora, guardamos el usuario directamente
    setUser({ username })
  }

  // 4️⃣ Función register
  const register = async ({ username, email, password }) => {
    // Aquí podrías registrar al usuario en tu backend
    // Por ahora, solo devolvemos éxito
    return true
  }

  // 5️⃣ Función logout
  const logout = () => {
    setUser(null)
  }

  // 6️⃣ Proveer contexto
  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}
