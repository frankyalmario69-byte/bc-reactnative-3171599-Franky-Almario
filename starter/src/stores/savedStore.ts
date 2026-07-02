// src/stores/savedStore.ts
// Store Zustand para gestionar los paquetes en seguimiento ("rastreo").
// Dominio: Empresa de mensajería (Courier).

import { create } from 'zustand';
import type { Item } from '../types';

interface TrackingStore {
  // Lista de paquetes en seguimiento
  items: Item[];

  // Agrega un paquete al seguimiento (sin duplicados)
  addItem: (item: Item) => void;

  // Quita un paquete del seguimiento por id
  removeItem: (id: string) => void;

  // Vacía todo el seguimiento
  clearAll: () => void;

  // Devuelve true si el paquete con ese id está en seguimiento
  isItemSaved: (id: string) => boolean;
}

export const useSavedStore = create<TrackingStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    const alreadySaved = get().items.some((i) => i.id === item.id);
    if (alreadySaved) return;
    set((state) => ({ items: [...state.items, item] }));
  },

  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
  },

  clearAll: () => {
    set({ items: [] });
  },

  isItemSaved: (id) => {
    return get().items.some((i) => i.id === id);
  },
}));
