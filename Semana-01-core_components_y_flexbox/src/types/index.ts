// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// Dominio: Empresa de Mensajería / Courier
// Aprendiz: Franky Almario
//
// Se definen las interfaces del dominio y un tipo unificado
// DomainCard para renderizar las tarjetas en la UI.
// ============================================================

// ---- PACKAGE (Paquete) ----
export interface Package {
  id: string;
  trackingCode: string;       // Código de rastreo, ej: "PKG-20260001"
  recipient: string;          // Nombre del destinatario
  address: string;            // Dirección de entrega
  weightKg: number;           // Peso en kilogramos
  status: 'pendiente' | 'en_camino' | 'entregado' | 'fallido';
  imageUri: string;
}

// ---- ROUTE (Ruta) ----
export interface Route {
  id: string;
  routeCode: string;          // Código de ruta, ej: "RT-NORTE-01"
  zone: string;               // Zona geográfica
  totalStops: number;         // Total de paradas
  completedStops: number;     // Paradas completadas
  driverName: string;         // Conductor asignado
  imageUri: string;
}

// ---- DRIVER (Conductor / Mensajero) ----
export interface Driver {
  id: string;
  firstName: string;          // Nombre
  lastName: string;           // Apellido
  document: string;           // Cédula
  phone: string;              // Teléfono
  vehicle: string;            // Tipo de vehículo, ej: "Moto", "Bicicleta"
  isActive: boolean;          // Si está activo en ruta
  imageUri: string;
}

// ---- CUSTOMER (Cliente) ----
export interface Customer {
  id: string;
  name: string;               // Nombre completo
  email: string;              // Correo electrónico
  phone: string;              // Teléfono
  address: string;            // Dirección principal
  totalOrders: number;        // Total de envíos realizados
  imageUri: string;
}

// ---- DOMAIN CARD (Tipo unificado para la UI) ----
// Este tipo permite renderizar cualquier recurso del dominio
// como una tarjeta visual en la pantalla principal.
export interface DomainCard {
  id: string;
  name: string;               // Título principal de la tarjeta
  subtitle: string;           // Subtítulo descriptivo
  detail: string;             // Información adicional
  badge: string;              // Etiqueta de categoría
  badgeColor: string;         // Color del badge
  imageUri: string;           // URL de la imagen
  category: 'package' | 'route' | 'driver' | 'customer';
}
