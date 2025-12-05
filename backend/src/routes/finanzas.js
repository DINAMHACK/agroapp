/**
 * Rutas de Gestión Financiera
 * 
 * Este módulo maneja las transacciones financieras del sistema:
 * - Registrar ingresos y egresos
 * - Consultar historial de transacciones
 * 
 * Todas las rutas requieren autenticación JWT
 */

import express from 'express';
import auth from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { finanzaSchema } from '../schemas/generalSchemas.js';
import * as managementService from '../services/managementService.js';

const router = express.Router();

/**
 * POST /api/finanzas
 * Registrar una nueva transacción financiera (ingreso o egreso)
 * 
 * Requiere autenticación
 * Body: { tipo, monto, concepto, fecha, categoria }
 */
router.post('/', auth, validate(finanzaSchema), async (req, res, next) => {
    try {
        const record = await managementService.createFinanceRecord(req.body);
        res.status(201).json({ message: 'Transacción registrada exitosamente', data: record });
    } catch (e) {
        next(e);
    }
});

/**
 * GET /api/finanzas
 * Obtener el historial completo de transacciones financieras
 * 
 * Requiere autenticación
 * Retorna: Array de transacciones (ingresos y egresos)
 */
router.get('/', auth, async (req, res, next) => {
    try {
        const records = await managementService.getFinanceRecords();
        res.json(records);
    } catch (e) {
        next(e);
    }
});

export default router;
