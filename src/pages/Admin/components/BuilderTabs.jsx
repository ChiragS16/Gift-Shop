import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'info', label: 'Product Info' },
  { id: 'pricing', label: 'Pricing & Stock' },
  { id: 'customization', label: 'Customization' },
  { id: 'delivery', label: 'Delivery' }
];

function ToggleSwitch({ checked, onChange }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
      <div className="w-11 h-6 bg-[#D8CAF0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9667E0]"></div>
    </label>
  );
}

function CustomizationOption({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between p-4 border border-[#D8CAF0] rounded-xl">
      <div>
        <h4 className="font-heading font-bold text-[#1A1033]">{title}</h4>
        <p className="text-xs text-[#7A6F9A] mt-0.5">{description}</p>
      </div>
      <ToggleSwitch checked={checked} onChange={onChange} />
    </div>
  );
}

export function BuilderTabs({ activeTab, setActiveTab, data, onUpdate }) {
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
        {activeTab === 'info' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Product Name</label>
              <input 
                type="text" 
                value={data.name} 
                onChange={(e) => onUpdate('name', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
              />
            </div>
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Category</label>
              <select 
                value={data.category} 
                onChange={(e) => onUpdate('category', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033] bg-white"
              >
                <option>Photo Frames</option>
                <option>Gift Hampers</option>
                <option>Mugs & Cups</option>
                <option>Jewelry</option>
                <option>Neon Signs</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Description</label>
              <textarea 
                value={data.description} 
                onChange={(e) => onUpdate('description', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033] resize-none"
              />
            </div>
          </motion.div>
        )}

        {activeTab === 'pricing' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Sale Price (PKR)</label>
                <input 
                  type="number" 
                  value={data.price} 
                  onChange={(e) => onUpdate('price', Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
                />
              </div>
              <div>
                <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Original Price (PKR)</label>
                <input 
                  type="number" 
                  value={data.originalPrice} 
                  onChange={(e) => onUpdate('originalPrice', Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
                />
              </div>
            </div>
            <div className="p-4 bg-[#F6F4F9] rounded-xl flex justify-between items-center">
              <span className="text-sm font-ui text-[#4A3F6B]">Calculated Discount</span>
              <span className="font-heading font-bold text-[#E53E3E]">{data.discount}% OFF</span>
            </div>
            <div>
              <label className="block text-sm font-ui font-medium text-[#4A3F6B] mb-1.5">Stock Quantity</label>
              <input 
                type="number" 
                value={data.stock} 
                onChange={(e) => onUpdate('stock', Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:ring-2 focus:ring-[#9667E0]/30 font-ui text-[#1A1033]"
              />
            </div>
          </motion.div>
        )}

        {activeTab === 'customization' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <CustomizationOption 
              title="Allow Photo Upload" 
              description="Customer can upload images" 
              checked={data.allowPhotoUpload} 
              onChange={(e) => onUpdate('allowPhotoUpload', e.target.checked)} 
            />
            <CustomizationOption 
              title="Allow Custom Text" 
              description="Customer can type messages" 
              checked={data.allowCustomText} 
              onChange={(e) => onUpdate('allowCustomText', e.target.checked)} 
            />
            <CustomizationOption 
              title="Font Selection" 
              description="Allow typography choices" 
              checked={data.fontSelection} 
              onChange={(e) => onUpdate('fontSelection', e.target.checked)} 
            />
          </motion.div>
        )}

        {activeTab === 'delivery' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 text-[#4A3F6B]">
            <p>Delivery settings placeholder. Integrate shipping logic here.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
