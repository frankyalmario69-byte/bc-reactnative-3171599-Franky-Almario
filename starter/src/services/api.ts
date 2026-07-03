// src/services/api.ts
import axios from 'axios';
import type { Package } from '../types';
import { enrichPackage, trackingCodeFor } from '../data/courierData';

// JSONPlaceholder como backend de práctica
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

interface RawPost {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// La API de práctica solo devuelve texto lorem ipsum — se enriquece
// con datos de courier creíbles y deterministas a partir del id.
function toPackage(post: RawPost): Package {
  return { ...post, ...enrichPackage(post.id) };
}

export async function fetchItems(): Promise<Package[]> {
  const { data } = await api.get<RawPost[]>('/posts', { params: { _limit: 15 } });
  return data.map(toPackage);
}

export async function fetchItemById(id: number | string): Promise<Package> {
  const { data } = await api.get<RawPost>(`/posts/${id}`);
  return toPackage(data);
}

export async function createItem(
  payload: Omit<Package, 'id' | 'trackingCode'>,
): Promise<Package> {
  const { data } = await api.post<RawPost>('/posts', payload);
  return { ...payload, id: data.id, trackingCode: trackingCodeFor(data.id) };
}

export async function updateItem(
  id: number | string,
  payload: Partial<Omit<Package, 'id'>>,
): Promise<Package> {
  const { data } = await api.put<RawPost>(`/posts/${id}`, payload);
  return toPackage(data);
}
