import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
  Heart,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { OptionRenderer } from '@/components/options/OptionRenderer';
import { formatPrice, calculateDiscount } from '@/utils/priceEngine';

/**
 * SharedProductView — The unified product display component.
 *
 * Used by BOTH:
 * - Admin live preview (isPreview=true, actions disabled)
 * - Customer product page (isPreview=false, full interactivity)
 *
 * This component NEVER knows what type of product it's rendering.
 * It simply renders whatever options exist in the data.
 */
export function SharedProductView({
  product,
  options = [],
  selectedOptions = {},
  onOptionChange,
  optionErrors = {},
  totalPrice,
  quantity = 1,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
  isPreview = false,
}) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const images = product?.images || [];
  const currentImage = images[currentImageIdx]?.image_url || product?.thumbnail || '';
  const discount = calculateDiscount(product?.original_price, product?.base_price);

  const handleNextImage = () => {
    if (images.length > 1) {
      setCurrentImageIdx((prev) => (prev + 1) % images.length);
    }
  };

  const handlePrevImage = () => {
    if (images.length > 1) {
      setCurrentImageIdx((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  if (!product) return null;

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      {/* ═══ LEFT: Image Gallery ═══ */}
      <div className="flex flex-col gap-4 lg:sticky lg:top-32">
        {/* Main Image */}
        <div className="relative aspect-[4/5] bg-[#EEEAF0] rounded-[2rem] overflow-hidden group shadow-sm border border-[#9667E0]/10">
          {currentImage ? (
            <motion.img
              key={currentImageIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={currentImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#7A6F9A]">
              <ShoppingBag className="w-16 h-16 opacity-30" />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {discount > 0 && (
              <div className="bg-[#E53E3E] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
                Save {discount}%
              </div>
            )}
            {product.is_featured && (
              <div className="bg-[#1A1033] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
                Bestseller
              </div>
            )}
          </div>

          <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#7A6F9A] hover:text-[#9667E0] transition-colors">
            <Heart className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handlePrevImage}
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-lg flex items-center justify-center text-[#1A1033] hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextImage}
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-lg flex items-center justify-center text-[#1A1033] hover:bg-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIdx(idx)}
                className={`relative w-[70px] h-[80px] rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                  currentImageIdx === idx
                    ? 'border-[#9667E0]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img.image_url} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ═══ RIGHT: Product Info & Options ═══ */}
      <div className="flex flex-col gap-8">
        {/* Title & Price */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#F0B429] fill-[#F0B429]" />
              ))}
            </div>
            <span className="text-sm font-medium text-[#7A6F9A]">(Premium Quality)</span>
          </div>
          <h1 className="font-heading text-3xl md:text-[40px] font-bold text-[#1A1033] mb-4 leading-tight">
            {product.name || 'Product Name'}
          </h1>
          <div className="flex items-center gap-3">
            <p className="font-ui text-2xl font-bold text-[#9667E0]">
              {formatPrice(totalPrice ?? product.base_price)}
            </p>
            {product.original_price && (
              <p className="font-ui text-lg text-[#7A6F9A] line-through">
                {formatPrice(product.original_price)}
              </p>
            )}
            {discount > 0 && (
              <span className="px-2 py-1 bg-[#F0B429]/10 text-[#F0B429] text-xs font-bold rounded-md">
                {discount}% OFF
              </span>
            )}
          </div>
          {product.description && (
            <p className="mt-4 text-[#4A3F6B] font-body leading-relaxed">
              {product.description}
            </p>
          )}
        </div>

        <hr className="border-[#9667E0]/10" />

        {/* ═══ Dynamic Options ═══ */}
        {options.length > 0 && (
          <div className="flex flex-col gap-6">
            {options
              .filter((opt) => opt.is_active !== false && opt.is_active !== 0)
              .map((option) => (
                <OptionRenderer
                  key={option.id}
                  option={option}
                  value={selectedOptions[option.id]}
                  onChange={onOptionChange}
                  error={optionErrors[option.id]}
                />
              ))}
          </div>
        )}

        <hr className="border-[#9667E0]/10" />

        {/* ═══ Actions ═══ */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Quantity */}
            <div className="flex items-center gap-4 px-4 py-3 rounded-xl border border-[#D8CAF0] bg-white h-[52px]">
              <button
                onClick={() => !isPreview && onQuantityChange?.(Math.max(1, quantity - 1))}
                className="text-[#7A6F9A] hover:text-[#1A1033]"
                disabled={isPreview}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-[#1A1033] w-6 text-center">{quantity}</span>
              <button
                onClick={() => !isPreview && onQuantityChange?.(quantity + 1)}
                className="text-[#7A6F9A] hover:text-[#1A1033]"
                disabled={isPreview}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Buttons */}
            <Button
              variant="secondary"
              className="w-full sm:flex-1 h-[52px] bg-[#1A1033] text-white border-0 hover:bg-[#2A1B4E]"
              onClick={!isPreview ? onAddToCart : undefined}
              disabled={isPreview}
            >
              <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
            </Button>

            <Button
              variant="primary"
              className="w-full sm:flex-1 h-[52px]"
              onClick={!isPreview ? onBuyNow : undefined}
              disabled={isPreview}
            >
              <Zap className="w-4 h-4 mr-2" fill="currentColor" /> Buy Now
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex justify-center items-center gap-6 mt-4 text-[#7A6F9A] text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5" /> Premium Quality
            </span>
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5" /> Secure Checkout
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
