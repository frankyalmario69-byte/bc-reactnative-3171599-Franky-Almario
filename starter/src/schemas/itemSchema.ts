// src/schemas/itemSchema.ts
// Schema Zod para el formulario de paquete courier.

import { z } from 'zod';

export const packageSchema = z.object({
  reference: z
    .string()
    .min(1, 'La referencia es requerida')
    .max(80, 'Máx. 80 caracteres'),

  customerName: z
    .string()
    .min(1, 'El nombre del cliente es requerido')
    .max(60, 'Máx. 60 caracteres'),

  driverName: z
    .string()
    .min(1, 'El nombre del conductor es requerido')
    .max(60, 'Máx. 60 caracteres'),

  destination: z
    .string()
    .min(1, 'La dirección de destino es requerida')
    .max(120, 'Máx. 120 caracteres'),

  routeName: z
    .string()
    .min(1, 'La ruta es requerida')
    .max(80, 'Máx. 80 caracteres'),

  status: z.enum(['Pendiente', 'En tránsito', 'Entregado', 'Cancelado']),

  notes: z
    .string()
    .max(500, 'Máx. 500 caracteres')
    .optional()
    .or(z.literal('')),
});

export type PackageFormData = z.infer<typeof packageSchema>;
