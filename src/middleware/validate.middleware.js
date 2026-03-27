function handleMulterError(err, req, res, next) {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: `El archivo supera el tamaño máximo permitido (${process.env.MAX_FILE_SIZE_MB}MB)`,
    });
  }
  if (err.message && err.message.includes('Tipo de archivo no permitido')) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
}

module.exports = { handleMulterError };
