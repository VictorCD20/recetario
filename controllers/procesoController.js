const Proceso = require('../models/proceso');

const createProceso = async (req, res) => {
    try {
        const proceso = await Proceso.create(req.body);
        res.status(201).json({
            message: "Proceso created successfully",
            data: proceso
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating proceso",
            error: error.message
        });
    }
};

const getAllProcesos = async (req, res) => {
    try {
        const procesos = await Proceso.findAll();
        res.status(200).json({
            message: "Procesos retrieved successfully",
            data: procesos
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving procesos",
            error: error.message
        });
    }
};

const getProcesoById = async (req, res) => {
    try {
        const proceso = await Proceso.findByPk(req.params.id);
        if (proceso) {
            res.status(200).json({
                message: "Proceso retrieved successfully",
                data: proceso
            });
        } else {
            res.status(404).json({
                message: "Proceso not found"
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving proceso",
            error: error.message
        });
    }
};

const updateProceso = async (req, res) => {
    try {
        const [updated] = await Proceso.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            const updatedProceso = await Proceso.findByPk(req.params.id);
            res.status(200).json({
                message: "Proceso updated successfully",
                data: updatedProceso
            });
        } else {
            res.status(404).json({
                message: "Proceso not found"
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Error updating proceso",
            error: error.message
        });
    }
};

const deleteProceso = async (req, res) => {
    try {
        const deleted = await Proceso.destroy({
            where: { id: req.params.id }
        });
        if (deleted) {
            res.status(204).json({
                message: "Proceso deleted successfully"
            });
        } else {
            res.status(404).json({
                message: "Proceso not found"
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Error deleting proceso",
            error: error.message
        });
    }
};

module.exports = {
    createProceso,
    getAllProcesos,
    getProcesoById,
    updateProceso,
    deleteProceso
};