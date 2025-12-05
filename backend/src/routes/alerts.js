/**
 * Rutas de Alertas del Sistema
 * 
 * Este módulo maneja las alertas y notificaciones:
 * - Alertas de stock bajo
 * - Otras notificaciones del sistema
 * 
 * Todas las rutas requieren autenticación JWT
 */

import express from 'express';
import auth from '../middleware/auth.js';
import * as alertService from '../services/alertService.js';

const router = express.Router();

/**
 * GET /api/alerts
 * Obtener todas las alertas activas del sistema
 * 
 * Requiere autenticación
 * Retorna: Array de alertas (stock bajo, tareas pendientes, etc.)
 */
router.get('/', auth, async (req, res, next) => {
    try {
        const alerts = await alertService.getAlerts();
        res.json(alerts);
    } catch (e) {
        next(e);
    }
});

export default router;
