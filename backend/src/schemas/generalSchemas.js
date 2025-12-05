import { z } from 'zod';

export const insumoSchema = z.object({
    nombre_insumo: z.string().min(1, 'Nombre de insumo requerido'),
    tipo_insumo: z.string().optional(),
    unidad: z.string().optional(),
    cantidad: z.number().min(0, 'Cantidad debe ser positiva'),
    costo_unitario: z.number().min(0).optional(),
    movimiento: z.enum(['entrada', 'salida']),
    responsable: z.string().min(1, 'Responsable requerido'),
    fecha_movimiento: z.string().refine((d) => !isNaN(Date.parse(d)), 'Fecha inválida'),
    lote: z.string().optional(),
    cultivo: z.string().optional()
});

export const finanzaSchema = z.object({
    fecha: z.string().refine((d) => !isNaN(Date.parse(d)), 'Fecha inválida'),
    tipo: z.enum(['Ingreso', 'Egreso']),
    categoria: z.string().min(1, 'Categoría requerida'),
    subcategoria: z.string().optional(),
    descripcion: z.string().optional(),
    monto: z.number().min(0, 'Monto debe ser positivo'),
    medio_pago: z.string().optional(),
    responsable: z.string().min(1, 'Responsable requerido'),
    proyecto_cultivo: z.string().optional()
});

export const personalSchema = z.object({
    fecha: z.string().refine((d) => !isNaN(Date.parse(d)), 'Fecha inválida'),
    tarea: z.string().min(1, 'Tarea requerida'),
    responsable: z.string().min(1, 'Responsable requerido'),
    estado: z.enum(['Pendiente', 'En Progreso', 'Completado']).optional(),
    prioridad: z.enum(['Alta', 'Media', 'Baja']).optional(),
    horas_estimadas: z.number().min(0).optional(),
    horas_reales: z.number().min(0).optional(),
    observaciones: z.string().optional()
});
