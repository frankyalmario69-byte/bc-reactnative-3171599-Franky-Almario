// ============================================
// TYPES — Semana 02 | Dominio: Courier / Mensajería
// ============================================

export type PackageStatus = 'pendiente' | 'en_ruta' | 'entregado' | 'retornado';

export interface Item {
  id: string;
  name: string;
  trackingNumber: string;
  status: PackageStatus;
  customer: string;
  destination: string;
  driver: string;
  weightKg: number;
  estimatedDelivery: string;
}
