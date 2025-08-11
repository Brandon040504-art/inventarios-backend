const express = require('express')
const router = express.Router()
const Producto = require('../models/Producto')

// Crear producto
router.post('/', async (req, res) => {
  try {
    const producto = new Producto(req.body)
    await producto.save()
    res.status(201).json(producto)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Obtener todos los productos
router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Obtener producto por id
router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json(producto)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Actualizar producto por id
router.put('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json(producto)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Eliminar producto por id
router.delete('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id)
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json({ message: 'Producto eliminado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Obtener productos con stock bajo
router.get('/alertas/stock-bajo', async (req, res) => {
  try {
    const productosBajoStock = await Producto.find({
      $expr: { $lte: ["$cantidad", "$stockMinimo"] }
    })
    res.json(productosBajoStock)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router

