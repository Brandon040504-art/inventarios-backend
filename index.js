require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Importar rutas
const productosRoutes = require('./routes/productos')
const movimientosRoutes = require('./routes/movimientos')

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => console.error('Error conectando a MongoDB:', err))

// Rutas
app.use('/api/productos', productosRoutes)
app.use('/api/movimientos', movimientosRoutes)

// Ruta base
app.get('/', (req, res) => {
  res.send('API de Inventarios funcionando')
})

// Puerto
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`)
})
