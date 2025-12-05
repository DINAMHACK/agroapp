/**
 * Rutas de Actividades Agrícolas
 * 
 * Este módulo maneja todas las operaciones relacionadas con actividades agrícolas:
 * - Crear nuevas actividades
 * - Listar actividades existentes
 * 
 * Todas las rutas requieren autenticación JWT
 */

import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { activitySchema } from '../schemas/activitySchema.js';
import * as activityService from '../services/activityService.js';

const router = express.Router();

/**
 * POST /api/activities
 * Crear una nueva actividad agrícola
 * 
 * Requiere rol: Administrador o Técnico
 * Body: { tipo, fecha, descripcion, personalId }
 */
router.post('/', auth, roles(['Administrador', 'Técnico']), validate(activitySchema), async (req, res, next) => {
  try {
    const activity = await activityService.createActivity(req.body);
    res.status(201).json({ message: 'Actividad creada exitosamente', data: activity });
  } catch (e) {
    next(e);
  }
});

/**
 * GET /api/activities
 * Obtener todas las actividades agrícolas
 * 
 * Requiere autenticación
 * Retorna: Array de actividades
 */
router.get('/', auth, async (req, res, next) => {
  try {
    const activities = await activityService.getActivities();
    res.json(activities);
  } catch (e) {
    next(e);
  }
});

export default router;
