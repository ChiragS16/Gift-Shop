import React, { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { SharedProductView } from '@/components/products/SharedProductView';
import { useProduct } from '@/hooks/useProducts';
import { calculateTotalPrice } from '@/utils/priceEngine';
import { useCart } from '@/context/CartContext';

export function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const { data: product, isLoading, error } = useProduct(slug);

  const [selectedOptions, setSelectedOptions] = useState({});
  const [optionErrors, setOptionErrors] = useState({});
  const [quantity, setQuantity] = useState(1);

  const options = product?.options || [];

  const handleOptionChange = useCallback((optionId, value) => {
    setSelectedOptions((prev) => ({ ...prev, [optionId]: value }));
    // Clear error on change
    setOptionErrors((prev) => ({ ...prev, [optionId]: undefined }));
  }, []);

  // Live price calculation
  const totalPrice = useMemo(
    () => calculateTotalPrice(product?.base_price, selectedOptions, options),
    [product?.base_price, selectedOptions, options]
  );

  // Validate required options
  const validateOptions = useCallback(() => {
    const errors = {};
    let isValid = true;

    for (const option of options) {
      if (option.required) {
        const value = selectedOptions[option.id];
        if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
          errors[option.id] = `${option.display_name} is required`;
          isValid = false;
        }
      }
    }

    setOptionErrors(errors);
    return isValid;
  }, [options, selectedOptions]);

  // Build selected options data for cart/order
  const buildSelectedOptionsData = useCallback(() => {
    return options
      .filter(opt => selectedOptions[opt.id] !== undefined && selectedOptions[opt.id] !== null && selectedOptions[opt.id] !== '')
      .map(opt => {
        const selected = selectedOptions[opt.id];
        const result = {
          option_id: opt.id,
          option_name: opt.display_name,
          price_modifier: 0,
        };

        if (['dropdown', 'radio'].includes(opt.input_type)) {
          const value = opt.values?.find(v => v.id === Number(selected));
          if (value) {
            result.value_id = value.id;
            result.value_label = value.label;
            result.price_modifier = Number(value.price_modifier) || 0;
          }
        } else if (opt.input_type === 'checkbox' && Array.isArray(selected)) {
          // For checkbox, store all selected value IDs
          result.value_id = null;
          result.value_label = selected
            .map(id => opt.values?.find(v => v.id === id)?.label)
            .filter(Boolean)
            .join(', ');
          result.price_modifier = selected.reduce((sum, id) => {
            const v = opt.values?.find(val => val.id === id);
            return sum + (Number(v?.price_modifier) || 0);
          }, 0);
        } else if (opt.input_type === 'image_upload') {
          result.file_url = selected instanceof File ? URL.createObjectURL(selected) : selected;
          result.custom_value = selected instanceof File ? selected.name : selected;
        } else {
          result.custom_value = String(selected);
        }

        return result;
      });
  }, [options, selectedOptions]);

  const handleAddToCart = useCallback(() => {
    if (!validateOptions()) return;

    addToCart({
      product_id: product.id,
      product_name: product.name,
      product_slug: product.slug,
      thumbnail: product.thumbnail || product.images?.[0]?.image_url,
      quantity,
      unit_price: totalPrice,
      total_price: totalPrice * quantity,
      selected_options: buildSelectedOptionsData(),
    });

    navigate('/cart');
  }, [product, quantity, totalPrice, validateOptions, buildSelectedOptionsData, addToCart, navigate]);

  const handleBuyNow = useCallback(() => {
    if (!validateOptions()) return;
    handleAddToCart();
  }, [validateOptions, handleAddToCart]);

  if (isLoading) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-[#7A6F9A] text-lg">Product not found</p>
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-sm font-medium text-[#9667E0] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 min-h-screen bg-[#FAFAFE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-sm font-medium text-[#7A6F9A] hover:text-[#1A1033] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </button>

        {/* Product View — same component used by admin */}
        <SharedProductView
          product={product}
          options={options}
          selectedOptions={selectedOptions}
          onOptionChange={handleOptionChange}
          optionErrors={optionErrors}
          totalPrice={totalPrice}
          quantity={quantity}
          onQuantityChange={setQuantity}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          isPreview={false}
        />
      </div>
    </motion.div>
  );
}
