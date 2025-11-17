import express from "express"
import cors from "cors"
import bodyParser from "body-parser"

import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"
import customerRoutes from "./routes/customer.routes.js"  // ✅ NUEVO

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(bodyParser.json())

app.get("/", (req, res) => {
  res.json({ 
    message: "Bienvenido a la API 🧪",
    version: "1.0.0",
    endpoints: {
      auth: "/signin, /protected",
      users: "/users",
      customers: "/api/customers",
      sales: "/api/sales"
    }
  })
})

app.use("/", authRoutes)

app.use("/", userRoutes)

app.use("/api", customerRoutes)  

app.use((req, res) => {
  res.status(404).json({ 
    message: "Ruta no encontrada",
    path: req.path
  })
})

app.use((error, req, res, next) => {
  console.error('Error global:', error)
  res.status(500).json({ 
    message: "Error interno del servidor",
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`)
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`)
})

export default app