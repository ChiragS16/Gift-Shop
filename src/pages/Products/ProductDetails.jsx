import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  UploadCloud, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Zap,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Mock Product Data
const MOCK_PRODUCT = {
  id: 1,
  name: 'Classic Photo Frame Set',
  price: 1899,
  rating: 4.9,
  reviews: 128,
  description: 'Turn your favorite memories into a beautiful display. Our handcrafted wooden frames come with high-quality photo prints, ready to adorn your walls or desk.',
  images: [
    'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&h=750&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1583847268964-b28e5039f600?w=600&h=750&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1574519961608-8dcda83b2767?w=600&h=750&fit=crop&auto=format'
  ],
  sizes: ['Small (4x6")', 'Medium (5x7")', 'Large (8x10")'],
  themes: [
    { name: 'Natural Wood', color: '#D4B895' },
    { name: 'Classic Black', color: '#1A1A1A' },
    { name: 'Pristine White', color: '#F8F9FA' }
  ],
  fonts: ['Playfair Display', 'Dancing Script', 'Montserrat']
};

export function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(MOCK_PRODUCT.sizes[0]);
  const [selectedTheme, setSelectedTheme] = useState(MOCK_PRODUCT.themes[0]);
  const [selectedFont, setSelectedFont] = useState(MOCK_PRODUCT.fonts[0]);
  const [customText, setCustomText] = useState('');

  const handleNextImage = () => {
    setCurrentImageIdx((prev) => (prev + 1) % MOCK_PRODUCT.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIdx((prev) => (prev - 1 + MOCK_PRODUCT.images.length) % MOCK_PRODUCT.images.length);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-sm font-medium text-[#7A6F9A] hover:text-[#1A1033] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </button>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="flex flex-col gap-4 sticky top-32">
            {/* Main Image */}
            <div className="relative aspect-[4/5] bg-[#EEEAF0] rounded-[2rem] overflow-hidden group shadow-sm border border-[#9667E0]/10">
              <motion.img 
                key={currentImageIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={MOCK_PRODUCT.images[currentImageIdx]} 
                alt={MOCK_PRODUCT.name}
                className="w-full h-full object-cover"
              />
              
              {/* Slider Controls */}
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
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {MOCK_PRODUCT.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIdx(idx)}
                  className={`relative w-[70px] h-[80px] rounded-xl overflow-hidden shrink-0 border-2 transition-all ${currentImageIdx === idx ? 'border-[#9667E0]' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Info & Builder */}
          <div className="flex flex-col gap-8">
            
            {/* Title & Price */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(MOCK_PRODUCT.rating) ? 'text-[#F0B429] fill-[#F0B429]' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-[#7A6F9A]">({MOCK_PRODUCT.reviews} reviews)</span>
              </div>
              <h1 className="font-heading text-3xl md:text-[40px] font-bold text-[#1A1033] mb-4 leading-tight">
                {MOCK_PRODUCT.name}
              </h1>
              <p className="font-ui text-2xl font-bold text-[#9667E0]">
                PKR {MOCK_PRODUCT.price.toLocaleString()}
              </p>
              <p className="mt-4 text-[#4A3F6B] font-body leading-relaxed">
                {MOCK_PRODUCT.description}
              </p>
            </div>

            <hr className="border-[#9667E0]/10" />

            {/* Customization Options */}
            <div className="flex flex-col gap-6">
              
              {/* Photo Upload */}
              <div>
                <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">1. Upload Photo</h3>
                <div className="border-2 border-dashed border-[#D8CAF0] rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-[#FAFAFE] hover:bg-[#F6F4F9] transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-[#9667E0]/10 flex items-center justify-center text-[#9667E0]">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-[#1A1033]">Click to upload or drag & drop</p>
                    <p className="text-xs text-[#7A6F9A] mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                  </div>
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">2. Select Size</h3>
                <div className="flex flex-wrap gap-3">
                  {MOCK_PRODUCT.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        selectedSize === size 
                        ? 'bg-[#1A1033] text-white shadow-md' 
                        : 'bg-white border border-[#D8CAF0] text-[#4A3F6B] hover:border-[#9667E0]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme/Color Selection */}
              <div>
                <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">3. Choose Frame Color</h3>
                <div className="flex gap-4">
                  {MOCK_PRODUCT.themes.map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => setSelectedTheme(theme)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        selectedTheme.name === theme.name ? 'ring-2 ring-offset-2 ring-[#9667E0]' : ''
                      }`}
                      style={{ backgroundColor: theme.color }}
                      title={theme.name}
                    />
                  ))}
                </div>
              </div>

              {/* Personal Message */}
              <div>
                <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">4. Personal Message</h3>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter a name or short message..."
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:border-[#9667E0] focus:ring-2 focus:ring-[#9667E0]/10 outline-none transition-all resize-none h-24"
                  maxLength={100}
                />
              </div>

            </div>

            <hr className="border-[#9667E0]/10" />

            {/* Actions: Quantity & Buy */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Quantity */}
                <div className="flex items-center gap-4 px-4 py-3 rounded-xl border border-[#D8CAF0] bg-white h-[52px]">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-[#7A6F9A] hover:text-[#1A1033]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-[#1A1033] w-6 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-[#7A6F9A] hover:text-[#1A1033]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Buttons */}
                <Button variant="secondary" className="w-full sm:flex-1 h-[52px] bg-[#1A1033] text-white border-0 hover:bg-[#2A1B4E]" onClick={() => navigate('/cart')}>
                  <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
                </Button>
                
                <Button variant="primary" className="w-full sm:flex-1 h-[52px]" onClick={() => navigate('/cart')}>
                  <Zap className="w-4 h-4 mr-2" fill="currentColor" /> Buy Now
                </Button>
              </div>

              {/* Trust badges */}
              <div className="flex justify-center items-center gap-6 mt-4 text-[#7A6F9A] text-xs font-medium">
                <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> Premium Quality</span>
                <span className="flex items-center gap-1.5"><ShoppingBag className="w-3.5 h-3.5" /> Secure Checkout</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
