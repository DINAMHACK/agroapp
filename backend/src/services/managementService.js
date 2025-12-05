import db from '../models/db.js';

// Finanzas Service
export const createFinanceRecord = async (data) => {
    const { fecha, tipo, categoria, subcategoria, descripcion, monto, medio_pago, responsable, proyecto_cultivo } = data;
    const q = `INSERT INTO finanzas (fecha,tipo,categoria,subcategoria,descripcion,monto,medio_pago,responsable,proyecto_cultivo) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`;
    const r = await db.query(q, [fecha, tipo, categoria, subcategoria, descripcion, monto, medio_pago, responsable, proyecto_cultivo]);
    return r.rows[0];
};

export const getFinanceRecords = async () => {
    const r = await db.query('SELECT * FROM finanzas ORDER BY fecha DESC LIMIT 500');
    return r.rows;
};

// Personal Service
export const createPersonalTask = async (data) => {
    const { fecha, tarea, responsable, estado, prioridad, horas_estimadas, horas_reales, observaciones } = data;
    const q = `INSERT INTO personal_tareas (fecha,tarea,responsable,estado,prioridad,horas_estimadas,horas_reales,observaciones) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`;
    const r = await db.query(q, [fecha, tarea, responsable, estado, prioridad, horas_estimadas, horas_reales, observaciones]);
    return r.rows[0];
};

export const getPersonalTasks = async () => {
    const r = await db.query('SELECT * FROM personal_tareas ORDER BY fecha DESC LIMIT 500');
    return r.rows;
};
