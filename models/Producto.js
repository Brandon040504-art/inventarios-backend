const mongoose = require('mongoose')

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  categoria: { type: String, required: true, trim: true },
  cantidad: { type: Number, required: true, min: 0 },
  descripcion: { type: String, default: '' },
  precio: { type: Number, required: true, min: 0 },
  stockMinimo: { type: Number, required: true, min: 0, default: 5 },
  creadoEn: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Producto', productoSchema)
