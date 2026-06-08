import axios from 'axios';
import type { ItemResponse, LOVResponse, AttributeUpdate, UpdateResponse } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://100.99.210.110:8100';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fetch item data from Teamcenter
export async function fetchItem(itemId: string): Promise<ItemResponse> {
  const response = await api.get<ItemResponse>(`/items/${itemId}`);
  return response.data;
}

// Fetch LOV values
export async function fetchLOV(lovName: string): Promise<LOVResponse> {
  const response = await api.get<LOVResponse>(`/lookups/${lovName}`);
  return response.data;
}

// Update item attributes
export async function updateAttributes(update: AttributeUpdate): Promise<UpdateResponse> {
  const response = await api.post<UpdateResponse>(
    `/items/${update.itemId}/attributes`,
    { attributes: update.attributes }
  );
  return response.data;
}

// Health check
export async function healthCheck(): Promise<{ status: string }> {
  const response = await api.get<{ status: string }>('/health');
  return response.data;
}

export default api;