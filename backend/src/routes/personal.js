import express from 'express';
import auth from '../middleware/auth.js';
import roles from '../middleware/roles.js';
import { validate } from '../middleware/validate.js';
import { personalSchema } from '../schemas/generalSchemas.js';
import * as managementService from '../services/managementService.js';

const router = express.Router();

router.post('/', auth, roles(['Administrador', 'Técnico']), validate(personalSchema), async (req, res, next) => {
    try {
        const task = await managementService.createPersonalTask(req.body);
        res.json(task);
    } catch (e) {
        next(e);
    }
});

router.get('/', auth, async (req, res, next) => {
    try {
        const tasks = await managementService.getPersonalTasks();
        res.json(tasks);
    } catch (e) {
        next(e);
    }
});

export default router;
