/**
 * Rutas de Gestión de Personal
 * 
 * Este módulo maneja la administración del personal y sus tareas:
 * - Crear tareas para el personal
 * - Consultar tareas asignadas
 * 
 * Todas las rutas requieren autenticación JWT
 */

import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { personalSchema } from '../schemas/generalSchemas.js';
import * as managementService from '../services/managementService.js';

const router = express.Router();

/**
 * POST /api/personal
 * Crear una nueva tarea para el personal
 * 
 * Requiere rol: Administrador o Técnico
 * Body: { tarea, responsable, fecha, estado, prioridad }
 */
router.post('/', auth, roles(['Administrador', 'Técnico']), validate(personalSchema), async (req, res, next) => {
    try {
        const task = await managementService.createPersonalTask(req.body);
        res.status(201).json({ message: 'Tarea creada exitosamente', data: task });
    } catch (e) {
        next(e);
    }
});

/**
 * GET /api/personal
 * Obtener todas las tareas del personal
 * 
 * Requiere autenticación
 * Retorna: Array de tareas asignadas al personal
 */
router.get('/', auth, async (req, res, next) => {
    try {
        const tasks = await managementService.getPersonalTasks();
        res.json(tasks);
    } catch (e) {
        next(e);
    }
});

export default router;
