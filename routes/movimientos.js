const express = require('express')
const router = express.Router()
const Movimiento = require('../models/Movimiento')
const Producto = require('../models/Producto')

// Crear movimiento y actualizar stock del producto
router.post('/', async (req, res) => {
  try {
    const { producto: productoId, tipo, cantidad } = req.body

    // Validar producto existe
    const producto = await Producto.findById(productoId)
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' })

    // Crear movimiento
    const movimiento = new Movimiento({ producto: productoId, tipo, cantidad })
    await movimiento.save()

    // Actualizar cantidad producto según tipo movimiento
    if (tipo === 'entrada') {
      producto.cantidad += cantidad
    } else if (tipo === 'salida') {
      if (producto.cantidad < cantidad) {
        return res.status(400).json({ message: 'Cantidad insuficiente en inventario' })
      }
      producto.cantidad -= cantidad
    }
    await producto.save()

    res.status(201).json(movimiento)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Obtener todos los movimientos con producto poblado
router.get('/', async (req, res) => {
  try {
    const movimientos = await Movimiento.find().populate('producto')
    res.json(movimientos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
