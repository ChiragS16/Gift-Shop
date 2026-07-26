import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './Button';

export function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      onClick={() => navigate(`/shop/${product.id}`)}
      className="group relative bg-white rounded-3xl p-4 shadow-sm border border-[#9667E0]/10 hover:shadow-xl hover:shadow-[#9667E0]/10 transition-all duration-300 cursor-pointer"
    >
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
        {product.isBestseller && (
          <div className="bg-[#1A1033] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            Bestseller
          </div>
        )}
        {product.discount > 0 && (
          <div className="bg-[#E53E3E] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            Save {product.discount}%
          </div>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={(e) => e.stopPropagation()}
        className="absolute top-6 right-6 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#7A6F9A] hover:text-[#E53E3E] transition-colors"
      >
        <Heart className="w-4 h-4" />
      </button>

      {/* Image Container */}
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-[#F6F4F9]">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.isOutOfStock && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white px-4 py-2 rounded-full font-bold text-sm text-[#1A1033] shadow-lg">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="px-1">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-[11px] font-body font-medium text-[#7A6F9A] uppercase tracking-wider">
            {product.category}
          </p>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#F0B429] fill-[#F0B429]" />
            <span className="text-[11px] font-bold text-[#1A1033]">{product.rating}</span>
          </div>
        </div>

        <h3 className="font-ui font-semibold text-[15px] text-[#1A1033] mb-2 line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <span className="font-ui font-bold text-[#9667E0] text-[15px]">
            Rs. {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="font-ui text-[12px] text-[#7A6F9A] line-through">
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <Button 
          variant="secondary" 
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-[#FAFAFE] border-[#E8E6F0] hover:bg-[#9667E0]/5 hover:border-[#9667E0]/20 text-[13px] py-2.5 disabled:opacity-50"
          disabled={product.isOutOfStock}
        >
          {product.isCustomizable ? 'Customize' : 'Add to Cart'}
        </Button>
      </div>
    </motion.div>
  );
}
