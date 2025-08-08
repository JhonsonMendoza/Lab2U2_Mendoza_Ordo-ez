const express = require('express')
const router = express.Router()

// Simulación de almacenamiento en memoria
let reportes = []

// Crear reporte de problema (POST)
router.post('/reportes-problemas', (req, res) => {
  const { estudiante_id, problema } = req.body
  if (!estudiante_id || !problema) {
    return res.status(400).json({ error: 'Faltan datos' })
  }
  const nuevoReporte = {
    id: reportes.length + 1,
    estudiante_id,
    problema,
    fecha: new Date()
  }
  reportes.push(nuevoReporte)
  res.json({ message: 'Reporte guardado', data: nuevoReporte })
})

// Obtener todos los reportes (GET)
router.get('/reportes-problemas', (req, res) => {
  res.json({ data: reportes })
})

module.exports = router