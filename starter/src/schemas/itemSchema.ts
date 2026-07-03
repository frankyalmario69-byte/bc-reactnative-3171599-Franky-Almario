// src/schemas/itemSchema.ts
// Schema Zod para validar el formulario de creación de paquetes.

import { z } from 'zod';
import { STATUSES } from '../data/courierData';

export const itemSchema = z.object({
  title: z
    .string({ required_error: 'El contenido es requerido' })
    .min(1, 'El contenido no puede estar vacío')
    .max(80, 'Máximo 80 caracteres'),
  body: z
    .string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
    .or(z.literal('')),
  origin: z
    .string({ required_error: 'El origen es requerido' })
    .min(1, 'El origen no puede estar vacío'),
  destination: z
    .string({ required_error: 'El destino es requerido' })
    .min(1, 'El destino no puede estar vacío'),
  driverName: z
    .string({ required_error: 'El conductor es requerido' })
    .min(1, 'El conductor no puede estar vacío'),
  customerName: z
    .string({ required_error: 'El cliente es requerido' })
    .min(1, 'El cliente no puede estar vacío'),
  status: z.enum(STATUSES),
});

// El tipo se infiere del schema — no duplicar con interface manual
export type ItemFormData = z.infer<typeof itemSchema>;
