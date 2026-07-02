# Proyecto Semana 06 — Formularios con React Hook Form + Zod

## 🎯 Objetivo

Implementé formularios Create y Edit con validación Zod aplicados a mi **dominio asignado**.

## 📋 Mi Dominio Asignado

**Dominio**: Empresa de mensajería (Courier) — paquetes, rutas, conductores, clientes.

Modelo `Package`: `{ id, reference, customerName, driverName, destination, routeName, status, notes }`, con `status` en `Pendiente | En tránsito | Entregado | Cancelado`.

## 🗂️ Estructura del Starter

```
starter/
├── App.tsx                          — QueryClientProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── navigation/
    │   ├── types.ts                 — RootStackParamList
    │   └── RootNavigator.tsx        — Stack: Home, Create, Edit
    ├── schemas/
    │   └── itemSchema.ts            — packageSchema (Zod) + PackageFormData
    ├── components/
    │   └── FormField.tsx            — Controller + TextInput + error
    ├── screens/
    │   ├── HomeScreen.tsx           — lista de paquetes con TanStack Query
    │   ├── CreateScreen.tsx         — formulario Create de paquete
    │   └── EditScreen.tsx           — formulario Edit con defaultValues
    ├── hooks/
    │   └── useItems.ts              — usePackages, useCreatePackage, useUpdatePackage
    ├── services/
    │   └── api.ts                   — mock API local de paquetes
    ├── types/
    │   └── index.ts                 — Package, CreatePackagePayload, UpdatePackagePayload
    └── theme/
        └── index.ts
```

## ✅ Requisitos Funcionales

1. **`FormField` genérico**: componente que encapsula `Controller` + `TextInput` + mensaje de error. Lo reutilicé en Create y Edit.  
2. **`CreateScreen`**: formulario de paquete, validación Zod, mutations con TanStack Query (`useCreatePackage`). Navega atrás en `onSuccess`.  
3. **`EditScreen`**: mismo formulario pero con `defaultValues` cargados desde `usePackageById`. Uso `reset()` en `useEffect` cuando llegan los datos.  
4. **Validación activa**: errores visibles bajo cada campo incorrecto al intentar enviar.  
5. **Estado de carga**: botón deshabilitado y spinner durante `isSubmitting`.

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android
2. Código adaptado a mi dominio (nombre de campos, validaciones coherentes)
3. `FormField` reutilizado en ambas pantallas

## 📊 Criterios de Evaluación

Ver [../../rubrica-evaluacion.md](../../rubrica-evaluacion.md)
