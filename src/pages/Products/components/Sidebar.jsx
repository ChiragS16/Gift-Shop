import React from 'react';
import { X } from 'lucide-react';

const categories = [
  'All Products', 'Photo Frames', 'Gift Hampers', 'Mugs & Cups',
  'Jewelry', 'Memory Boxes', 'Prints & Art', 'Neon Signs', 'Accessories'
];

const priceRanges = ['Under PKR 1,000', 'PKR 1,000 - PKR 2,000', 'PKR 2,000 - PKR 3,000', 'Over PKR 3,000'];
const availabilities = ['In Stock', 'Out of Stock'];

function FilterSection({ title, children }) {
  return (
    <div>
      <h3 className="font-heading font-bold text-[#1A1033] mb-4 text-sm uppercase tracking-wider">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function CheckboxItem({ label, defaultChecked }) {
  return (
    <li>
      <label className="flex items-center gap-3 cursor-pointer group">
        <input type="checkbox" defaultChecked={defaultChecked} className="w-4 h-4 rounded border-[#D8CAF0] text-[#9667E0] focus:ring-[#9667E0]" />
        <span className="font-ui text-[14px] text-[#4A3F6B] group-hover:text-[#9667E0] transition-colors">
          {label}
        </span>
      </label>
    </li>
  );
}

export function Sidebar({ onClose }) {
  return (
    <div className="flex flex-col gap-8 pb-8">
      {onClose && (
        <div className="flex items-center justify-between md:hidden mb-4">
          <span className="font-heading font-bold text-xl text-[#1A1033]">Filters</span>
          <button onClick={onClose} className="p-2 rounded-full bg-[#F6F4F9]">
            <X className="w-5 h-5 text-[#1A1033]" />
          </button>
        </div>
      )}

      {/* Categories */}
      <FilterSection title="Categories">
        {categories.map((category, index) => (
          <li key={category}>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${index === 0 ? 'border-[#9667E0] bg-[#9667E0]' : 'border-[#D8CAF0] group-hover:border-[#9667E0]'}`}>
                {index === 0 && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
              </div>
              <span className={`font-ui text-[14px] ${index === 0 ? 'text-[#1A1033] font-medium' : 'text-[#4A3F6B] group-hover:text-[#9667E0]'}`}>
                {category}
              </span>
            </label>
          </li>
        ))}
      </FilterSection>

      <div className="h-px bg-[#9667E0]/10 w-full" />

      {/* Price Range */}
      <FilterSection title="Price Range">
        {priceRanges.map((price) => (
          <CheckboxItem key={price} label={price} />
        ))}
      </FilterSection>

      <div className="h-px bg-[#9667E0]/10 w-full" />

      {/* Availability */}
      <FilterSection title="Availability">
        {availabilities.map((status, index) => (
          <CheckboxItem key={status} label={status} defaultChecked={index === 0} />
        ))}
      </FilterSection>
    </div>
  );
}
