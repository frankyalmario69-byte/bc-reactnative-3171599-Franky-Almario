# Proyecto Semana 07 — Persistencia Local

## 🎯 Objetivo

Agregar una **capa de persistencia completa** a la app de tu dominio asignado:

1. **MMKV** — preferencias del usuario (orden de lista, modo compacto, items por página)
2. **AsyncStorage** — caché offline de la lista de ítems (mostrar datos sin red)
3. **Expo SecureStore** — almacenar un dato sensible del dominio (token de sesión simulado o código de acceso)

## 📋 Mi Dominio Asignado

**Dominio**: 🚚 Empresa de mensajería / courier — paquetes, rutas, conductores y clientes.

Adapté la app para gestionar el ciclo de vida de un paquete: quién lo envía, de dónde
sale, a dónde va, qué conductor lo lleva y en qué estado se encuentra (pendiente,
en tránsito, entregado o cancelado). El objeto central del dominio es `Package`
(ver [src/types/index.ts](starter/src/types/index.ts)).

## 🗂️ Estructura del Starter

```
starter/
├── App.tsx                      # Entry point — QueryClient + Navigation
├── app.json                     # Config Expo
├── package.json                 # Dependencias
├── tsconfig.json
└── src/
    ├── storage/
    │   └── mmkv.ts              # ✅ Instancia MMKV global — YA IMPLEMENTADO
    ├── types/
    │   └── index.ts             # Package: trackingCode, origin, destination, driverName, customerName, status
    ├── data/
    │   └── courierData.ts       # Ciudades, conductores, clientes y contenidos de paquete (datos realistas)
    ├── theme/
    │   └── index.ts             # Colores, espaciado
    ├── services/
    │   └── api.ts               # Axios client — enriquece las respuestas con datos de courier
    ├── schemas/
    │   └── itemSchema.ts        # Zod schema con campos de paquete (origen, destino, conductor, cliente, estado)
    ├── components/
    │   └── FormField.tsx        # Componente reutilizable (de semana 06)
    ├── hooks/
    │   ├── useItems.ts          # TanStack Query + caché AsyncStorage — TODO
    │   └── usePreferences.ts   # MMKV hooks — TODO
    ├── navigation/
    │   ├── types.ts
    │   └── RootNavigator.tsx   # Paquetes / Crear paquete / Ajustes
    └── screens/
        ├── HomeScreen.tsx       # Lista de paquetes + banner offline — YA IMPLEMENTADO
        ├── CreateScreen.tsx     # Formulario de nuevo paquete — YA IMPLEMENTADO
        └── SettingsScreen.tsx   # Preferencias MMKV + SecureStore (token de API del courier) — TODO
```

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install

# Requiere build nativo (MMKV)
npx expo run:ios       # o
npx expo run:android
```

## ✅ Requisitos Funcionales

### 1. Hook `usePreferences` (MMKV)

- [ ] Exporto al menos 3 preferencias: `sortOrder` (orden por nombre de paquete), `compactMode` (menos info por fila), `itemsPerPage`
- [ ] Uso `useMMKVString` / `useMMKVBoolean` / `useMMKVNumber` (reactivos)
- [ ] Las preferencias persisten sin `async/await` y sin reiniciar la app

### 2. Caché offline en `useItems` (AsyncStorage)

- [ ] Guardo los paquetes en caché cuando hay red exitosa
- [ ] Cargo desde caché cuando la llamada de red falla (por ejemplo, el conductor sin señal en ruta)
- [ ] `HomeScreen` muestra un banner "⚠️ Sin red — mostrando datos guardados localmente" cuando se usa caché

### 3. `SettingsScreen` (MMKV + SecureStore)

- [ ] Muestro switches/pickers para cada preferencia de `usePreferences`
- [ ] Persisto los cambios en tiempo real (sin botón de "Guardar")
- [ ] Incluyo sección "Seguridad": botón para guardar/leer el **token de API del courier** con SecureStore
- [ ] El token NO aparece en texto plano en pantalla (solo una versión enmascarada)

### 4. `HomeScreen` actualizado

- [ ] Aplico `sortOrder` de `usePreferences` para ordenar la lista de paquetes
- [ ] Aplico `compactMode` para ocultar cliente/conductor en modo compacto
- [ ] Muestro paquetes cacheados con banner visible cuando estoy offline

## 💡 Mi Adaptación de Dominio

| Concepto genérico | Mi equivalente (courier) |
|---|---|
| Ítem | `Package` — paquete con código de rastreo (`PKG-#####`) |
| Preferencias MMKV | Orden por nombre/estado, modo compacto, paquetes por página |
| Dato SecureStore | Token de API del courier (`courier_api_token`) |
| Campos del formulario | Contenido, notas, origen, destino, conductor, cliente, estado |
| Estados del paquete | Pendiente · En tránsito · Entregado · Cancelado |

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android (requiere build nativo)
2. `usePreferences.ts` completado con mínimo 3 preferencias MMKV
3. `useItems.ts` con caché AsyncStorage y fallback offline
4. `SettingsScreen.tsx` completado con MMKV + SecureStore
5. README actualizado con la descripción de mi dominio e implementación

## 📊 Criterios de Evaluación

Ver [rubrica-evaluacion.md](../rubrica-evaluacion.md)
