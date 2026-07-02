// src/types/index.ts
// Tipos de datos del dominio: courier packages, routes, drivers y customers

export type PackageStatus = 'Pendiente' | 'En tránsito' | 'Entregado' | 'Cancelado';

export interface Package {
  id: number;
  reference: string;
  customerName: string;
  driverName: string;
  destination: string;
  routeName: string;
  status: PackageStatus;
  notes?: string;
}

export interface CreatePackagePayload {
  reference: string;
  customerName: string;
  driverName: string;
  destination: string;
  routeName: string;
  status: PackageStatus;
  notes?: string;
}

export interface UpdatePackagePayload extends CreatePackagePayload {
  id: number;
}
