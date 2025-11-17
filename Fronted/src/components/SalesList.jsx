import React, { useEffect, useState } from 'react'
import API from '../utils/api'

const SalesList = () => {
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await API.get('/api/sales')
        setSales(response.data.data)
        setLoading(false)
      } catch (err) {
        console.error('Error:', err)
        setError(err.response?.data?.message || 'Error al cargar ventas')
        setLoading(false)
      }
    }
    fetchSales()
  }, [])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('es-SV', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <p>Cargando ventas...</p>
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
      <h2>Lista de Ventas</h2>
      <p>Total de ventas: <strong>{sales.length}</strong></p>
      
      <table 
        border="1" 
        cellPadding="10" 
        style={{ 
          width: '100%', 
          marginTop: '20px',
          borderCollapse: 'collapse'
        }}
      >
        <thead style={{ backgroundColor: '#211c1cff' }}>
          <tr>
            <th>ID Venta</th>
            <th>Monto</th>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Código Cliente</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.id}</td>
              <td style={{ textAlign: 'right' }}>
                ${parseFloat(sale.amount).toFixed(2)}
              </td>
              <td>{formatDate(sale.created_at)}</td>
              <td>{sale.customer_name}</td>
              <td><strong>{sale.customer_code}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SalesList