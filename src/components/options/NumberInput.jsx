import React from 'react';
import { Minus, Plus } from 'lucide-react';

export function NumberInput({ option, value, onChange, error }) {
  const numValue = Number(value) || 0;

  const handleIncrement = () => onChange(option.id, numValue + 1);
  const handleDecrement = () => onChange(option.id, Math.max(0, numValue - 1));

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="flex items-center gap-4">
        <div className={`flex items-center gap-4 px-4 py-2.5 rounded-xl border bg-white ${
          error ? 'border-red-400' : 'border-[#D8CAF0]'
        }`}>
          <button
            type="button"
            onClick={handleDecrement}
            className="text-[#7A6F9A] hover:text-[#1A1033] transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={numValue}
            onChange={(e) => onChange(option.id, Math.max(0, Number(e.target.value) || 0))}
            min="0"
            className="w-16 text-center font-bold text-[#1A1033] border-0 outline-none bg-transparent font-ui [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={handleIncrement}
            className="text-[#7A6F9A] hover:text-[#1A1033] transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
