import { z } from 'zod';

const insumoSchema = z.object({
    nombre_insumo: z.string().optional(),
    nombre: z.string().optional(),
    cantidad: z.number().optional(),
    cantidad_usada: z.number().optional(),
    costo_unitario: z.number().optional()
});

export const activitySchema = z.object({
    fecha: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Fecha inválida",
    }),
    lote: z.string().min(1, 'El lote es requerido'),
    cultivo: z.string().min(1, 'El cultivo es requerido'),
    actividad: z.string().min(1, 'La actividad es requerida'),
    responsable: z.string().min(1, 'El responsable es requerido'),
    horas_trabajadas: z.number().min(0, 'Las horas trabajadas deben ser positivas'),
    insumos_usados: z.array(insumoSchema).optional(),
    costo_estimado: z.number().min(0).optional(),
    observaciones: z.string().optional()
});
