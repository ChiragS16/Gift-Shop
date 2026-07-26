import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/utils/priceEngine';

export function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  // Redirect if accessed directly without order data
  useEffect(() => {
    if (!orderData?.order_number) {
      const timer = setTimeout(() => navigate('/shop'), 3000);
      return () => clearTimeout(timer);
    }
  }, [orderData, navigate]);

  if (!orderData?.order_number) {
    return (
      <div className="min-h-screen bg-[#FAFAFE] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-xl font-bold text-[#1A1033] mb-2">No order data found</h2>
          <p className="text-sm text-[#7A6F9A]">Redirecting to shop...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FAFAFE]"
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16 lg:py-24">

        {/* Animated Success Icon */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
        >
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#8FA889] to-[#6B9E5E] flex items-center justify-center shadow-[0_8px_32px_rgba(107,158,94,0.3)]">
              <CheckCircle className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#8FA889]/30"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 1.5, repeat: 2, repeatType: 'loop' }}
            />
          </div>
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1033] mb-3">
            Thank You! 🎉
          </h1>
          <p className="text-[#7A6F9A] text-base max-w-md mx-auto leading-relaxed">
            Your order has been placed successfully. We're preparing your personalized gift with love!
          </p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          className="bg-white rounded-3xl border border-[#9667E0]/10 shadow-[0_4px_24px_rgba(150,103,224,0.05)] overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          {/* Order Number Banner */}
          <div className="bg-gradient-to-r from-[#1A1033] to-[#4A3F6B] px-6 py-5 text-center">
            <p className="text-[#C1A6F0] text-xs font-semibold uppercase tracking-widest mb-1">Order Number</p>
            <p className="text-white text-2xl font-bold font-heading tracking-wide">{orderData.order_number}</p>
          </div>

          {/* Items Summary */}
          <div className="p-6">
            <div className="flex flex-col gap-3 mb-5">
              {orderData.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-[#F6F4F9] last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#1A1033]">{item.product_name}</p>
                    <p className="text-xs text-[#7A6F9A]">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-[#1A1033]">{formatPrice(item.total_price)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-[#E8E4EE]">
              <span className="font-heading font-bold text-lg text-[#1A1033]">Total Paid</span>
              <span className="font-heading font-bold text-xl text-[#9667E0]">{formatPrice(orderData.total)}</span>
            </div>
          </div>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5 text-center">
            <Package className="w-6 h-6 text-[#3B82F6] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#1E40AF] mb-1">Estimated Delivery</p>
            <p className="text-xs text-[#3B82F6]">5-7 Business Days</p>
          </div>
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-5 text-center">
            <CheckCircle className="w-6 h-6 text-[#22C55E] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#166534] mb-1">Confirmation Email</p>
            <p className="text-xs text-[#22C55E]">Sent to your email</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
        >
          <Button
            onClick={() => navigate('/shop')}
            variant="primary"
            className="px-8 py-4 text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

      </div>
    </motion.div>
  );
}
