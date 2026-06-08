import { create } from 'zustand';
import type { ItemContext, Attribute, LOVOption } from '../types';
import { fetchItem, fetchLOV, updateAttributes } from '../services/api';

interface FillAttributesState {
  // Modal state
  isModalOpen: boolean;
  
  // Current item data
  currentItem: ItemContext | null;
  
  // LOV cache (key = lovName, value = options)
  lovCache: Record<string, LOVOption[]>;
  
  // Loading states
  loadingItem: boolean;
  loadingLOVs: Record<string, boolean>;
  submitting: boolean;
  
  // Error state
  error: string | null;
  
  // Form values (local state for controlled inputs)
  formValues: Record<string, any>;
  
  // Actions
  openModal: (itemId: string) => Promise<void>;
  closeModal: () => void;
  setFormValue: (attrName: string, value: any) => void;
  loadLOV: (lovName: string) => Promise<void>;
  submitAttributes: () => Promise<boolean>;
  clearError: () => void;
}

export const useFillAttributesStore = create<FillAttributesState>((set, get) => ({
  // Initial state
  isModalOpen: false,
  currentItem: null,
  lovCache: {},
  loadingItem: false,
  loadingLOVs: {},
  submitting: false,
  error: null,
  formValues: {},

  // Open modal and load item data
  openModal: async (itemId: string) => {
    set({ isModalOpen: true, loadingItem: true, error: null, formValues: {} });
    
    try {
      const item = await fetchItem(itemId);
      
      // Initialize form values with current attribute values
      const formValues: Record<string, any> = {};
      item.attributes.forEach((attr) => {
        formValues[attr.name] = attr.value;
      });
      
      set({ currentItem: item, formValues, loadingItem: false });
      
      // Pre-load all LOVs in parallel
      const lovNames = [...new Set(
        item.attributes
          .filter((attr) => attr.type === 'lov' && attr.lovName)
          .map((attr) => attr.lovName!)
      )];
      
      await Promise.all(lovNames.map((lovName) => get().loadLOV(lovName)));
      
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Erro ao carregar item',
        loadingItem: false 
      });
    }
  },

  // Close modal and reset state
  closeModal: () => {
    set({
      isModalOpen: false,
      currentItem: null,
      error: null,
      formValues: {},
    });
  },

  // Update form value
  setFormValue: (attrName: string, value: any) => {
    set((state) => ({
      formValues: { ...state.formValues, [attrName]: value },
    }));
  },

  // Load LOV values (with caching)
  loadLOV: async (lovName: string) => {
    // Skip if already loaded or loading
    if (get().lovCache[lovName] || get().loadingLOVs[lovName]) {
      return;
    }
    
    set((state) => ({
      loadingLOVs: { ...state.loadingLOVs, [lovName]: true },
    }));
    
    try {
      const response = await fetchLOV(lovName);
      set((state) => ({
        lovCache: { ...state.lovCache, [lovName]: response.options },
        loadingLOVs: { ...state.loadingLOVs, [lovName]: false },
      }));
    } catch (err) {
      set((state) => ({
        loadingLOVs: { ...state.loadingLOVs, [lovName]: false },
      }));
    }
  },

  // Submit attribute updates
  submitAttributes: async () => {
    const { currentItem, formValues } = get();
    
    if (!currentItem) return false;
    
    set({ submitting: true, error: null });
    
    try {
      // Build update payload with changed values only
      const updates = currentItem.attributes
        .filter((attr) => formValues[attr.name] !== attr.value)
        .map((attr) => ({
          name: attr.name,
          value: formValues[attr.name],
        }));
      
      if (updates.length === 0) {
        set({ submitting: false });
        get().closeModal();
        return true;
      }
      
      await updateAttributes({
        itemId: currentItem.itemId,
        attributes: updates,
      });
      
      set({ submitting: false });
      get().closeModal();
      return true;
      
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Erro ao atualizar atributos',
        submitting: false,
      });
      return false;
    }
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  },
}));