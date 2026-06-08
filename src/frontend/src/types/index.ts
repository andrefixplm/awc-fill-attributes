// Item Context from Teamcenter
export interface ItemContext {
  itemId: string;
  itemType: string;
  itemName: string;
  revision: string;
  attributes: Attribute[];
}

// Individual attribute definition
export interface Attribute {
  name: string;
  displayName: string;
  value: any;
  type: 'string' | 'number' | 'date' | 'boolean' | 'lov';
  required: boolean;
  lovName?: string;
  options?: LOVOption[];
}

// LOV (List of Values) option
export interface LOVOption {
  value: string;
  displayValue: string;
}

// LOV response from API
export interface LOVResponse {
  lovName: string;
  options: LOVOption[];
}

// Attribute update request
export interface AttributeUpdate {
  itemId: string;
  attributes: {
    name: string;
    value: any;
  }[];
}

// API response for attribute update
export interface UpdateResponse {
  success: boolean;
  message: string;
}

// Item response from API
export interface ItemResponse {
  itemId: string;
  itemType: string;
  itemName: string;
  revision: string;
  attributes: Attribute[];
}