// src/hooks/useItems.ts
// Custom hooks para CRUD de paquetes courier usando TanStack Query.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  createPackage,
  fetchPackageById,
  fetchPackages,
  updatePackage,
} from '../services/api';
import type {
  CreatePackagePayload,
  Package,
  UpdatePackagePayload,
} from '../types';

export const PACKAGES_QUERY_KEY = ['packages'] as const;

// ─────────────────────────────────────────
// READ — lista de paquetes
// ─────────────────────────────────────────

export function usePackages() {
  return useQuery<Package[]>({
    queryKey: PACKAGES_QUERY_KEY,
    queryFn: fetchPackages,
  });
}

// ─────────────────────────────────────────
// READ — paquete individual (para formulario Edit)
// ─────────────────────────────────────────

export function usePackageById(id: number | string) {
  return useQuery<Package>({
    queryKey: [...PACKAGES_QUERY_KEY, id],
    queryFn: () => fetchPackageById(id),
    enabled: !!id,
  });
}

// ─────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────

export function useCreatePackage() {
  const queryClient = useQueryClient();
  return useMutation<Package, Error, CreatePackagePayload>({
    mutationFn: createPackage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PACKAGES_QUERY_KEY });
    },
  });
}

// ─────────────────────────────────────────
// UPDATE — para el formulario Edit
// ─────────────────────────────────────────

export function useUpdatePackage() {
  const queryClient = useQueryClient();
  return useMutation<Package, Error, UpdatePackagePayload>({
    mutationFn: updatePackage,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: PACKAGES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...PACKAGES_QUERY_KEY, variables.id] });
    },
  });
}
