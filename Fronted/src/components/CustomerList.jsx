import React, { useEffect, useState } from 'react'
import API from '../utils/api'

const CustomerList = () => {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await API.get('/api/customers')
        setCustomers(response.data.data)
        setLoading(false)
      } catch (err) {
        console.error('Error:', err)
        setError(err.response?.data?.message || 'Error al cargar clientes')
        setLoading(false)
      }
    }
    fetchCustomers()
  }, [])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <p>Cargando clientes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lista de Clientes</h2>
      <p>Total de clientes: <strong>{customers.length}</strong></p>
      
      <table 
        border="1" 
        cellPadding="10" 
        style={{ 
          width: '100%', 
          marginTop: '20px',
          borderCollapse: 'collapse'
        }}
      >
        <thead style={{ backgroundColor: '#111111' }}>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Dirección</th>
            <th>Teléfono</th>
            <th>Código</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.address || 'N/A'}</td>
              <td>{customer.phone || 'N/A'}</td>
              <td><strong>{customer.code}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CustomerList