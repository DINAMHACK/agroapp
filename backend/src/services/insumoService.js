import db from '../models/db.js';

export const registerMovement = async (data) => {
    const { nombre_insumo, tipo_insumo, unidad, cantidad, costo_unitario, movimiento, responsable, fecha_movimiento, lote, cultivo } = data;
    const client = await db.pool.connect();

    try {
        await client.query('BEGIN');

        // Registrar movimiento
        await client.query(
            `INSERT INTO insumos_movimientos (nombre_insumo,tipo_insumo,unidad,cantidad,costo_unitario,tipo_movimiento,responsable,fecha_movimiento,lote,cultivo) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
            [nombre_insumo, tipo_insumo, unidad, cantidad, costo_unitario, movimiento, responsable, fecha_movimiento, lote, cultivo]
        );

        // Calcular delta para stock
        const delta = movimiento === 'salida' ? -Math.abs(Number(cantidad)) : Number(cantidad);

        // Actualizar stock
        await client.query(
            `INSERT INTO insumos_stock (nombre_insumo,tipo_insumo,unidad,stock_actual,costo_unitario) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (nombre_insumo) DO UPDATE SET stock_actual = insumos_stock.stock_actual + EXCLUDED.stock_actual, costo_unitario = COALESCE(EXCLUDED.costo_unitario, insumos_stock.costo_unitario)`,
            [nombre_insumo, tipo_insumo, unidad, delta, costo_unitario]
        );

        await client.query('COMMIT');
        return { ok: true };

    } catch (e) {
        await client.query('ROLLBACK');
        throw e;
    } finally {
        client.release();
    }
};

export const getStock = async () => {
    const r = await db.query('SELECT * FROM insumos_stock ORDER BY nombre_insumo');
    return r.rows;
};
