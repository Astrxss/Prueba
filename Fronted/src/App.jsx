import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import CustomerList from './components/CustomerList'
import CustomerForm from './components/CustomerForm'
import SaleForm from './components/SaleForm'
import SalesList from './components/SalesList'
import CustomerSearch from './components/CustomerSearch'
import SalesReport from './components/SalesReport'

const App = () => {
  // Componente de navegación
  const Navigation = () => (
    <nav style={{ 
      backgroundColor: '#343a40',
      padding: '15px 20px',
      marginBottom: '20px',
      borderRadius: '8px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <Link 
          to="/customers" 
          style={{ 
            color: 'white', 
            textDecoration: 'none',
            padding: '8px 15px',
            backgroundColor: '#232324ff',
            borderRadius: '4px',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
        >
          📋 Clientes
        </Link>
        <Link 
          to="/sales/new" 
          style={{ 
            color: 'white', 
            textDecoration: 'none',
            padding: '8px 15px',
            backgroundColor: '#232324ff',
            borderRadius: '4px'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
        >
          ➕ Nueva Venta
        </Link>
        <Link 
          to="/sales" 
          style={{ 
            color: 'white', 
            textDecoration: 'none',
            padding: '8px 15px',
            backgroundColor: '#232324ff',
            borderRadius: '4px'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
        >
          💰 Lista Ventas
        </Link>
        <Link 
          to="/customers/search" 
          style={{ 
            color: 'white', 
            textDecoration: 'none',
            padding: '8px 15px',
            backgroundColor: '#232324ff',
            borderRadius: '4px'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#232324ff'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#232324ff'}
        >
          🔍 Buscar Cliente
        </Link>
        <Link 
          to="/sales/report" 
          style={{ 
            color: 'white', 
            textDecoration: 'none',
            padding: '8px 15px',
            backgroundColor: '#111111ff',
            borderRadius: '4px'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1e2022ff'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2c2f32ff'}
        >
          📊 Reporte
        </Link>
      </div>
    </nav>
  )

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#071524ff' }}>
        <Navigation />
        <Routes>
          <Route path="/" element={<CustomerList />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/sales/new" element={<SaleForm />} />
          <Route path="/sales" element={<SalesList />} />
          <Route path="/customers/search" element={<CustomerSearch />} />
          <Route path="/sales/report" element={<SalesReport />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App