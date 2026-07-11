import React from 'react';
import { formatModifier } from '@/utils/priceEngine';

export function RadioInput({ option, value, onChange, error }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="flex flex-wrap gap-3">
        {option.values?.map((val) => {
          const isSelected = Number(value) === val.id;
          return (
            <button
              key={val.id}
              type="button"
              onClick={() => onChange(option.id, val.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-[#1A1033] text-white shadow-md'
                  : 'bg-white border border-[#D8CAF0] text-[#4A3F6B] hover:border-[#9667E0]'
              }`}
            >
              {val.label}
              {val.price_modifier > 0 && (
                <span className="ml-1 text-xs opacity-70">{formatModifier(val.price_modifier)}</span>
              )}
            </button>
          );
        })}
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
