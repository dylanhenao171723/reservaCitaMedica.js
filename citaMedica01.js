// Importar Express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// "Base de datos" en memoria (solo mientras corre el servidor)
let citas = [];

//  Ruta para obtener todas las citas
app.get('/api/citas', (req, res) => {
  res.json(citas);
});

//  Ruta para crear una nueva cita
app.post('/api/citas', (req, res) => {
  const { paciente, doctor, fecha, motivo } = req.body;

  if (!paciente || !doctor || !fecha || !motivo) {
    return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
  }

  const nuevaCita = {
    id: citas.length + 1,
    paciente,
    doctor,
    fecha,
    motivo,
  };

  citas.push(nuevaCita);
  res.status(201).json({ mensaje: 'Cita creada correctamente', cita: nuevaCita });
});

//  Ruta para eliminar una cita
app.delete('/api/citas/:id', (req, res) => {
  const { id } = req.params;
  const indice = citas.findIndex(cita => cita.id === parseInt(id));

  if (indice === -1) {
    return res.status(404).json({ mensaje: 'Cita no encontrada' });
  }

  citas.splice(indice, 1);
  res.json({ mensaje: 'Cita eliminada correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
