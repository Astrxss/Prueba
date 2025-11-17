import { pool } from '../database.js'

export const getCustomers = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM customers ORDER BY id ASC'
    )
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    })
  } catch (error) {
    console.error('Error al obtener clientes:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al obtener clientes', 
      error: error.message 
    })
  }
}

export const createSale = async (req, res) => {
  const { amount, id_customer } = req.body

  if (!amount || !id_customer) {
    return res.status(400).json({ 
      success: false,
      message: 'El monto y el ID del cliente son requeridos' 
    })
  }

  if (amount <= 0) {
    return res.status(400).json({ 
      success: false,
      message: 'El monto debe ser mayor a 0' 
    })
  }

  try {
    const customerCheck = await pool.query(
      'SELECT id, name FROM customers WHERE id = $1',
      [id_customer]
    )

    if (customerCheck.rows.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: 'Cliente no encontrado' 
      })
    }

    const result = await pool.query(
      'INSERT INTO sales (amount, created_at, id_customer) VALUES ($1, NOW(), $2) RETURNING *',
      [amount, id_customer]
    )

    res.status(201).json({
      success: true,
      message: 'Venta registrada exitosamente',
      data: {
        sale: result.rows[0],
        customer: customerCheck.rows[0]
      }
    })
  } catch (error) {
    console.error('Error al crear venta:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al registrar venta', 
      error: error.message 
    })
  }
}

export const getSales = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        s.id,
        s.amount,
        s.created_at,
        c.id as customer_id,
        c.name as customer_name,
        c.code as customer_code
      FROM sales s
      INNER JOIN customers c ON s.id_customer = c.id
      ORDER BY s.created_at DESC
    `)
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    })
  } catch (error) {
    console.error('Error al obtener ventas:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al obtener ventas', 
      error: error.message 
    })
  }
}

export const searchCustomerByCode = async (req, res) => {
  const { code } = req.query

  if (!code) {
    return res.status(400).json({ 
      success: false,
      message: 'El parámetro "code" es requerido' 
    })
  }

  try {
    const result = await pool.query(
      'SELECT * FROM customers WHERE code ILIKE $1 ORDER BY name',
      [`%${code}%`]
    )
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
      searchTerm: code
    })
  } catch (error) {
    console.error('Error al buscar cliente:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al buscar cliente', 
      error: error.message 
    })
  }
}

export const getSalesReport = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        c.id,
        c.name as customer_name,
        c.code,
        COUNT(s.id) as total_sales,
        COALESCE(SUM(s.amount), 0) as total_amount
      FROM customers c
      LEFT JOIN sales s ON c.id = s.id_customer
      GROUP BY c.id, c.name, c.code
      ORDER BY total_amount DESC
    `)
    
    const totalGeneral = result.rows.reduce(
      (sum, row) => sum + parseFloat(row.total_amount), 
      0
    )
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
      summary: {
        totalGeneral: totalGeneral.toFixed(2),
        totalClientes: result.rows.length
      }
    })
  } catch (error) {
    console.error('Error al generar reporte:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al generar reporte', 
      error: error.message 
    })
  }
}

// Agregar esta función a Backend/controllers/customer.controller.js

export const createCustomer = async (req, res) => {
  const { name, address, phone, code } = req.body

  if (!name || !code) {
    return res.status(400).json({ 
      success: false,
      message: 'El nombre y código son requeridos' 
    })
  }

  try {
    // Verificar si el código ya existe
    const existingCustomer = await pool.query(
      'SELECT id FROM customers WHERE code = $1',
      [code]
    )

    if (existingCustomer.rows.length > 0) {
      return res.status(409).json({ 
        success: false,
        message: 'El código de cliente ya existe' 
      })
    }

    // Crear el cliente
    const result = await pool.query(
      'INSERT INTO customers (name, address, phone, code) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, address || null, phone || null, code]
    )

    res.status(201).json({
      success: true,
      message: 'Cliente creado exitosamente',
      data: result.rows[0]
    })
  } catch (error) {
    console.error('Error al crear cliente:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error al crear cliente', 
      error: error.message 
    })
  }
}