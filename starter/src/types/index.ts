// src/types/index.ts
// Tipos globales del proyecto — dominio: courier / mensajería.

import type { PackageStatus } from '../data/courierData';

export interface Package {
  id: number;
  trackingCode: string;
  title: string;
  body: string;
  origin: string;
  destination: string;
  driverName: string;
  customerName: string;
  status: PackageStatus;
  userId: number;
}

// Tipo para el estado offline de la lista
export interface PackagesWithSource {
  items: Package[];
  source: 'network' | 'cache';
}
