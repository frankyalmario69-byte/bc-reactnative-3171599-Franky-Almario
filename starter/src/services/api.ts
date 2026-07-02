// src/services/api.ts — Mock API local para el dominio de mensajería.

import type { CreatePackagePayload, Package, UpdatePackagePayload } from '../types';

const packages: Package[] = [
  {
    id: 1,
    reference: 'PKG-1001',
    customerName: 'María López',
    driverName: 'Diego Rojas',
    destination: 'Av. Brasil 123, Santiago',
    routeName: 'Ruta Norte',
    status: 'Pendiente',
    notes: 'Entregar antes de las 18:00.',
  },
  {
    id: 2,
    reference: 'PKG-1002',
    customerName: 'Carlos Mejía',
    driverName: 'Lucía Fuentes',
    destination: 'Calle Larga 456, Valparaíso',
    routeName: 'Ruta Costa',
    status: 'En tránsito',
    notes: 'Paquete frágil. No dejar en la entrada.',
  },
  {
    id: 3,
    reference: 'PKG-1003',
    customerName: 'Paula Díaz',
    driverName: 'Andrés Gómez',
    destination: 'Av. Las Condes 789, Las Condes',
    routeName: 'Ruta Oriente',
    status: 'Entregado',
    notes: 'Recibido por el portero del edificio.',
  },
];

let nextId = 4;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPackages(): Promise<Package[]> {
  await delay(250);
  return [...packages];
}

export async function fetchPackageById(id: number | string): Promise<Package> {
  await delay(200);
  const packageItem = packages.find((pkg) => pkg.id === Number(id));
  if (!packageItem) {
    throw new Error('Paquete no encontrado');
  }
  return packageItem;
}

export async function createPackage(payload: CreatePackagePayload): Promise<Package> {
  await delay(250);
  const newPackage: Package = { id: nextId++, ...payload };
  packages.push(newPackage);
  return newPackage;
}

export async function updatePackage(payload: UpdatePackagePayload): Promise<Package> {
  await delay(250);
  const index = packages.findIndex((pkg) => pkg.id === payload.id);
  if (index === -1) {
    throw new Error('Paquete no encontrado');
  }
  packages[index] = { ...packages[index], ...payload };
  return packages[index];
}
