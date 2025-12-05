import db from '../models/db.js';

export const createActivity = async (data) => {
    const { fecha, lote, cultivo, actividad, responsable, horas_trabajadas, insumos_usados, costo_estimado, observaciones } = data;
    const client = await db.pool.connect();

    try {
        await client.query('BEGIN');

        // Insertar actividad
        const q = `INSERT INTO actividades (fecha,lote,cultivo,actividad,responsable,horas_trabajadas,insumos_usados,costo_estimado,observaciones) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`;
        const r = await client.query(q, [fecha, lote, cultivo, actividad, responsable, horas_trabajadas, JSON.stringify(insumos_usados || []), costo_estimado, observaciones]);

        // Procesar insumos
        if (insumos_usados && insumos_usados.length > 0) {
            for (const it of insumos_usados) {
                const nombre = it.nombre_insumo || it.nombre;
                const cantidad = Number(it.cantidad || it.cantidad_usada || 0);

                if (!nombre || !cantidad) continue;

                // Actualizar stock
                await client.query(
                    `INSERT INTO insumos_stock (nombre_insumo,tipo_insumo,unidad,stock_actual,costo_unitario) VALUES ($1,'','', $2, COALESCE($3,0)) ON CONFLICT (nombre_insumo) DO UPDATE SET stock_actual = insumos_stock.stock_actual + EXCLUDED.stock_actual`,
                    [nombre, -Math.abs(cantidad), it.costo_unitario || 0]
                );

                // Registrar movimiento
                await client.query(
                    `INSERT INTO insumos_movimientos (nombre_insumo,tipo_insumo,unidad,cantidad,costo_unitario,tipo_movimiento,responsable,fecha_movimiento,lote,cultivo) VALUES ($1,'','', $2, $3, 'salida', $4, $5, $6, $7)`,
                    [nombre, cantidad, it.costo_unitario || 0, responsable, fecha, lote, cultivo]
                );
            }
        }

        // Registrar finanzas si hay costo
        if (costo_estimado && Number(costo_estimado) > 0) {
            await client.query(
                `INSERT INTO finanzas (fecha,tipo,categoria,subcategoria,descripcion,monto,medio_pago,responsable,proyecto_cultivo) VALUES ($1,'Egreso','Operativo','Actividad','Costo actividad', $2, 'NA', $3, $4)`,
                [fecha, costo_estimado, responsable, cultivo]
            );
        }

        await client.query('COMMIT');
        return r.rows[0];

    } catch (e) {
        await client.query('ROLLBACK');
        throw e;
    } finally {
        client.release();
    }
};

export const getActivities = async () => {
    const r = await db.query('SELECT * FROM actividades ORDER BY fecha DESC LIMIT 500');
    return r.rows;
};
