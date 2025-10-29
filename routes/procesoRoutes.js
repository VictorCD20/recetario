const express = require('express');
const router = express.Router();
const {
    createProceso,
    getAllProcesos,
    getProcesoById,
    updateProceso,
    deleteProceso
} = require('../controllers/procesoController');
const { validateProceso } = require('../validators/procesoValidator');

router.post('/', validateProceso, createProceso);
router.get('/', getAllProcesos);
router.get('/:id', getProcesoById);
router.put('/:id', validateProceso, updateProceso);
router.delete('/:id', deleteProceso);

module.exports = router;