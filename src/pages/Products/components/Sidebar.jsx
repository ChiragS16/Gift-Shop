import React from 'react';
import { X, Search } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';

export function Sidebar({ selectedCategory, onCategoryChange, searchQuery, onSearchChange, onClose }) {
  const { data: categories = [] } = useCategories();

  return (
    <div className="space-y-8">
      {/* Mobile close button */}
      {onClose && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-bold text-lg text-[#1A1033]">Filters</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-[#F6F4F9]">
            <X className="w-5 h-5 text-[#7A6F9A]" />
          </button>
        </div>
      )}

      {/* Search */}
      <div>
        <h3 className="text-xs font-bold text-[#7A6F9A] uppercase tracking-wider mb-3">Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F9A]" />
          <input
            type="text"
            value={searchQuery || ''}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search gifts..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-sm text-[#1A1033]"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold text-[#7A6F9A] uppercase tracking-wider mb-3">Categories</h3>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange(null)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-ui transition-colors ${
              !selectedCategory
                ? 'bg-[#9667E0]/10 text-[#9667E0] font-medium'
                : 'text-[#4A3F6B] hover:bg-[#F6F4F9]'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-ui transition-colors flex justify-between items-center ${
                selectedCategory === cat.id
                  ? 'bg-[#9667E0]/10 text-[#9667E0] font-medium'
                  : 'text-[#4A3F6B] hover:bg-[#F6F4F9]'
              }`}
            >
              <span>{cat.name}</span>
              {cat.product_count > 0 && (
                <span className="text-xs text-[#7A6F9A]">({cat.product_count})</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
