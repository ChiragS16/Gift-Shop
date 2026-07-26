import React from 'react';
import { Star, Upload, Type, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ProductPreview({ data }) {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Image Gallery */}
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#F6F4F9]">
        <img 
          src={data.image} 
          alt="Preview"
          className="w-full h-full object-cover"
        />
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {data.discount > 0 && (
            <div className="bg-[#E53E3E] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
              Save {data.discount}%
            </div>
          )}
          {data.stock < 5 && data.stock > 0 && (
            <div className="bg-[#F0B429] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
              Only {data.stock} left
            </div>
          )}
        </div>
        <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#7A6F9A]">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Product Info */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-4 h-4 text-[#F0B429] fill-[#F0B429]" />
          <span className="font-bold text-[#1A1033] text-sm">4.9</span>
          <span className="text-[#7A6F9A] text-sm">(120 reviews)</span>
        </div>
        <h2 className="font-heading font-bold text-2xl text-[#1A1033] mb-2">{data.name}</h2>
        
        <div className="flex items-end gap-3 mb-4">
          <span className="font-heading font-bold text-2xl text-[#9667E0]">
            Rs. {data.price?.toLocaleString()}
          </span>
          {data.originalPrice && (
            <span className="font-ui text-[#7A6F9A] line-through mb-1">
              Rs. {data.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        
        <p className="font-body text-[#4A3F6B] text-sm leading-relaxed mb-6">
          {data.description}
        </p>

        {/* Customization Options */}
        {data.isCustomizable && (
          <div className="space-y-4 mb-6">
            {data.allowPhotoUpload && (
              <div className="p-4 border-2 border-dashed border-[#D8CAF0] rounded-2xl flex flex-col items-center justify-center gap-2 bg-[#FAFAFE] cursor-pointer hover:border-[#9667E0] transition-colors">
                <Upload className="w-6 h-6 text-[#9667E0]" />
                <span className="font-ui font-medium text-sm text-[#4A3F6B]">Click to upload photo</span>
              </div>
            )}
            
            {data.allowCustomText && (
              <div className="relative">
                <Type className="absolute left-4 top-3.5 w-5 h-5 text-[#7A6F9A]" />
                <input 
                  type="text" 
                  placeholder="Enter custom text..." 
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:border-[#9667E0] font-ui text-[#1A1033]"
                />
              </div>
            )}

            {data.fontSelection && (
              <select className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:outline-none focus:border-[#9667E0] font-ui text-[#1A1033] bg-white">
                <option>Select Font Style</option>
                <option>Elegant Script</option>
                <option>Modern Sans</option>
                <option>Classic Serif</option>
              </select>
            )}
          </div>
        )}

        <Button 
          variant="primary" 
          className="w-full py-4 text-base"
          disabled={data.stock === 0}
        >
          {data.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}
