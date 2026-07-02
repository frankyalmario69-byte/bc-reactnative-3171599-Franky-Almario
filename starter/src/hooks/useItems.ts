// src/hooks/useItems.ts
// Custom hooks del dominio Courier: listar, ver detalle y crear paquetes.
// Usamos JSONPlaceholder (/posts) como proxy de API real y mapeamos
// cada post a un paquete de mensajería.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateItemPayload, Item, PackageStatus } from '../types';

export const ITEMS_QUERY_KEY = ['packages'] as const;

const STATUSES: PackageStatus[] = ['pending', 'in_transit', 'delivered', 'cancelled'];

// JSONPlaceholder solo trae texto lorem-ipsum en title/body, así que para los
// paquetes de ejemplo (la lista inicial) usamos nombres y direcciones
// realistas del dominio, elegidos de forma determinista según el id del post.
const RECIPIENTS = [
  'Juan Pérez',
  'María Gómez',
  'Carlos Rodríguez',
  'Ana Martínez',
  'Luis Fernández',
  'Sofía Torres',
  'Diego Ramírez',
  'Valentina Castro',
  'Andrés Morales',
  'Camila Vargas',
];

const DESTINATIONS = [
  'Av. Siempre Viva 742, Bogotá',
  'Calle 10 #45-12, Medellín',
  'Carrera 7 #23-50, Cali',
  'Av. El Dorado 68B-40, Bogotá',
  'Calle 72 #10-34, Barranquilla',
  'Diagonal 25 #15-20, Bucaramanga',
  'Av. Boyacá 12-05, Bogotá',
  'Calle 33 #8-15, Cartagena',
  'Carrera 15 #90-21, Bogotá',
  'Av. Circunvalar 5-60, Pereira',
];

interface JsonPlaceholderPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

function mapPostToPackage(post: JsonPlaceholderPost): Item {
  return {
    id: post.id,
    trackingCode: `PKG-${String(post.id).padStart(4, '0')}`,
    recipient: RECIPIENTS[post.id % RECIPIENTS.length],
    destination: DESTINATIONS[post.id % DESTINATIONS.length],
    status: STATUSES[post.id % STATUSES.length],
    driver: `Conductor #${post.userId}`,
  };
}

// ============================================================
// useItems — lista de paquetes
// ============================================================
export function useItems() {
  return useQuery<Item[]>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<JsonPlaceholderPost[]>('/posts?_limit=15');
      return data.map(mapPostToPackage);
    },
  });
}

// ============================================================
// useItemById — detalle de un paquete
// ============================================================
export function useItemById(id: string | number) {
  return useQuery<Item>({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<JsonPlaceholderPost>(`/posts/${id}`);
      return mapPostToPackage(data);
    },
    enabled: !!id,
  });
}

// ============================================================
// useCreateItem — registrar un nuevo paquete
// ============================================================
export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation<Item, Error, CreateItemPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<JsonPlaceholderPost>('/posts', {
        title: payload.recipient,
        body: payload.destination,
        userId: 1,
      });
      // Usamos los datos reales del formulario en vez del mapeo genérico,
      // ya que JSONPlaceholder solo hace eco del payload sin persistirlo.
      return {
        id: data.id,
        trackingCode: `PKG-${String(data.id).padStart(4, '0')}`,
        recipient: payload.recipient,
        destination: payload.destination,
        status: payload.status,
        driver: payload.driver,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create package:', error.message);
    },
  });
}

// ============================================================
// useDeleteItem — eliminar un paquete por ID
// ============================================================
export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}
