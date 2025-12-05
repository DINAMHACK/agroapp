import db from '../models/db.js';

export const getLowStockAlerts = async (threshold) => {
    const r = await db.query('SELECT * FROM insumos_stock WHERE stock_actual <= $1 ORDER BY stock_actual ASC', [threshold]);
    return r.rows;
};
