import bcrypt from 'bcrypt'
import { pool } from '../database.js'

const createUser = async () => {
  const name = 'Admin User'
  const email = 'admin@test.com'
  const password = 'password123'

  try {
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    console.log('Hash generado:', hashedPassword)

    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    )

    console.log('✅ Usuario creado:', result.rows[0])
    console.log(`\nPuedes iniciar sesión con:`)
    console.log(`Email: ${email}`)
    console.log(`Password: ${password}`)
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

createUser()