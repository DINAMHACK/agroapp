import express from 'express';
import auth from '../middleware/auth.js';
import * as alertService from '../services/alertService.js';

const router = express.Router();

router.get('/low-stock', auth, async (req, res, next) => {
    try {
        const threshold = Number(req.query.threshold || 10);
        const alerts = await alertService.getLowStockAlerts(threshold);
        res.json(alerts);
    } catch (e) {
        next(e);
    }
});

export default router;
