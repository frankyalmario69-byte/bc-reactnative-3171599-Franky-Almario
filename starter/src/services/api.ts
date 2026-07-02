// src/services/api.ts
// Instancia Axios centralizada para el proyecto Courier.

import axios from 'axios';

// ============================================================
// BASE URL
// ============================================================
// Usamos JSONPlaceholder como proxy de API real mientras se
// mapean los recursos /posts a paquetes de mensajería (ver useItems.ts).
// Para producción real, define EXPO_PUBLIC_API_URL en .env.local
const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://jsonplaceholder.typicode.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ============================================================
// INTERCEPTOR DE RESPUESTA — manejo global de errores
// ============================================================
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (__DEV__) {
      console.error('[API Error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  }
);
