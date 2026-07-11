import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BuilderTabs } from './components/BuilderTabs';
import { SharedProductView } from '@/components/products/SharedProductView';
import { Package, Eye, Save, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useProductById, useCreateProduct, useUpdateProduct } from '@/hooks/useProducts';
import { calculateTotalPrice } from '@/utils/priceEngine';

const defaultProductState = {
  name: '',
  category_id: null,
  description: '',
  base_price: 0,
  original_price: null,
  status: 'draft',
  thumbnail: '',
  is_featured: false,
  images: [],
};

export function ProductBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const { data: existingProduct, isLoading: isLoadingProduct } = useProductById(isEditMode ? id : null);
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const [productData, setProductData] = useState(defaultProductState);
  const [options, setOptions] = useState([]);
  const [activeTab, setActiveTab] = useState('info');
  const [selectedPreviewOptions, setSelectedPreviewOptions] = useState({});
  const [previewQuantity, setPreviewQuantity] = useState(1);
  const [mobileView, setMobileView] = useState('edit'); // 'edit' | 'preview'

  // Populate form when editing
  useEffect(() => {
    if (existingProduct) {
      setProductData({
        name: existingProduct.name || '',
        category_id: existingProduct.category_id || null,
        description: existingProduct.description || '',
        base_price: Number(existingProduct.base_price) || 0,
        original_price: existingProduct.original_price ? Number(existingProduct.original_price) : null,
        status: existingProduct.status || 'draft',
        thumbnail: existingProduct.thumbnail || '',
        is_featured: !!existingProduct.is_featured,
        images: existingProduct.images || [],
      });
      setOptions(existingProduct.options || []);
    }
  }, [existingProduct]);

  const handleUpdate = useCallback((field, value) => {
    setProductData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handlePreviewOptionChange = useCallback((optionId, value) => {
    setSelectedPreviewOptions((prev) => ({ ...prev, [optionId]: value }));
  }, []);

  // Build the preview product object
  const previewProduct = useMemo(() => ({
    ...productData,
    images: productData.images?.filter(img => img.image_url) || [],
  }), [productData]);

  // Calculate preview price
  const previewPrice = useMemo(() =>
    calculateTotalPrice(productData.base_price, selectedPreviewOptions, options),
    [productData.base_price, selectedPreviewOptions, options]
  );

  // Save handler
  const handleSave = async () => {
    const payload = {
      ...productData,
      images: (productData.images || []).filter(img => img.image_url),
      options: options.map(opt => ({
        ...opt,
        option_name: opt.option_name || opt.display_name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, ''),
        values: (opt.values || []).map(val => ({
          ...val,
          value: val.value || val.label.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, ''),
        })),
      })),
    };

    try {
      if (isEditMode) {
        await updateProduct.mutateAsync({ id: parseInt(id), data: payload });
      } else {
        await createProduct.mutateAsync(payload);
      }
      navigate('/admin/products');
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  const isSaving = createProduct.isPending || updateProduct.isPending;

  if (isEditMode && isLoadingProduct) {
    return (
      <div className="min-h-screen bg-[#F6F4F9] pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F4F9] pt-20">
      {/* Top Action Bar */}
      <div className="bg-white border-b border-[#9667E0]/10 px-5 sm:px-8 py-4 sticky top-16 z-30">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin/products')}
              className="w-10 h-10 rounded-xl bg-[#F6F4F9] flex items-center justify-center text-[#7A6F9A] hover:bg-[#EEEAF0] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-heading font-bold text-lg text-[#1A1033]">
                {isEditMode ? 'Edit Product' : 'New Product'}
              </h1>
              <p className="font-body text-xs text-[#7A6F9A]">
                {isEditMode ? productData.name : 'Build your product with live preview'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile toggle */}
            <div className="flex lg:hidden bg-[#F6F4F9] rounded-xl p-1">
              <button
                onClick={() => setMobileView('edit')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  mobileView === 'edit' ? 'bg-white text-[#1A1033] shadow-sm' : 'text-[#7A6F9A]'
                }`}
              >
                Edit
              </button>
              <button
                onClick={() => setMobileView('preview')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  mobileView === 'preview' ? 'bg-white text-[#1A1033] shadow-sm' : 'text-[#7A6F9A]'
                }`}
              >
                <Eye className="w-3 h-3 inline mr-1" />Preview
              </button>
            </div>
            <Button
              variant="primary"
              className="gap-2"
              onClick={handleSave}
              disabled={isSaving || !productData.name}
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {isEditMode ? 'Update' : 'Publish'}
            </Button>
          </div>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="max-w-[1400px] mx-auto p-5 sm:p-8 flex flex-col lg:flex-row gap-8">
        {/* Left Panel: Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`w-full lg:w-[45%] flex-shrink-0 ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}
        >
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#9667E0]/10">
            <BuilderTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              data={productData}
              onUpdate={handleUpdate}
              options={options}
              onOptionsChange={setOptions}
            />
          </div>
        </motion.div>

        {/* Right Panel: Live Preview using SharedProductView */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`w-full lg:flex-1 lg:sticky lg:top-[120px] lg:h-[calc(100vh-140px)] overflow-y-auto ${mobileView === 'edit' ? 'hidden lg:block' : ''}`}
        >
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-[#9667E0]/10">
            <div className="mb-4 pb-3 border-b border-[#9667E0]/10">
              <p className="text-xs font-bold text-[#9667E0] uppercase tracking-wider flex items-center gap-2">
                <Eye className="w-3.5 h-3.5" /> Live Customer Preview
              </p>
            </div>
            <SharedProductView
              product={previewProduct}
              options={options}
              selectedOptions={selectedPreviewOptions}
              onOptionChange={handlePreviewOptionChange}
              totalPrice={previewPrice}
              quantity={previewQuantity}
              onQuantityChange={setPreviewQuantity}
              isPreview={true}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
