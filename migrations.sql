-- Schema de base de datos PostgreSQL para AgroApp
-- Creé estas tablas para gestionar toda la información del sistema
CREATE TABLE IF NOT EXISTS users ( id SERIAL PRIMARY KEY, username VARCHAR(100) UNIQUE NOT NULL, password VARCHAR(200) NOT NULL, role VARCHAR(50) NOT NULL DEFAULT 'Peon' );
CREATE TABLE IF NOT EXISTS actividades ( id_actividad SERIAL PRIMARY KEY, fecha DATE, lote VARCHAR(100), cultivo VARCHAR(100), actividad VARCHAR(100), responsable VARCHAR(100), horas_trabajadas NUMERIC, insumos_usados JSONB, costo_estimado NUMERIC, observaciones TEXT );
CREATE TABLE IF NOT EXISTS insumos_movimientos ( id SERIAL PRIMARY KEY, nombre_insumo VARCHAR(200), tipo_insumo VARCHAR(100), unidad VARCHAR(50), cantidad NUMERIC, costo_unitario NUMERIC, tipo_movimiento VARCHAR(20), responsable VARCHAR(100), fecha_movimiento DATE, lote VARCHAR(100), cultivo VARCHAR(100) );
CREATE TABLE IF NOT EXISTS insumos_stock ( id SERIAL PRIMARY KEY, nombre_insumo VARCHAR(200) UNIQUE, tipo_insumo VARCHAR(100), unidad VARCHAR(50), stock_actual NUMERIC, costo_unitario NUMERIC );
CREATE TABLE IF NOT EXISTS finanzas ( id_movimiento SERIAL PRIMARY KEY, fecha DATE, tipo VARCHAR(20), categoria VARCHAR(100), subcategoria VARCHAR(100), descripcion TEXT, monto NUMERIC, medio_pago VARCHAR(50), responsable VARCHAR(100), proyecto_cultivo VARCHAR(100) );
CREATE TABLE IF NOT EXISTS personal_tareas ( id_tarea SERIAL PRIMARY KEY, fecha DATE, tarea VARCHAR(200), responsable VARCHAR(100), estado VARCHAR(50), prioridad VARCHAR(50), horas_estimadas NUMERIC, horas_reales NUMERIC, observaciones TEXT );
