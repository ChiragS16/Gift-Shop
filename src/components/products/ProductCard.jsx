import React from 'react';
import { Heart, Star } from 'lucide-react';
import { cn } from '@/utils/cn';

const BADGE_STYLES = {
  Bestseller: 'bg-[#1A1033] text-white',
  New: 'bg-[#72DDF7] text-[#1A1033]',
  Trending: 'bg-[#8090F1] text-white',
  Sale: 'bg-[#9667E0] text-white',
  Popular: 'bg-[#C1A6F0] text-[#1A1033]'
};

export function ProductCard({ 
  productName, 
  imageUrl, 
  price, 
  originalPrice, 
  rating, 
  reviewCount, 
  badge 
}) {
  return (
    <div className="group rounded-[16px] overflow-hidden transition-shadow duration-300 hover:shadow-xl bg-white border border-[#9667E0]/10 flex flex-col w-full">
      {/* Image Section */}
      <div className="relative overflow-hidden aspect-[4/5]">
        <img 
          src={imageUrl} 
          alt={productName} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {badge && (
          <span className={cn("absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-ui font-medium", BADGE_STYLES[badge])}>
            {badge}
          </span>
        )}

        <button className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 bg-white/90 shadow-sm">
          <Heart className="w-[14px] text-[#7A6F9A]" strokeWidth={2} />
        </button>
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col flex-grow">
        <p className="mb-1 line-clamp-1 font-heading font-semibold text-[0.93rem] text-[#1A1033]">
          {productName}
        </p>
        
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-[11px] h-[11px] text-[#F0B429] fill-[#F0B429]" />
          <span className="font-body text-[11px] text-[#7A6F9A]">
            {rating} ({reviewCount})
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="font-ui font-bold text-[0.95rem] text-[#1A1033]">
              {price}
            </span>
            {originalPrice && (
              <span className="font-body text-[11px] text-[#7A6F9A] line-through">
                {originalPrice}
              </span>
            )}
          </div>

          <button className="px-4 py-1.5 rounded-full text-[11px] font-ui font-medium transition-opacity duration-200 hover:opacity-85 bg-gradient-primary text-white shadow-md shadow-[#9667E0]/20">
            Customize
          </button>
        </div>
      </div>
    </div>
  );
}
