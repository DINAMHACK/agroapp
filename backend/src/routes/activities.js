import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { activitySchema } from '../schemas/activitySchema.js';
import * as activityService from '../services/activityService.js';

const router = express.Router();

// Crear nueva actividad
router.post('/', auth, roles(['Administrador', 'Técnico']), validate(activitySchema), async (req, res, next) => {
  try {
    const activity = await activityService.createActivity(req.body);
    res.json(activity);
  } catch (e) {
    next(e);
  }
});

// Obtener actividades
router.get('/', auth, async (req, res, next) => {
  try {
    const activities = await activityService.getActivities();
    res.json(activities);
  } catch (e) {
    next(e);
  }
});

export default router;
