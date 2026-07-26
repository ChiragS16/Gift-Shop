import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, X, Plus } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';
import { OptionBuilder } from './OptionBuilder';

const tabs = [
  { id: 'info', label: 'Product Info' },
  { id: 'images', label: 'Images' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'options', label: 'Options' },
];

export function BuilderTabs({ activeTab, setActiveTab, data, onUpdate, options, onOptionsChange }) {
  const { data: categories = [] } = useCategories();

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex overflow-x-auto gap-4 mb-8 pb-2 border-b border-[#9667E0]/10 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap pb-2 font-heading font-bold text-sm transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-[#9667E0] text-[#1A1033]'
                : 'border-transparent text-[#7A6F9A] hover:text-[#1A1033]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* ═══ PRODUCT INFO ═══ */}
        {activeTab === 'info' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Product Name</label>
              <input
                type="text"
                value={data.name || ''}
                onChange={(e) => onUpdate('name', e.target.value)}
                placeholder="Enter product name..."
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
              />
            </div>
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Category</label>
              <select
                value={data.category_id || ''}
                onChange={(e) => onUpdate('category_id', e.target.value ? Number(e.target.value) : null)}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033] bg-white"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Description</label>
              <textarea
                value={data.description || ''}
                onChange={(e) => onUpdate('description', e.target.value)}
                rows={4}
                placeholder="Describe your product..."
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033] resize-none"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.is_featured || false}
                  onChange={(e) => onUpdate('is_featured', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#D8CAF0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9667E0]" />
              </label>
              <span className="text-sm text-[#4A3F6B] font-ui">Mark as Featured / Bestseller</span>
            </div>
          </motion.div>
        )}

        {/* ═══ IMAGES ═══ */}
        {activeTab === 'images' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Thumbnail URL</label>
              <input
                type="text"
                value={data.thumbnail || ''}
                onChange={(e) => onUpdate('thumbnail', e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
              />
            </div>

            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-3">Gallery Images</label>
              <div className="space-y-2">
                {(data.images || []).map((img, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F6F4F9] flex-shrink-0">
                      {img.image_url && (
                        <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <input
                      type="text"
                      value={img.image_url || ''}
                      onChange={(e) => {
                        const updated = [...(data.images || [])];
                        updated[idx] = { ...updated[idx], image_url: e.target.value };
                        onUpdate('images', updated);
                      }}
                      placeholder="Image URL..."
                      className="flex-1 px-3 py-2 rounded-lg border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/20 font-ui text-sm text-[#1A1033]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (data.images || []).filter((_, i) => i !== idx);
                        onUpdate('images', updated);
                      }}
                      className="p-2 rounded text-red-400 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onUpdate('images', [...(data.images || []), { image_url: '' }]);
                }}
                className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-[#9667E0] bg-[#9667E0]/10 hover:bg-[#9667E0]/20 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Image
              </button>
            </div>
          </motion.div>
        )}

        {/* ═══ PRICING ═══ */}
        {activeTab === 'pricing' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Base Price (Rs.)</label>
                <input
                  type="number"
                  value={data.base_price || ''}
                  onChange={(e) => onUpdate('base_price', Number(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Original Price (Rs.)</label>
                <input
                  type="number"
                  value={data.original_price || ''}
                  onChange={(e) => onUpdate('original_price', Number(e.target.value) || null)}
                  placeholder="Optional"
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
                  min="0"
                />
              </div>
            </div>
            {data.original_price > 0 && data.base_price > 0 && data.original_price > data.base_price && (
              <div className="p-4 bg-[#F6F4F9] rounded-xl flex justify-between items-center">
                <span className="text-sm font-ui text-[#4A3F6B]">Calculated Discount</span>
                <span className="font-heading font-bold text-[#E53E3E]">
                  {Math.round(((data.original_price - data.base_price) / data.original_price) * 100)}% OFF
                </span>
              </div>
            )}
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Status</label>
              <select
                value={data.status || 'draft'}
                onChange={(e) => onUpdate('status', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033] bg-white"
              >
                <option value="draft">Draft</option>
                <option value="active">Active (Published)</option>
              </select>
            </div>
          </motion.div>
        )}

        {/* ═══ OPTIONS (The Configuration Engine) ═══ */}
        {activeTab === 'options' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <OptionBuilder options={options} onChange={onOptionsChange} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
