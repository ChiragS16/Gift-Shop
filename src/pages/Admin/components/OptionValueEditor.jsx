import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

/**
 * OptionValueEditor — Sub-component for editing values within a choice-based option.
 * 
 * Renders a list of value rows with label and price modifier inputs.
 * Used inside OptionBuilder for dropdown, radio, and checkbox input types.
 */
export function OptionValueEditor({ values = [], onChange }) {
  const addValue = () => {
    const newValue = {
      _tempId: Date.now(),
      value: '',
      label: '',
      price_modifier: 0,
      is_active: true,
    };
    onChange([...values, newValue]);
  };

  const updateValue = (index, field, newVal) => {
    const updated = [...values];
    updated[index] = { ...updated[index], [field]: newVal };

    // Auto-generate value from label
    if (field === 'label') {
      updated[index].value = newVal
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_]/g, '');
    }

    onChange(updated);
  };

  const removeValue = (index) => {
    onChange(values.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3 mt-2 pl-4 border-l-2 border-[#9667E0]/20">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#7A6F9A] uppercase tracking-wider">
          Option Values
        </span>
        <button
          type="button"
          onClick={addValue}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-[#9667E0] bg-[#9667E0]/10 hover:bg-[#9667E0]/20 transition-colors"
        >
          <Plus className="w-3 h-3" /> Add Value
        </button>
      </div>

      {values.length === 0 && (
        <p className="text-xs text-[#7A6F9A] italic py-2">
          No values yet. Click "Add Value" to add choices.
        </p>
      )}

      {values.map((val, index) => (
        <div key={val.id || val._tempId} className="flex items-center gap-2">
          <span className="text-xs text-[#7A6F9A] w-5 text-center flex-shrink-0">
            {index + 1}.
          </span>
          <input
            type="text"
            value={val.label}
            onChange={(e) => updateValue(index, 'label', e.target.value)}
            placeholder="Value label (e.g., Small, Red, Cotton)"
            className="flex-1 px-3 py-2 rounded-lg border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-xs text-[#1A1033]"
          />
          <div className="relative flex-shrink-0">
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-[#7A6F9A]">+₹</span>
            <input
              type="number"
              value={val.price_modifier || 0}
              onChange={(e) => updateValue(index, 'price_modifier', Number(e.target.value) || 0)}
              className="w-24 pl-7 pr-2 py-2 rounded-lg border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-xs text-[#1A1033] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              min="0"
            />
          </div>
          <button
            type="button"
            onClick={() => removeValue(index)}
            className="p-1.5 rounded text-red-400 hover:bg-red-50 hover:text-red-600 flex-shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
