import React, { useEffect, useState } from 'react'
import API from '../utils/api'

const SalesReport = () => {
  const [report, setReport] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await API.get('/api/sales/report')
        setReport(response.data.data)
        setSummary(response.data.summary)
        setLoading(false)
      } catch (err) {
        console.error('Error:', err)
        setError(err.response?.data?.message || 'Error al cargar reporte')
        setLoading(false)
      }
    }
    fetchReport()
  }, [])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <p>Cargando reporte...</p>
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
      <h2>Reporte de Ventas por Cliente</h2>
      
      {summary && (
        <div style={{ 
          backgroundColor: '#1d1f20ff',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '2px solid #2196F3'
        }}>
          <h3 style={{ margin: '0 0 10px 0' }}>Resumen General</h3>
          <p style={{ margin: '5px 0' }}>
            <strong>Total de Clientes:</strong> {summary.totalClientes}
          </p>
          <p style={{ margin: '5px 0' }}>
            <strong>Total General de Ventas:</strong> ${summary.totalGeneral}
          </p>
        </div>
      )}
      
      <table 
        border="1" 
        cellPadding="10" 
        style={{ 
          width: '100%', 
          marginTop: '20px',
          borderCollapse: 'collapse'
        }}
      >
        <thead style={{ backgroundColor: '#1d2034ff' }}>
          <tr>
            <th>Cliente</th>
            <th>Código</th>
            <th>Cantidad de Ventas</th>
            <th>Total Ventas</th>
          </tr>
        </thead>
        <tbody>
          {report.map((item) => (
            <tr key={item.id}>
              <td>{item.customer_name}</td>
              <td><strong>{item.code}</strong></td>
              <td style={{ textAlign: 'center' }}>{item.total_sales}</td>
              <td style={{ textAlign: 'right' }}>
                ${parseFloat(item.total_amount).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
          <tr>
            <td colSpan="3" style={{ textAlign: 'right' }}>Total General:</td>
            <td style={{ textAlign: 'right', backgroundColor: '#d4edda' }}>
              ${summary?.totalGeneral || '0.00'}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default SalesReport