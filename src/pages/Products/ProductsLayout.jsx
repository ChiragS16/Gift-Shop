import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ProductGrid } from './components/ProductGrid';

export function ProductsLayout() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  return (
    <div className="pt-20 min-h-screen bg-[#FAFAFE]">
      {/* Page Header Banner */}
      <div className="bg-[#EEEAF0] w-full mb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-[56px] font-heading font-bold text-[#1A1033] mb-2 leading-tight">
                Our Gift Collection
              </h1>
              <p className="text-[#7A6F9A] font-body text-[15px]">
                12 personalised gifts, waiting for your touch
              </p>
            </div>
            
            <div className="flex items-center justify-between md:justify-end gap-3 mt-4 md:mt-0">
              <button 
                onClick={() => setIsMobileFiltersOpen(true)}
                className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#9667E0]/10 text-sm font-ui font-medium text-[#1A1033] shadow-sm"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>

              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#9667E0]/10 text-sm font-ui font-medium text-[#1A1033] shadow-sm hover:border-[#9667E0]/30 transition-colors">
                  Sort by: Popularity <ChevronDown className="w-4 h-4 text-[#7A6F9A]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-start gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-[240px] flex-shrink-0 sticky top-28">
          <Sidebar />
        </div>

        {/* Mobile Sidebar Overlay */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#1A1033]/40 backdrop-blur-sm"
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }}
              className="relative w-[85%] max-w-sm h-full bg-white shadow-2xl overflow-y-auto p-5"
            >
              <Sidebar onClose={() => setIsMobileFiltersOpen(false)} />
            </motion.div>
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          <ProductGrid />
        </div>
      </div>
    </div>
  );
}
