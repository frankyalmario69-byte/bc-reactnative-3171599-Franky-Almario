// src/types/index.ts
// Dominio: Empresa de mensajería (Courier) — paquetes, rutas, conductores, clientes.

export type PackageStatus = 'pending' | 'in_transit' | 'delivered' | 'cancelled';

export interface Item {
  id: string | number;
  trackingCode: string;
  recipient: string;
  destination: string;
  status: PackageStatus;
  driver?: string;
}

// ============================================================
// PAYLOAD DE CREACIÓN
// ============================================================
// Lo que se envía en el POST para crear un nuevo paquete.

export type CreateItemPayload = Omit<Item, 'id'>;
