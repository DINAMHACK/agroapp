import express from 'express';
import auth from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { finanzaSchema } from '../schemas/generalSchemas.js';
import * as managementService from '../services/managementService.js';

const router = express.Router();

router.post('/', auth, validate(finanzaSchema), async (req, res, next) => {
    try {
        const record = await managementService.createFinanceRecord(req.body);
        res.json(record);
    } catch (e) {
        next(e);
    }
});

router.get('/', auth, async (req, res, next) => {
    try {
        const records = await managementService.getFinanceRecords();
        res.json(records);
    } catch (e) {
        next(e);
    }
});

export default router;
