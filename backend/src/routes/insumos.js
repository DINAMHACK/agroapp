import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { insumoSchema } from '../schemas/generalSchemas.js';
import * as insumoService from '../services/insumoService.js';

const router = express.Router();

router.post('/', auth, roles(['Administrador', 'Técnico']), validate(insumoSchema), async (req, res, next) => {
  try {
    const result = await insumoService.registerMovement(req.body);
    res.json(result);
  } catch (e) {
    next(e);
  }
});

router.get('/stock', auth, async (req, res, next) => {
  try {
    const stock = await insumoService.getStock();
    res.json(stock);
  } catch (e) {
    next(e);
  }
});

export default router;
