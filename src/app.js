require('dotenv').config();
const express = require('express');
const archivoRoutes = require('./routes/archivo.routes');

const app = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'storage', status: 'ok' });
});

app.use('/api/archivos', archivoRoutes);

app.use((err, req, res, next) => {
  console.error('Error no manejado:', err.message);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.method} ${req.path} no encontrada` });
});

app.listen(PORT, () => {
  console.log(`Storage Service corriendo en http://localhost:${PORT}`);
});
