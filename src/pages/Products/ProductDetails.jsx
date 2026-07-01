import React, { useState, useEffect } from 'react';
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
import { products } from '@/constants/products';

export function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === parseInt(productId)) || products[0];

  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  
  // Dynamic options state
  const [selectedOptions, setSelectedOptions] = useState({});

  // Initialize selected options when product changes
  useEffect(() => {
    if (product?.options) {
      const initialOptions = {};
      product.options.forEach(opt => {
        initialOptions[opt.name] = opt.choices[0];
      });
      setSelectedOptions(initialOptions);
    }
  }, [product]);

  const handleNextImage = () => {
    setCurrentImageIdx((prev) => (prev + 1) % product.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleOptionChange = (optionName, choice) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: choice }));
  };

  if (!product) {
    return <div className="pt-24 pb-20 min-h-screen flex items-center justify-center">Product not found</div>;
  }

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
                src={product.images[currentImageIdx]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Slider Controls */}
              {product.images.length > 1 && (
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
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIdx(idx)}
                    className={`relative w-[70px] h-[80px] rounded-xl overflow-hidden shrink-0 border-2 transition-all ${currentImageIdx === idx ? 'border-[#9667E0]' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Builder */}
          <div className="flex flex-col gap-8">
            
            {/* Title & Price */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[#F0B429] fill-[#F0B429]' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-[#7A6F9A]">({product.reviews} reviews)</span>
              </div>
              <h1 className="font-heading text-3xl md:text-[40px] font-bold text-[#1A1033] mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <p className="font-ui text-2xl font-bold text-[#9667E0]">
                  PKR {product.price.toLocaleString()}
                </p>
                {product.originalPrice && (
                  <p className="font-ui text-lg text-[#7A6F9A] line-through">
                    PKR {product.originalPrice.toLocaleString()}
                  </p>
                )}
                {product.discount > 0 && (
                  <span className="px-2 py-1 bg-[#F0B429]/10 text-[#F0B429] text-xs font-bold rounded-md">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              <p className="mt-4 text-[#4A3F6B] font-body leading-relaxed">
                {product.description}
              </p>
            </div>

            <hr className="border-[#9667E0]/10" />

            {/* Customization Options */}
            {product.isCustomizable && (
              <div className="flex flex-col gap-6">
                
                {/* Photo Upload */}
                <div>
                  <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">Upload Photo (Optional)</h3>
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

                {/* Dynamic Options */}
                {product.options?.map((option, idx) => (
                  <div key={option.name}>
                    <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">Select {option.name}</h3>
                    <div className="flex flex-wrap gap-3">
                      {option.choices.map((choice) => (
                        <button
                          key={choice}
                          onClick={() => handleOptionChange(option.name, choice)}
                          className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            selectedOptions[option.name] === choice 
                            ? 'bg-[#1A1033] text-white shadow-md' 
                            : 'bg-white border border-[#D8CAF0] text-[#4A3F6B] hover:border-[#9667E0]'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Personal Message */}
                <div>
                  <h3 className="text-sm font-bold text-[#1A1033] uppercase tracking-wider mb-3">Personal Message (Optional)</h3>
                  <textarea
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Enter a name or short message..."
                    className="w-full px-4 py-3 rounded-xl border border-[#D8CAF0] focus:border-[#9667E0] focus:ring-2 focus:ring-[#9667E0]/10 outline-none transition-all resize-none h-24"
                    maxLength={100}
                  />
                </div>

              </div>
            )}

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
