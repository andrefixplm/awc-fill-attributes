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

/**
 * OData API Service for Teamcenter
 * 
 * Endpoints baseados na documentação Teamcenter REST/OData API:
 * - GET /odata/Items — buscar itens
 * - GET /odata/ItemRevisions — buscar revisões
 * - PATCH /odata/Items('uid') — atualizar item
 */

// Fetch item data using OData query
export async function fetchItem(itemId: string): Promise<ItemResponse> {
  // OData query para buscar item por item_id
  const response = await api.get<ItemResponse>(
    `/odata/Items`,
    {
      params: {
        '$filter': `item_id eq '${itemId}'`,
        '$select': 'item_id,object_string,object_desc,creation_date,item_type,revision_id',
        '$top': 1,
      }
    }
  );
  return response.data;
}

// Fetch item revision with full attributes
export async function fetchItemRevision(itemId: string, revisionId: string = 'A'): Promise<ItemResponse> {
  const response = await api.get<ItemResponse>(
    `/odata/ItemRevisions`,
    {
      params: {
        '$filter': `item_id eq '${itemId}' and revision_id eq '${revisionId}'`,
        '$select': '*',
        '$expand': 'owning_user',
        '$top': 1,
      }
    }
  );
  return response.data;
}

// Fetch LOV (List of Values) using saved query or direct query
export async function fetchLOV(lovName: string): Promise<LOVResponse> {
  // LOVs são implementadas via saved queries no Teamcenter
  // O endpoint depende da implementação do proxy API
  const response = await api.get<LOVResponse>(
    `/api/lookups/${lovName}`
  );
  return response.data;
}

// Alternative: fetch LOV using OData filter pattern
export async function fetchLOVAsOData(lovQuery: string): Promise<LOVResponse> {
  // Para LOVs simples, podemos usar queries OData
  // Exemplo: buscar statuses únicos de itens
  const response = await api.get<LOVResponse>(
    `/odata/Items`,
    {
      params: {
        '$filter': lovQuery,
        '$select': 'item_id,object_string',
        '$top': 1000,
        '$count': false,
      }
    }
  );
  return response.data;
}

// Update item attributes using PATCH (REST) or setProperties (SOA proxy)
export async function updateAttributes(update: AttributeUpdate): Promise<UpdateResponse> {
  // PATCH via OData
  const response = await api.patch<UpdateResponse>(
    `/odata/Items('${update.itemId}')`,
    update.attributes.reduce((acc, attr) => {
      acc[attr.name] = attr.value;
      return acc;
    }, {} as Record<string, any>)
  );
  return response.data;
}

// Alternative: update via SOAP-style setProperties through proxy
export async function updateAttributesViaProxy(update: AttributeUpdate): Promise<UpdateResponse> {
  const response = await api.post<UpdateResponse>(
    `/api/items/${update.itemId}/attributes`,
    { attributes: update.attributes }
  );
  return response.data;
}

// Health check
export async function healthCheck(): Promise<{ status: string }> {
  const response = await api.get<{ status: string }>('/health');
  return response.data;
}

// Search items by keyword (using OData contains)
export async function searchItems(keyword: string, options?: {
  type?: string,
  top?: number,
  skip?: number
}): Promise<ItemResponse[]> {
  const params: Record<string, any> = {
    '$filter': `contains(object_string,'${keyword}') or contains(object_desc,'${keyword}')`,
    '$select': 'item_id,object_string,object_desc,item_type,creation_date',
    '$orderby': 'creation_date desc',
    '$top': options?.top || 50,
    '$skip': options?.skip || 0,
  };
  
  if (options?.type) {
    params['$filter'] += ` and item_type eq '${options.type}'`;
  }
  
  const response = await api.get<ItemResponse[]>('/odata/Items', { params });
  return response.data;
}

export default api;