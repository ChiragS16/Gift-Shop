import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, Loader2 } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ProductGrid } from './components/ProductGrid';
import { useProducts } from '@/hooks/useProducts';

export function ProductsLayout() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: products = [], isLoading } = useProducts({ status: 'active' });

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory) {
      result = result.filter(p => p.category_id === selectedCategory);
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query) ||
        p.category_name?.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price_low':
        result.sort((a, b) => a.base_price - b.base_price);
        break;
      case 'price_high':
        result.sort((a, b) => b.base_price - a.base_price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
    }

    return result;
  }, [products, selectedCategory, sortBy, searchQuery]);

  return (
    <div className="pt-20 min-h-screen bg-[#FAFAFE]">
      {/* Page Header */}
      <div className="bg-[#EEEAF0] w-full mb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-[56px] font-heading font-bold text-[#1A1033] mb-2 leading-tight">
                Our Gift Collection
              </h1>
              <p className="text-[#7A6F9A] font-body text-[15px]">
                {filteredProducts.length} personalised gifts, waiting for your touch
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 mt-4 md:mt-0">
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#9667E0]/10 text-sm font-ui font-medium text-[#1A1033] shadow-sm"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none flex items-center gap-2 px-4 py-2.5 pr-8 rounded-full bg-white border border-[#9667E0]/10 text-sm font-ui font-medium text-[#1A1033] shadow-sm cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F9A] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-start gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-[240px] flex-shrink-0 sticky top-28">
          <Sidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Mobile Sidebar Overlay */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#1A1033]/40 backdrop-blur-sm"
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              className="relative w-[85%] max-w-sm h-full bg-white shadow-2xl overflow-y-auto p-5"
            >
              <Sidebar
                selectedCategory={selectedCategory}
                onCategoryChange={(cat) => {
                  setSelectedCategory(cat);
                  setIsMobileFiltersOpen(false);
                }}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onClose={() => setIsMobileFiltersOpen(false)}
              />
            </motion.div>
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
            </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </div>
      </div>
    </div>
  );
}
