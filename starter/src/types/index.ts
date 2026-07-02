// src/types/index.ts
// Interface principal del dominio: Empresa de mensajería (Courier).

export type PackageStatus = 'pendiente' | 'en_ruta' | 'entregado';

export interface Item {
  id: string;
  name: string;
  description: string;
  sender: string;
  recipient: string;
  destination: string;
  driver: string;
  weight: number;
  status: PackageStatus;
}
