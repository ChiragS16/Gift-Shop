import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BuilderTabs } from './components/BuilderTabs';
import { ProductPreview } from './components/ProductPreview';
import { Package, Eye, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const defaultProductState = {
  name: 'New Personalized Gift',
  category: 'Photo Frames',
  price: 1500,
  originalPrice: 2000,
  discount: 25,
  description: 'A beautiful handcrafted item.',
  stock: 10,
  isCustomizable: true,
  allowPhotoUpload: true,
  allowCustomText: true,
  fontSelection: true,
  colorSelection: true,
  image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=400&h=500&fit=crop&auto=format',
};

export function ProductBuilder() {
  const [productData, setProductData] = useState(defaultProductState);
  const [activeTab, setActiveTab] = useState('info'); // info, pricing, customization, delivery

  const handleUpdate = (field, value) => {
    setProductData((prev) => {
      const newData = { ...prev, [field]: value };
      
      // Auto-calculate discount if prices change
      if (field === 'price' || field === 'originalPrice') {
        if (newData.originalPrice && newData.price < newData.originalPrice) {
          newData.discount = Math.round(((newData.originalPrice - newData.price) / newData.originalPrice) * 100);
        } else {
          newData.discount = 0;
        }
      }
      return newData;
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F4F9] pt-20">
      {/* Top Action Bar */}
      <div className="bg-white border-b border-[#9667E0]/10 px-5 sm:px-8 py-4 sticky top-16 z-30">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1033] to-[#4A3F6B] flex items-center justify-center shadow-lg">
              <Package className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg text-[#1A1033]">Product Builder</h1>
              <p className="font-body text-xs text-[#7A6F9A]">Live Preview Mode</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="hidden sm:flex gap-2">
              <Eye className="w-4 h-4" /> Preview
            </Button>
            <Button variant="primary" className="gap-2">
              <Save className="w-4 h-4" /> Publish
            </Button>
          </div>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="max-w-[1400px] mx-auto p-5 sm:p-8 flex flex-col lg:flex-row gap-8">
        {/* Left Panel: Settings */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-[45%] flex-shrink-0"
        >
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#9667E0]/10">
            <BuilderTabs 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              data={productData} 
              onUpdate={handleUpdate} 
            />
          </div>
        </motion.div>

        {/* Right Panel: Live Preview */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="w-full lg:flex-1 lg:sticky lg:top-[120px] lg:h-[calc(100vh-140px)] overflow-y-auto"
        >
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-[#9667E0]/10 flex justify-center items-start min-h-full">
            <div className="w-full max-w-[400px]">
              <ProductPreview data={productData} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
