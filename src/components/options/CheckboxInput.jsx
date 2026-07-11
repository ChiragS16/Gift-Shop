import React from 'react';
import { Check } from 'lucide-react';
import { formatModifier } from '@/utils/priceEngine';

export function CheckboxInput({ option, value = [], onChange, error }) {
  const selectedIds = Array.isArray(value) ? value : [];

  const handleToggle = (valueId) => {
    const newValue = selectedIds.includes(valueId)
      ? selectedIds.filter(id => id !== valueId)
      : [...selectedIds, valueId];
    onChange(option.id, newValue);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="flex flex-col gap-2">
        {option.values?.map((val) => {
          const isChecked = selectedIds.includes(val.id);
          return (
            <button
              key={val.id}
              type="button"
              onClick={() => handleToggle(val.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                isChecked
                  ? 'bg-[#9667E0]/10 border border-[#9667E0] text-[#1A1033]'
                  : 'bg-white border border-[#D8CAF0] text-[#4A3F6B] hover:border-[#9667E0]'
              }`}
            >
              <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-colors ${
                isChecked ? 'bg-[#9667E0] text-white' : 'border-2 border-[#D8CAF0]'
              }`}>
                {isChecked && <Check className="w-3 h-3" strokeWidth={3} />}
              </div>
              <span className="flex-1">{val.label}</span>
              {val.price_modifier > 0 && (
                <span className="text-xs text-[#7A6F9A]">{formatModifier(val.price_modifier)}</span>
              )}
            </button>
          );
        })}
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
