import { useState } from 'react';
import { X, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { useFillAttributesStore } from '../../stores/fillAttributesStore';
import AttributeField from './AttributeField';

interface FillAttributesModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string;
}

export default function FillAttributesModal({ isOpen, onClose }: FillAttributesModalProps) {
  const {
    currentItem,
    loadingItem,
    submitting,
    error,
    formValues,
    setFormValue,
    submitAttributes,
    clearError,
  } = useFillAttributesStore();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await submitAttributes();
    if (success) {
      // Optionally refresh the AWC data here
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-surface border border-border rounded-xl w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-white">
            Preencher Atributos
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-surface-hover rounded transition-colors"
          >
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {loadingItem ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={32} className="text-primary animate-spin" />
              <span className="ml-3 text-slate-400">Carregando dados do item...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <AlertCircle size={32} className="text-red-500" />
              <span className="ml-3 text-red-400">{error}</span>
            </div>
          ) : currentItem ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Item Info */}
              <div className="bg-background rounded-lg p-3 mb-4">
                <div className="text-sm text-slate-400">
                  <span className="font-medium text-white">{currentItem.itemName}</span>
                  <span className="mx-2">•</span>
                  <span>{currentItem.itemType}</span>
                  <span className="mx-2">•</span>
                  <span>Rev: {currentItem.revision}</span>
                </div>
              </div>

              {/* Attribute Fields */}
              {currentItem.attributes.map((attr) => (
                <AttributeField
                  key={attr.name}
                  attribute={attr}
                  value={formValues[attr.name]}
                  onChange={(value) => setFormValue(attr.name, value)}
                />
              ))}
            </form>
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-surface hover:bg-surface-hover border border-border rounded-lg text-white transition-colors"
            disabled={submitting}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            disabled={loadingItem || submitting}
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <CheckCircle size={18} />
                Confirmar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}