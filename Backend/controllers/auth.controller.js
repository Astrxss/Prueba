import { pool } from '../database.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'

export const signin = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ 
      message: 'Email y contraseña son requeridos' 
    })
  }

  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 LIMIT 1',
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({ 
        message: 'Credenciales inválidas' 
      })
    }

    const user = result.rows[0]

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: 'Credenciales inválidas' 
      })
    }

    // Generar token JWT
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    )

    res.status(200).json({ 
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error('Error en signin:', error)
    res.status(500).json({ 
      message: 'Error en el servidor', 
      error: error.message 
    })
  }
}

export const getProtectedData = (req, res) => {
  res.json({
    message: '¡Has accedido a la ruta protegida!',
    user: req.user,
  })
}