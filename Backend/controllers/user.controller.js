import { pool } from '../database.js'
import bcrypt from 'bcrypt'

export const displayHome = (req, res) => {
  res.send('Bienvenido a la API de usuarios 🧪')
}

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email FROM users')
    res.json(result.rows)
  } catch (error) {
    console.error('Error al obtener usuarios:', error)
    res.status(500).json({ 
      message: 'Error al obtener usuarios', 
      error: error.message 
    })
  }
}

export const getUserById = async (req, res) => {
  const { id } = req.params
  
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE id = $1', 
      [id]
    )
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    
    res.json(result.rows[0])
  } catch (error) {
    console.error('Error al obtener usuario:', error)
    res.status(500).json({ 
      message: 'Error al obtener usuario', 
      error: error.message 
    })
  }
}

export const createUser = async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ 
      message: 'Todos los campos son requeridos' 
    })
  }

  try {
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ 
        message: 'El email ya está registrado' 
      })
    }

    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    )

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      user: result.rows[0]
    })
  } catch (error) {
    console.error('Error al crear usuario:', error)
    res.status(500).json({ 
      message: 'Error al crear usuario', 
      error: error.message 
    })
  }
}

export const updateUser = async (req, res) => {
  const { id } = req.params
  const { name, email } = req.body

  if (!name && !email) {
    return res.status(400).json({ 
      message: 'Debe proporcionar al menos un campo para actualizar' 
    })
  }

  try {
    const result = await pool.query(
      'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email) WHERE id = $3 RETURNING id, name, email',
      [name, email, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    res.json({
      message: 'Usuario actualizado exitosamente',
      user: result.rows[0]
    })
  } catch (error) {
    console.error('Error al actualizar usuario:', error)
    res.status(500).json({ 
      message: 'Error al actualizar usuario', 
      error: error.message 
    })
  }
}

export const deleteUser = async (req, res) => {
  const { id } = req.params

  try {
    const result = await pool.query(
      'DELETE FROM users WHERE id = $1 RETURNING id',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    res.json({ 
      message: 'Usuario eliminado exitosamente',
      id: result.rows[0].id
    })
  } catch (error) {
    console.error('Error al eliminar usuario:', error)
    res.status(500).json({ 
      message: 'Error al eliminar usuario', 
      error: error.message 
    })
  }
}