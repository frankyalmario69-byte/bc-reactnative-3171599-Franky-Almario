# Proyecto Semana 03 — React Navigation 7

## Objetivo

Construir una app móvil con **navegación completa** usando React Navigation 7, aplicada al dominio de mensajería/courier. La app tiene Tab Navigator con dos pestañas, Stack Navigator anidado dentro de la pestaña principal para ir de lista a detalle, y tipado completo de parámetros.

---

## Dominio: Empresa de Mensajería / Courier

**Dominio asignado**: Mensajería / Courier — gestión de paquetes, rutas, conductores y clientes.

La app permite visualizar el catálogo de envíos activos, consultar el detalle de cada paquete (estado, origen, destino, conductor, ruta, peso, fecha estimada) y revisar los envíos marcados como prioritarios.

### Pantallas implementadas

| Pantalla | Descripción |
|---|---|
| **Paquetes (Home)** | Lista de paquetes con código de tracking, estado, cliente, ruta y conductor |
| **Detalle del paquete** | Ficha completa: estado, cliente, origen, destino, conductor, ruta, peso, entrega estimada |
| **Envíos Prioritarios** | Subconjunto de 3 paquetes destacados con el mismo diseño de tarjeta |

### Modelo de datos

```typescript
interface Item {
  id: string;
  name: string;              // Código de tracking (PKG-001, ...)
  description: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'failed';
  origin: string;
  destination: string;
  driver: string;
  route: string;
  customer: string;
  weight: number;            // kg
  estimatedDelivery: string; // YYYY-MM-DD
}
```

---

## Estructura del Proyecto

```
starter/
├── App.tsx                         ← NavigationContainer + SafeAreaProvider raíz
├── app.json                        ← configuración Expo
├── package.json                    ← dependencias exactas
├── tsconfig.json
└── src/
    ├── navigation/
    │   ├── RootNavigator.tsx       ← Tab Navigator + HomeStack anidado
    │   └── types.ts                ← RootTabParamList, HomeStackParamList
    ├── screens/
    │   ├── HomeScreen.tsx          ← lista de paquetes con FlatList y badges de estado
    │   ├── DetailScreen.tsx        ← ficha completa con todos los params del paquete
    │   └── FavoritesScreen.tsx     ← envíos prioritarios (3 paquetes destacados)
    ├── data/
    │   └── mockData.ts             ← 8 paquetes (ITEMS) + 3 favoritos (FAVORITES)
    ├── types/
    │   └── index.ts                ← interface Item (dominio courier)
    └── theme/
        └── index.ts                ← COLORS, TYPOGRAPHY, SPACING, RADIUS
```

---

## Implementación

### Navegación

- **Tab Navigator** (`@react-navigation/bottom-tabs`) con dos pestañas:
  - `Paquetes` — ícono `cube` / `cube-outline`
  - `Prioritarios` — ícono `star` / `star-outline`
- **Stack Navigator** (`@react-navigation/native-stack`) anidado en la pestaña Home:
  - `HomeList` → `HomeDetail` (con params tipados)
- El título del header en `HomeDetail` se genera dinámicamente desde `route.params.name`

### Estados de paquete

| Estado | Etiqueta | Color |
|---|---|---|
| `pending` | Pendiente | Amarillo |
| `in_transit` | En tránsito | Azul |
| `delivered` | Entregado | Verde |
| `failed` | Fallido | Rojo |

### Tipos de navegación

```typescript
// RootTabParamList — pestañas principales
type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

// HomeStackParamList — stack anidado en Home
type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    status: 'pending' | 'in_transit' | 'delivered' | 'failed';
    origin: string;
    destination: string;
    driver: string;
    route: string;
    customer: string;
    weight: number;
    estimatedDelivery: string;
  };
};
```

---

## Capturas de Pantalla

| Paquetes | Detalle | Prioritarios |
|---|---|---|
| _(agregar captura)_ | _(agregar captura)_ | _(agregar captura)_ |

---

## Requisitos Funcionales

1. **Tab Navigator** con dos pestañas: `Paquetes` y `Prioritarios`
2. **Stack anidado en Home**: navegar de lista (`HomeList`) a detalle (`HomeDetail`)
3. **Params tipados**: se pasan `id`, `name`, `status`, `origin`, `destination`, `driver`, `route`, `customer`, `weight` y `estimatedDelivery`
4. **Iconos en el Tab Bar** usando `@expo/vector-icons` — `cube`/`cube-outline` y `star`/`star-outline`
5. **Tipado completo** con `RootTabParamList` y `HomeStackParamList` (sin `any`)

---

## Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

Seleccionar simulador iOS (`i`) o Android (`a`) en el menú de Expo CLI.

---

## Entregables

1. App funcional en simulador iOS y/o Android con navegación Tab + Stack ✅
2. Código TypeScript sin errores, sin `any`, tipos de params correctos ✅
3. Datos y pantallas adaptados al dominio de mensajería/courier ✅
4. Capturas de pantalla de las 3 pantallas (Paquetes, Detalle, Prioritarios) — pendiente
5. Este README actualizado con descripción del dominio e implementación ✅

---

## Criterios de Evaluación

Ver [rubrica-evaluacion.md](../../rubrica-evaluacion.md) — sección **Producto (30%)**

### Penalizaciones Importantes

| Incumplimiento | Penalización |
|---|---|
| Params sin tipar (uso de `any` en tipos) | −5 pts |
| Copia de implementación de otro aprendiz | −15 pts |
| App no corre en simulador | −10 pts |
| Stack sin params al navegar al detalle | −5 pts |
