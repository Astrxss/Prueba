import React, { useState } from 'react'
import API from '../utils/api'

const CustomerSearch = () => {
  const [searchCode, setSearchCode] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!searchCode.trim()) {
      setError('Ingrese un código para buscar')
      return
    }

    setLoading(true)
    setError('')
    setSearched(false)

    try {
      const response = await API.get(`/api/customers/search?code=${searchCode}`)
      setResults(response.data.data)
      setSearched(true)
      setLoading(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Error al buscar')
      setLoading(false)
      setSearched(true)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Buscar Cliente por Código</h2>
      
      <form onSubmit={handleSearch} style={{ marginBottom: '20px', marginTop: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Ingrese código del cliente"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            style={{ 
              flex: 1,
              padding: '10px', 
              fontSize: '16px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <button 
            type="submit" 
            disabled={loading}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              fontWeight: 'bold',
              backgroundColor: loading ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      </form>

      {error && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#f8d7da',
          color: '#721c24',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      {searched && results.length === 0 && !error && (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center',
          backgroundColor: '#fff3cd',
          borderRadius: '4px'
        }}>
          <p>No se encontraron clientes con el código "{searchCode}"</p>
        </div>
      )}

      {results.length > 0 && (
        <div>
          <p>Se encontraron <strong>{results.length}</strong> resultado(s)</p>
          <table 
            border="1" 
            cellPadding="10" 
            style={{ 
              width: '100%', 
              marginTop: '20px',
              borderCollapse: 'collapse'
            }}
          >
            <thead style={{ backgroundColor: '#f0f0f0' }}>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Código</th>
              </tr>
            </thead>
            <tbody>
              {results.map((customer) => (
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
      )}
    </div>
  )
}

export default CustomerSearch