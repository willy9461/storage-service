const fs = require('fs');
const path = require('path');
require('dotenv').config();

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';

async function subir(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se recibió ningún archivo' });
    }

    const usuario_id = req.headers['x-user-id'] || 'anonimo';

    const archivo = {
      id: path.parse(req.file.filename).name,
      nombre_original: req.file.originalname,
      nombre_almacenado: req.file.filename,
      tipo: req.file.mimetype,
      tamaño_bytes: req.file.size,
      url: `/api/archivos/${req.file.filename}`,
      subido_por: usuario_id,
      subido_en: new Date().toISOString(),
    };

    console.log(`Archivo subido: ${archivo.nombre_original} → ${archivo.nombre_almacenado} (usuario: ${usuario_id})`);

    res.status(201).json(archivo);
  } catch (err) {
    console.error('Error al subir archivo:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function obtener(req, res) {
  try {
    const filename = req.params.filename;
    const filepath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }

    res.sendFile(path.resolve(filepath));
  } catch (err) {
    console.error('Error al obtener archivo:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function eliminar(req, res) {
  try {
    const filename = req.params.filename;
    const filepath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }

    fs.unlinkSync(filepath);
    console.log(`Archivo eliminado: ${filename}`);

    res.json({ mensaje: 'Archivo eliminado correctamente', archivo: filename });
  } catch (err) {
    console.error('Error al eliminar archivo:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function info(req, res) {
  try {
    const filename = req.params.filename;
    const filepath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }

    const stats = fs.statSync(filepath);
    const ext = path.extname(filename).toLowerCase();

    res.json({
      nombre: filename,
      tamaño_bytes: stats.size,
      creado_en: stats.birthtime,
      modificado_en: stats.mtime,
      extension: ext,
      url: `/api/archivos/${filename}`,
    });
  } catch (err) {
    console.error('Error al obtener info:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { subir, obtener, eliminar, info };
