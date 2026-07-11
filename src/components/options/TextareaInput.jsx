import React from 'react';

export function TextareaInput({ option, value, onChange, error }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(option.id, e.target.value)}
        placeholder={option.placeholder || `Enter ${option.display_name.toLowerCase()}...`}
        maxLength={500}
        rows={3}
        className={`w-full px-4 py-3 rounded-xl border font-ui text-[#1A1033] focus:outline-none focus:ring-2 transition-all resize-none ${
          error ? 'border-red-400 focus:ring-red-200' : 'border-[#D8CAF0] focus:ring-[#9667E0]/20 focus:border-[#9667E0]'
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
