import React from 'react';
import { ChevronDown } from 'lucide-react';
import { formatModifier } from '@/utils/priceEngine';

export function DropdownInput({ option, value, onChange, error }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <select
          value={value || ''}
          onChange={(e) => onChange(option.id, e.target.value ? Number(e.target.value) : '')}
          className={`w-full px-4 py-3 pr-10 rounded-xl border appearance-none bg-white font-ui text-[#1A1033] focus:outline-none focus:ring-2 transition-all ${
            error ? 'border-red-400 focus:ring-red-200' : 'border-[#D8CAF0] focus:ring-[#9667E0]/20 focus:border-[#9667E0]'
          }`}
        >
          <option value="">Select {option.display_name}</option>
          {option.values?.map((val) => (
            <option key={val.id} value={val.id}>
              {val.label} {formatModifier(val.price_modifier)}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F9A] pointer-events-none" />
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
