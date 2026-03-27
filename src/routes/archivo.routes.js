const { Router } = require('express');
const upload = require('../config/multer.config');
const { subir, obtener, eliminar, info } = require('../controllers/archivo.controller');
const { handleMulterError } = require('../middleware/validate.middleware');

const router = Router();

router.post('/', upload.single('archivo'), handleMulterError, subir);
router.get('/:filename', obtener);
router.get('/:filename/info', info);
router.delete('/:filename', eliminar);

module.exports = router;
