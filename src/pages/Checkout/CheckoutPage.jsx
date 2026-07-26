import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  MapPin,
  User,
  Phone,
  Mail,
  FileText,
  Loader2,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/hooks/useCheckout';
import { formatPrice } from '@/utils/priceEngine';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

const inputClass = 'w-full px-4 py-3 text-sm rounded-xl border border-[#D8CAF0] bg-white outline-none focus:border-[#9667E0] focus:ring-2 focus:ring-[#9667E0]/10 transition-all font-body text-[#1A1033] placeholder:text-[#B8B0CC]';
const labelClass = 'block text-xs font-semibold text-[#4A3F6B] mb-1.5 font-ui';
const errorClass = 'text-xs text-red-500 mt-1 font-body';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, cartTotal, clearCart } = useCart();
  const checkout = useCheckout();
  const [paymentStep, setPaymentStep] = useState('form'); // 'form' | 'processing' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const shippingFee = cartTotal >= 2000 || cartTotal === 0 ? 0 : 200;
  const total = cartTotal + shippingFee;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      customer_name: '',
      customer_email: '',
      customer_phone: '',
      customer_phone_alt: '',
      address_line_1: '',
      address_line_2: '',
      city: '',
      state: '',
      postal_code: '',
      country: 'India',
      notes: '',
    },
  });

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-[#FAFAFE] flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-[#1A1033] mb-3">Your cart is empty</h2>
          <p className="text-sm text-[#7A6F9A] mb-6">Add some products before checkout.</p>
          <Button onClick={() => navigate('/shop')} variant="primary">
            Browse Products
          </Button>
        </div>
      </motion.div>
    );
  }

  const onSubmit = async (formData) => {
    setPaymentStep('processing');
    setErrorMessage('');

    // Collect upload tokens from cart items
    const uploadToken = items
      .flatMap(item => item.selected_options || [])
      .find(opt => opt.upload_token)?.upload_token || null;

    const orderData = {
      ...formData,
      subtotal: cartTotal,
      shipping_fee: shippingFee,
      discount: 0,
      total,
      upload_token: uploadToken,
      items: items.map(item => ({
        product_id: item.product_id,
        product_name: item.product_name,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.total_price,
        selected_options: (item.selected_options || []).map(opt => ({
          option_id: opt.option_id,
          option_name: opt.option_name || '',
          value_id: opt.value_id || null,
          value_label: opt.value_label || null,
          custom_value: opt.custom_value || null,
          file_url: opt.file_url || null,
          price_modifier: opt.price_modifier || 0,
        })),
      })),
    };

    try {
      const result = await checkout.mutateAsync({
        orderData,
        onRazorpayOpen: () => setPaymentStep('form'),
      });

      // Success — clear cart and redirect
      clearCart();
      navigate('/order-success', {
        state: {
          order_number: result.order_number,
          total,
          items: items.map(i => ({ product_name: i.product_name, quantity: i.quantity, total_price: i.total_price })),
        },
      });
    } catch (error) {
      setPaymentStep('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    }
  };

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
            to="/cart"
            className="flex items-center gap-1.5 text-[#7A6F9A] hover:text-[#1A1033] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Cart
          </Link>
          <span className="text-[#D8CAF0]">/</span>
          <span className="text-[#1A1033] font-medium">Checkout</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
        <h1 className="font-heading text-[2rem] font-bold text-[#1A1033] mb-8">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Left: Customer Details Form ─────────────────────── */}
          <div className="flex-2 w-full lg:min-w-[500px] flex flex-col gap-6">

            {/* Customer Info Section */}
            <div className="bg-white rounded-3xl border border-[#9667E0]/10 p-6 shadow-[0_2px_12px_rgba(150,103,224,0.03)]">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#9667E0]/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#9667E0]" />
                </div>
                <h2 className="font-heading text-lg font-bold text-[#1A1033]">Customer Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Full Name *</label>
                  <input
                    {...register('customer_name', { required: 'Name is required' })}
                    className={inputClass}
                    placeholder="Enter your full name"
                  />
                  {errors.customer_name && <p className={errorClass}>{errors.customer_name.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B0CC]" />
                    <input
                      {...register('customer_email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                      })}
                      type="email"
                      className={`${inputClass} pl-10`}
                      placeholder="your@email.com"
                    />
                  </div>
                  {errors.customer_email && <p className={errorClass}>{errors.customer_email.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B0CC]" />
                    <input
                      {...register('customer_phone', {
                        required: 'Phone is required',
                        minLength: { value: 10, message: 'Enter a valid phone number' },
                      })}
                      type="tel"
                      className={`${inputClass} pl-10`}
                      placeholder="9876543210"
                    />
                  </div>
                  {errors.customer_phone && <p className={errorClass}>{errors.customer_phone.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Alternate Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B0CC]" />
                    <input
                      {...register('customer_phone_alt')}
                      type="tel"
                      className={`${inputClass} pl-10`}
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address Section */}
            <div className="bg-white rounded-3xl border border-[#9667E0]/10 p-6 shadow-[0_2px_12px_rgba(150,103,224,0.03)]">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#9667E0]/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#9667E0]" />
                </div>
                <h2 className="font-heading text-lg font-bold text-[#1A1033]">Shipping Address</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Address Line 1 *</label>
                  <input
                    {...register('address_line_1', { required: 'Address is required' })}
                    className={inputClass}
                    placeholder="House/Flat no., Building, Street"
                  />
                  {errors.address_line_1 && <p className={errorClass}>{errors.address_line_1.message}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Address Line 2</label>
                  <input
                    {...register('address_line_2')}
                    className={inputClass}
                    placeholder="Landmark, Area (Optional)"
                  />
                </div>

                <div>
                  <label className={labelClass}>City *</label>
                  <input
                    {...register('city', { required: 'City is required' })}
                    className={inputClass}
                    placeholder="City"
                  />
                  {errors.city && <p className={errorClass}>{errors.city.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>State *</label>
                  <select
                    {...register('state', { required: 'State is required' })}
                    className={inputClass}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && <p className={errorClass}>{errors.state.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Pincode *</label>
                  <input
                    {...register('postal_code', {
                      required: 'Pincode is required',
                      pattern: { value: /^\d{6}$/, message: 'Enter a valid 6-digit pincode' },
                    })}
                    className={inputClass}
                    placeholder="400001"
                    maxLength={6}
                  />
                  {errors.postal_code && <p className={errorClass}>{errors.postal_code.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Country</label>
                  <input
                    {...register('country')}
                    className={`${inputClass} bg-[#F6F4F9]`}
                    readOnly
                    value="India"
                  />
                </div>
              </div>
            </div>

            {/* Order Notes */}
            <div className="bg-white rounded-3xl border border-[#9667E0]/10 p-6 shadow-[0_2px_12px_rgba(150,103,224,0.03)]">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#9667E0]/10 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#9667E0]" />
                </div>
                <h2 className="font-heading text-lg font-bold text-[#1A1033]">Order Notes</h2>
              </div>
              <textarea
                {...register('notes')}
                className={`${inputClass} min-h-[100px] resize-y`}
                placeholder="Special instructions (e.g., 'Please keep the text centered')"
              />
            </div>
          </div>

          {/* ── Right: Order Summary ──────────────────────────── */}
          <div className="flex-1 w-full lg:min-w-[340px] lg:max-w-[420px]">
            <div className="sticky top-24 flex flex-col gap-4">

              {/* Order Summary */}
              <div className="p-6 rounded-3xl bg-white border border-[#9667E0]/10 shadow-[0_4px_20px_rgba(150,103,224,0.03)]">
                <h3 className="font-heading text-lg font-bold text-[#1A1033] border-b border-gray-100 pb-3 mb-4">
                  Order Summary
                </h3>

                {/* Items */}
                <div className="flex flex-col gap-3 mb-4">
                  {items.map((item) => (
                    <div key={item.cart_id} className="flex items-start gap-3">
                      {item.thumbnail && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-50">
                          <img src={item.thumbnail} alt={item.product_name} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1A1033] truncate">{item.product_name}</p>
                        <p className="text-xs text-[#7A6F9A]">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-bold text-[#1A1033] shrink-0">{formatPrice(item.total_price)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 flex flex-col gap-2.5 text-sm">
                  <div className="flex justify-between text-[#7A6F9A]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1A1033]">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#7A6F9A]">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#1A1033]">
                      {shippingFee === 0 ? <span className="text-[#8FA889]">Free</span> : formatPrice(shippingFee)}
                    </span>
                  </div>
                  <div className="mt-2 pt-3 border-t border-gray-100 flex justify-between text-lg font-bold text-[#1A1033]">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {paymentStep === 'error' && errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
                >
                  {errorMessage}
                </motion.div>
              )}

              {/* Pay Button */}
              <Button
                type="submit"
                variant="primary"
                disabled={checkout.isPending}
                className="w-full py-4 flex items-center justify-center gap-2.5 text-sm shadow-[0_4px_16px_rgba(150,103,224,0.25)]"
              >
                {checkout.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Pay {formatPrice(total)}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 text-xs text-[#7A6F9A]">
                <Lock className="w-3.5 h-3.5" />
                <span>Secured by Razorpay • 256-bit SSL Encryption</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
