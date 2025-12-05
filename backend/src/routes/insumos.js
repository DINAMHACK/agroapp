/**
 * Rutas de Gestión de Insumos
 * 
 * Este módulo maneja el inventario de insumos agrícolas:
 * - Registrar movimientos (entradas/salidas)
 * - Consultar stock actual
 * 
 * Todas las rutas requieren autenticación JWT
 */

import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { insumoSchema } from '../schemas/generalSchemas.js';
import * as insumoService from '../services/insumoService.js';

const router = express.Router();

/**
 * POST /api/insumos
 * Registrar un movimiento de insumo (entrada o salida)
 * 
 * Requiere rol: Administrador o Técnico
 * Body: { nombre, tipo, cantidad, unidad, notas }
 */
router.post('/', auth, roles(['Administrador', 'Técnico']), validate(insumoSchema), async (req, res, next) => {
  try {
    const result = await insumoService.registerMovement(req.body);
    res.status(201).json({ message: 'Movimiento registrado exitosamente', data: result });
  } catch (e) {
    next(e);
  }
});

/**
 * GET /api/insumos/stock
 * Obtener el stock actual de todos los insumos
 * 
 * Requiere autenticación
 * Retorna: Array con stock de cada insumo
 */
router.get('/stock', auth, async (req, res, next) => {
  try {
    const stock = await insumoService.getStock();
    res.json(stock);
  } catch (e) {
    next(e);
  }
});

export default router;
