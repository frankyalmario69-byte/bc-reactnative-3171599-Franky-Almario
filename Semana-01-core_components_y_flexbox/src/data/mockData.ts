// ============================================================
// MOCK DATA — src/data/mockData.ts
// ============================================================
// Dominio: Empresa de Mensajería / Courier
// Aprendiz: Franky Almario
// ============================================================

import { DomainCard } from '../types';

const BADGE_COLORS = {
  package:  '#1f6feb',   // Azul    — Paquetes
  route:    '#238636',   // Verde   — Rutas
  driver:   '#8957e5',   // Púrpura — Conductores
  customer: '#d29922',   // Naranja — Clientes
};

export const MOCK_ITEMS: DomainCard[] = [

  // ---- PAQUETES ----
  {
    id: 'pkg-1',
    name: 'PKG-20260001',
    subtitle: '📍 Calle 72 #10-34, Bogotá · 2.5 kg',
    detail: '✅ Entregado el 03/05/2026 — Destinatario: Laura Gómez',
    badge: '📦 Paquete',
    badgeColor: BADGE_COLORS.package,
    imageUri: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80',
    category: 'package',
  },
  {
    id: 'pkg-2',
    name: 'PKG-20260002',
    subtitle: '📍 Av. El Dorado #68-95, Bogotá · 5.1 kg',
    detail: '🚚 En camino — Destinatario: Andrés Ruiz',
    badge: '📦 Paquete',
    badgeColor: BADGE_COLORS.package,
    imageUri: 'https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?w=600&q=80',
    category: 'package',
  },

  // ---- RUTAS ----
  {
    id: 'route-1',
    name: 'RT-NORTE-01',
    subtitle: 'Zona Norte · 12 paradas · 8 completadas',
    detail: '🚴 Conductor: Pedro Castillo — En progreso',
    badge: '🗺️ Ruta',
    badgeColor: BADGE_COLORS.route,
    imageUri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80',
    category: 'route',
  },
  {
    id: 'route-2',
    name: 'RT-SUR-03',
    subtitle: 'Zona Sur · 9 paradas · 9 completadas',
    detail: '✅ Completada — Conductor: Diana Mora',
    badge: '🗺️ Ruta',
    badgeColor: BADGE_COLORS.route,
    imageUri: 'https://images.unsplash.com/photo-1508026664010-25f6b5e9a7fb?w=600&q=80',
    category: 'route',
  },

  // ---- CONDUCTORES ----
  {
    id: 'driver-1',
    name: 'Pedro Castillo',
    subtitle: 'CC 1.050.234.567 · Moto Honda CB190',
    detail: '📱 311-456-7890 · 🟢 Activo en ruta RT-NORTE-01',
    badge: '🚴 Conductor',
    badgeColor: BADGE_COLORS.driver,
    imageUri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    category: 'driver',
  },
  {
    id: 'driver-2',
    name: 'Diana Mora',
    subtitle: 'CC 1.075.890.123 · Bicicleta eléctrica',
    detail: '📱 320-987-6543 · ⚪ Disponible',
    badge: '🚴 Conductor',
    badgeColor: BADGE_COLORS.driver,
    imageUri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
    category: 'driver',
  },

  // ---- CLIENTES ----
  {
    id: 'customer-1',
    name: 'Laura Gómez',
    subtitle: '📧 laura.gomez@email.com · 18 envíos',
    detail: '📍 Calle 72 #10-34, Bogotá · 📱 300-111-2233',
    badge: '👤 Cliente',
    badgeColor: BADGE_COLORS.customer,
    imageUri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80',
    category: 'customer',
  },
  {
    id: 'customer-2',
    name: 'Andrés Ruiz',
    subtitle: '📧 andres.ruiz@email.com · 7 envíos',
    detail: '📍 Av. El Dorado #68-95, Bogotá · 📱 315-444-5566',
    badge: '👤 Cliente',
    badgeColor: BADGE_COLORS.customer,
    imageUri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
    category: 'customer',
  },
];
