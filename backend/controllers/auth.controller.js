export const login = (req, res) => {
  const { email, password } = req.body

  // usuario de prueba
  const userDemo = {
    email: 'test@buskapp.cl',
    password: '123456'
  }

  if (email === userDemo.email && password === userDemo.password) {
    return res.json({
      ok: true,
      message: 'Login exitoso',
      user: { email }
    })
  }

  return res.status(401).json({
    ok: false,
    message: 'Credenciales incorrectas'
  })
}

export const register = (req, res) => {
  return res.json({
    ok: true,
    message: 'Registro simulado (demo)'
  })
}
