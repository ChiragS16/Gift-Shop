import React from 'react';
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import { CHOICE_BASED_TYPES, INPUT_TYPE_OPTIONS } from '@/components/options/inputRegistry';
import { OptionValueEditor } from './OptionValueEditor';

/**
 * OptionBuilder — Admin UI for configuring product options dynamically.
 * 
 * Add unlimited options → set name, type, required → add values with price modifiers.
 * This is the core of the configuration engine's admin interface.
 */
export function OptionBuilder({ options = [], onChange }) {
  const addOption = () => {
    const newOption = {
      _tempId: Date.now(),
      option_name: '',
      display_name: '',
      input_type: 'text',
      required: false,
      is_active: true,
      placeholder: '',
      values: [],
    };
    onChange([...options, newOption]);
  };

  const updateOption = (index, field, value) => {
    const updated = [...options];
    updated[index] = { ...updated[index], [field]: value };

    // Auto-generate option_name from display_name
    if (field === 'display_name') {
      updated[index].option_name = value
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_]/g, '');
    }

    // Clear values when switching to non-choice type
    if (field === 'input_type' && !CHOICE_BASED_TYPES.includes(value)) {
      updated[index].values = [];
    }

    onChange(updated);
  };

  const removeOption = (index) => {
    onChange(options.filter((_, i) => i !== index));
  };

  const moveOption = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= options.length) return;
    const updated = [...options];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    onChange(updated);
  };

  const updateValues = (optionIndex, newValues) => {
    const updated = [...options];
    updated[optionIndex] = { ...updated[optionIndex], values: newValues };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-[#1A1033]">Product Options</h3>
        <button
          type="button"
          onClick={addOption}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#9667E0] text-white text-sm font-medium hover:bg-[#7E4FCF] transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Option
        </button>
      </div>

      {options.length === 0 && (
        <div className="text-center py-8 text-[#7A6F9A] text-sm border-2 border-dashed border-[#D8CAF0] rounded-2xl">
          <p className="mb-1">No options configured yet</p>
          <p className="text-xs">Click "Add Option" to start building customization options</p>
        </div>
      )}

      {options.map((option, index) => (
        <div
          key={option.id || option._tempId}
          className="border border-[#D8CAF0] rounded-2xl p-5 bg-white space-y-4"
        >
          {/* Option Header */}
          <div className="flex items-center gap-3">
            <GripVertical className="w-4 h-4 text-[#D8CAF0] cursor-grab flex-shrink-0" />
            
            <span className="text-xs font-bold text-[#7A6F9A] bg-[#F6F4F9] px-2 py-1 rounded-md flex-shrink-0">
              #{index + 1}
            </span>

            <div className="flex-1 font-heading font-bold text-[#1A1033] truncate">
              {option.display_name || 'New Option'}
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => moveOption(index, -1)}
                disabled={index === 0}
                className="p-1 rounded text-[#7A6F9A] hover:bg-[#F6F4F9] disabled:opacity-30"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => moveOption(index, 1)}
                disabled={index === options.length - 1}
                className="p-1 rounded text-[#7A6F9A] hover:bg-[#F6F4F9] disabled:opacity-30"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => removeOption(index)}
                className="p-1 rounded text-red-400 hover:bg-red-50 hover:text-red-600 ml-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Option Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-ui font-medium text-[#4A3F6B] mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={option.display_name}
                onChange={(e) => updateOption(index, 'display_name', e.target.value)}
                placeholder="e.g., T-Shirt Size, Color, Custom Text"
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-sm text-[#1A1033]"
              />
            </div>

            <div>
              <label className="block text-xs font-ui font-medium text-[#4A3F6B] mb-1">
                Input Type
              </label>
              <select
                value={option.input_type}
                onChange={(e) => updateOption(index, 'input_type', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-sm text-[#1A1033] bg-white"
              >
                {INPUT_TYPE_OPTIONS.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Placeholder (for text-based types) */}
          {['text', 'textarea', 'number'].includes(option.input_type) && (
            <div>
              <label className="block text-xs font-ui font-medium text-[#4A3F6B] mb-1">
                Placeholder Text
              </label>
              <input
                type="text"
                value={option.placeholder || ''}
                onChange={(e) => updateOption(index, 'placeholder', e.target.value)}
                placeholder="e.g., Enter your name..."
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-sm text-[#1A1033]"
              />
            </div>
          )}

          {/* Required Toggle */}
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={option.required}
                onChange={(e) => updateOption(index, 'required', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-[#D8CAF0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#9667E0]" />
            </label>
            <span className="text-sm text-[#4A3F6B] font-ui">Required</span>
          </div>

          {/* Values Editor (for choice-based types only) */}
          {CHOICE_BASED_TYPES.includes(option.input_type) && (
            <OptionValueEditor
              values={option.values || []}
              onChange={(newValues) => updateValues(index, newValues)}
            />
          )}
        </div>
      ))}
    </div>
  );
}
