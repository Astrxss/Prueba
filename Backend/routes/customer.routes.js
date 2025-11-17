import { Router } from 'express'
import { 
  getCustomers,
  createCustomer,
  createSale,
  getSales,
  searchCustomerByCode,
  getSalesReport  
} from '../controllers/customer.controller.js'

const router = Router()

router.get('/customers', getCustomers)
router.post('/customers', createCustomer)
router.get('/customers/search', searchCustomerByCode)
router.get('/sales', getSales)
router.get('/sales/report', getSalesReport)
router.post('/sales', createSale)

export default router