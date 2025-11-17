import { Router } from 'express'
import { signin, getProtectedData } from '../controllers/auth.controller.js'
import verifyToken from '../middlewares/verifyToken.js'

const router = Router()

router.post('/signin', signin)

router.get('/protected', verifyToken, getProtectedData)

export default router