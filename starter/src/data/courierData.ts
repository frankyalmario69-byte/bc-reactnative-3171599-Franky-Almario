// src/data/courierData.ts
// Datos semilla realistas para enriquecer los paquetes que llegan
// de la API de práctica (que solo devuelve texto lorem ipsum).

export const CITIES = [
  'Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla', 'Querétaro',
  'León', 'Mérida', 'Tijuana', 'Toluca', 'Cancún',
] as const;

export const DRIVERS = [
  'Carlos Mendoza', 'Ana Ruiz', 'Jorge Salinas', 'Lucía Fernández',
  'Miguel Torres', 'Paola Vargas', 'Ricardo Núñez', 'Daniela Castro',
] as const;

export const CUSTOMERS = [
  'Farmacia San Rafael', 'Distribuidora Hidalgo', 'Papelería Central',
  'Refaccionaria López', 'Boutique Marín', 'Ferretería El Tornillo',
  'Panadería Del Valle', 'Óptica Visión Clara', 'Taller Mecánico Ríos',
  'Librería Alameda', 'Consultorio Dental Sonrisas', 'Tienda Deportiva Cumbre',
  'Veterinaria Patitas', 'Floristería Aurora', 'Zapatería El Paso',
] as const;

export const PACKAGE_CONTENTS = [
  'Documentos legales', 'Repuestos electrónicos', 'Medicamentos',
  'Material de oficina', 'Ropa y calzado', 'Equipo de cómputo',
  'Piezas automotrices', 'Productos de limpieza', 'Insumos médicos',
  'Herramientas', 'Libros y material educativo', 'Muestras comerciales',
] as const;

export const STATUSES = ['pendiente', 'en_transito', 'entregado', 'cancelado'] as const;
export type PackageStatus = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<PackageStatus, string> = {
  pendiente: 'Pendiente',
  en_transito: 'En tránsito',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

function pick<T>(list: readonly T[], seed: number): T {
  return list[seed % list.length];
}

export function trackingCodeFor(id: number): string {
  return `PKG-${String(10000 + id).slice(-5)}`;
}

interface EnrichedFields {
  trackingCode: string;
  title: string;
  body: string;
  origin: string;
  destination: string;
  driverName: string;
  customerName: string;
  status: PackageStatus;
}

// Deriva datos de courier creíbles y estables a partir del id del post.
export function enrichPackage(id: number): EnrichedFields {
  const origin = pick(CITIES, id);
  let destination = pick(CITIES, id + 3);
  if (destination === origin) destination = pick(CITIES, id + 4);

  const content = pick(PACKAGE_CONTENTS, id);

  return {
    trackingCode: trackingCodeFor(id),
    title: content,
    body: `Envío de ${content.toLowerCase()} desde ${origin} hacia ${destination}.`,
    origin,
    destination,
    driverName: pick(DRIVERS, id),
    customerName: pick(CUSTOMERS, id),
    status: pick(STATUSES, id),
  };
}
