import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/priceEngine';

export const CartPage = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');

  const shippingFee = cartTotal >= 2000 || cartTotal === 0 ? 0 : 200;
  const total = cartTotal + shippingFee;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FAFAFE]"
    >
      {/* Breadcrumb */}
      <div className="bg-[#EEEAF0] border-b border-[#D8CAF0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center gap-2 text-sm">
          <Link
            to="/shop"
            className="flex items-center gap-1.5 text-[#7A6F9A] hover:text-[#1A1033] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Products
          </Link>
          <span className="text-[#D8CAF0]">/</span>
          <span className="text-[#1A1033] font-medium">Shopping Cart</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
        <h1 className="font-serif text-[2rem] font-bold text-[#1A1033] mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Cart Items */}
          <div className="flex-2 w-full lg:min-w-[500px] flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-3xl border border-[#9667E0]/10 shadow-sm"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[#9667E0]/10">
                    <ShoppingBag className="w-7 h-7 text-[#9667E0]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1A1033] mb-2">Your Cart is Empty</h3>
                  <p className="text-sm text-[#7A6F9A] mb-8 max-w-[240px] leading-relaxed">
                    Looks like you haven't added any personalized gifts to your cart yet.
                  </p>
                  <Button onClick={() => navigate('/shop')} variant="primary" className="rounded-full">
                    Continue Gifting
                  </Button>
                </motion.div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    key={item.cart_id}
                    className="flex gap-4 p-4 bg-white border border-[#9667E0]/10 rounded-2xl shadow-sm relative group"
                  >
                    {/* Image */}
                    <div className="w-20 h-28 sm:w-24 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-gray-50">
                      {item.thumbnail && (
                        <img src={item.thumbnail} alt={item.product_name} className="w-full h-full object-cover" />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="pr-8">
                        <h4 className="font-serif text-base sm:text-lg font-bold text-[#1A1033] mb-1 line-clamp-2 leading-tight">
                          {item.product_name}
                        </h4>
                        {/* Selected Options */}
                        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs font-medium text-[#7A6F9A]">
                          {item.selected_options?.map((opt, idx) => (
                            <span key={idx}>
                              {opt.option_name}: {opt.value_label || opt.custom_value || '—'}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-3 p-1.5 rounded-lg border border-[#9667E0]/15 bg-gray-50 w-fit">
                          <button
                            onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-[#1A1033]"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </button>
                          <span className="text-sm font-bold text-[#1A1033] min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-[#1A1033]"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </button>
                        </div>

                        <span className="font-bold text-[#1A1033] text-base sm:text-lg">
                          {formatPrice(item.total_price)}
                        </span>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.cart_id)}
                      className="absolute top-3 right-3 p-2 rounded-full text-[#7A6F9A] hover:bg-red-50 hover:text-red-500 transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          {items.length > 0 && (
            <div className="flex-1 w-full lg:min-w-[340px] lg:max-w-[400px]">
              <div className="p-6 rounded-3xl bg-white border border-[#9667E0]/10 shadow-[0_4px_20px_rgba(150,103,224,0.03)] flex flex-col gap-4 sticky top-24">
                <h3 className="font-serif text-lg font-bold text-[#1A1033] border-b border-gray-100 pb-3">
                  Order Summary
                </h3>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between text-[#7A6F9A]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1A1033]">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#7A6F9A]">
                    <span>Shipping Fee</span>
                    <span className="font-semibold text-[#1A1033]">
                      {shippingFee === 0 ? (
                        <span className="text-[#8FA889]">Free</span>
                      ) : (
                        formatPrice(shippingFee)
                      )}
                    </span>
                  </div>

                  {shippingFee > 0 ? (
                    <div className="p-3 rounded-xl text-xs text-[#9667E0] bg-[#9667E0]/10 flex items-center gap-2 mt-1">
                      <span>📦 Add <strong>{formatPrice(2000 - cartTotal)}</strong> more for Free Shipping!</span>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl text-xs text-[#8FA889] bg-[#8FA889]/15 flex items-center gap-2 mt-1">
                      <span>🎉 Congrats! You qualified for Free Shipping!</span>
                    </div>
                  )}

                  <div className="mt-2 pt-4 border-t border-gray-100 flex justify-between text-lg font-bold text-[#1A1033]">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-[#9667E0]/20 outline-none focus:border-[#9667E0]/50 focus:ring-2 focus:ring-[#9667E0]/10 transition-all bg-transparent"
                    />
                    <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#EDE8F5] text-[#9667E0] hover:bg-[#E1D5F5] transition-colors">
                      Apply
                    </button>
                  </div>
                  <Button onClick={() => navigate('/checkout')} variant="primary" className="w-full mt-2 py-4 flex items-center justify-center gap-2 text-sm shadow-[0_4px_12px_rgba(26,16,51,0.15)]">
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
