import { Loader2 } from 'lucide-react';
import { useFillAttributesStore } from '../../stores/fillAttributesStore';
import type { Attribute } from '../../types';

interface AttributeFieldProps {
  attribute: Attribute;
  value: any;
  onChange: (value: any) => void;
}

export default function AttributeField({ attribute, value, onChange }: AttributeFieldProps) {
  const { lovCache, loadingLOVs } = useFillAttributesStore();
  const options = attribute.lovName ? lovCache[attribute.lovName] || [] : [];
  const isLoadingLOV = attribute.lovName ? loadingLOVs[attribute.lovName] || false : false;

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-300">
        {attribute.displayName}
        {attribute.required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* String Input */}
      {attribute.type === 'string' && (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          required={attribute.required}
        />
      )}

      {/* Number Input */}
      {attribute.type === 'number' && (
        <input
          type="number"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          required={attribute.required}
        />
      )}

      {/* Date Input */}
      {attribute.type === 'date' && (
        <input
          type="date"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          required={attribute.required}
        />
      )}

      {/* Boolean Toggle */}
      {attribute.type === 'boolean' && (
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={value || false}
            onChange={(e) => onChange(e.target.checked)}
            className="w-5 h-5 rounded border-border bg-background text-primary focus:ring-primary"
          />
          <span className="text-sm text-slate-400">
            {value ? 'Sim' : 'Não'}
          </span>
        </label>
      )}

      {/* LOV Select */}
      {attribute.type === 'lov' && (
        <div className="relative">
          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none"
            required={attribute.required}
            disabled={isLoadingLOV}
          >
            <option value="">Selecione...</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.displayValue}
              </option>
            ))}
          </select>
          
          {isLoadingLOV && (
            <Loader2
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 animate-spin"
            />
          )}
        </div>
      )}
    </div>
  );
}