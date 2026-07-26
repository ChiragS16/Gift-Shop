import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, User, MapPin, Package, CreditCard, Mail,
  Loader2, RotateCcw, Archive, ArchiveRestore,
  CheckCircle, XCircle, Clock, FileText,
} from 'lucide-react';
import { useOrder, useUpdateOrderStatus, useArchiveOrder, useUnarchiveOrder, useResendVendorEmail, useResendCustomerEmail } from '@/hooks/useOrders';
import { formatPrice } from '@/utils/priceEngine';
import { Button } from '@/components/ui/Button';

const STATUS_COLORS = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  in_production: 'bg-purple-100 text-purple-700',
  ready: 'bg-cyan-100 text-cyan-700',
  shipped: 'bg-sky-100 text-sky-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const PAYMENT_STATUS_COLORS = {
  unpaid: 'bg-gray-100 text-gray-600',
  paid: 'bg-emerald-100 text-emerald-700',
  failed: 'bg-red-100 text-red-700',
  refunded: 'bg-orange-100 text-orange-700',
};

const EMAIL_ICONS = {
  sent: <CheckCircle className="w-4 h-4 text-green-600" />,
  failed: <XCircle className="w-4 h-4 text-red-600" />,
  pending: <Clock className="w-4 h-4 text-amber-600" />,
  skipped: <XCircle className="w-4 h-4 text-gray-400" />,
};

const STATUS_OPTIONS = ['pending', 'confirmed', 'in_production', 'ready', 'shipped', 'delivered', 'cancelled'];

function formatStatus(status) {
  return (status || '').replace(/_/g, ' ');
}

function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

const sectionClass = 'bg-white rounded-2xl border border-[#9667E0]/10 p-5 shadow-[0_2px_8px_rgba(150,103,224,0.02)]';
const sectionTitleClass = 'flex items-center gap-2 mb-4';
const sectionIconClass = 'w-7 h-7 rounded-lg bg-[#9667E0]/10 flex items-center justify-center';
const labelClass = 'text-xs text-[#7A6F9A] font-ui';
const valueClass = 'text-sm text-[#1A1033] font-semibold';

export function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, isLoading } = useOrder(parseInt(id));
  const updateStatus = useUpdateOrderStatus();
  const archiveOrder = useArchiveOrder();
  const unarchiveOrder = useUnarchiveOrder();
  const resendVendor = useResendVendorEmail();
  const resendCustomer = useResendCustomerEmail();
  const [statusMsg, setStatusMsg] = useState('');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F6F4F9] pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F6F4F9] pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading font-bold text-xl text-[#1A1033] mb-2">Order not found</h2>
          <Button onClick={() => navigate('/admin/orders')} variant="ghost">← Back to Orders</Button>
        </div>
      </div>
    );
  }

  const addressParts = [
    order.address_line_1 || order.shipping_address,
    order.address_line_2,
    order.city,
    order.state,
    order.postal_code,
    order.country,
  ].filter(Boolean);

  const handleStatusChange = async (newStatus) => {
    await updateStatus.mutateAsync({ id: order.id, status: newStatus });
  };

  const handleResendVendor = async () => {
    setStatusMsg('');
    try {
      await resendVendor.mutateAsync(order.id);
      setStatusMsg('Vendor email sent successfully!');
    } catch {
      setStatusMsg('Failed to send vendor email.');
    }
  };

  const handleResendCustomer = async () => {
    setStatusMsg('');
    try {
      await resendCustomer.mutateAsync(order.id);
      setStatusMsg('Customer email sent successfully!');
    } catch {
      setStatusMsg('Failed to send customer email.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4F9] pt-20">
      {/* Header */}
      <div className="bg-white border-b border-[#9667E0]/10 px-5 sm:px-8 py-5">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/orders')}
              className="p-2 rounded-xl text-[#7A6F9A] hover:bg-[#F6F4F9] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-heading font-bold text-xl text-[#1A1033]">
                Order {order.order_number || `#${order.id}`}
              </h1>
              <p className="font-body text-xs text-[#7A6F9A]">
                Placed on {formatDate(order.created_at)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${STATUS_COLORS[order.status] || ''}`}>
              {formatStatus(order.status)}
            </span>
            <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${PAYMENT_STATUS_COLORS[order.payment_status] || ''}`}>
              {order.payment_status || 'unpaid'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* ── Main Content (2 cols) ─────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Customer Information */}
            <div className={sectionClass}>
              <div className={sectionTitleClass}>
                <div className={sectionIconClass}><User className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                <h2 className="font-heading font-bold text-base text-[#1A1033]">Customer Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><p className={labelClass}>Name</p><p className={valueClass}>{order.customer_name}</p></div>
                <div><p className={labelClass}>Email</p><p className={valueClass}>{order.customer_email || '—'}</p></div>
                <div><p className={labelClass}>Phone</p><p className={valueClass}>{order.customer_phone}</p></div>
                <div><p className={labelClass}>Alt Phone</p><p className={valueClass}>{order.customer_phone_alt || '—'}</p></div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className={sectionClass}>
              <div className={sectionTitleClass}>
                <div className={sectionIconClass}><MapPin className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                <h2 className="font-heading font-bold text-base text-[#1A1033]">Shipping Address</h2>
              </div>
              <p className="text-sm text-[#1A1033] leading-relaxed">
                {addressParts.join(', ')}
              </p>
            </div>

            {/* Products */}
            <div className={sectionClass}>
              <div className={sectionTitleClass}>
                <div className={sectionIconClass}><Package className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                <h2 className="font-heading font-bold text-base text-[#1A1033]">Products</h2>
              </div>
              <div className="space-y-4">
                {order.items?.map((item) => (
                  <div key={item.id} className="p-4 bg-[#F6F4F9] rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-sm text-[#1A1033]">{item.product_name}</p>
                        <p className="text-xs text-[#7A6F9A]">Qty: {item.quantity} × {formatPrice(item.unit_price)}</p>
                      </div>
                      <span className="font-bold text-sm text-[#1A1033]">{formatPrice(item.total_price)}</span>
                    </div>

                    {/* Customization Options */}
                    {item.selected_options?.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#E8E4EE]">
                        <p className="text-[10px] font-bold text-[#9667E0] uppercase tracking-widest mb-2">Customization</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.selected_options.map((opt) => (
                            <div key={opt.id} className="flex items-start gap-2">
                              <span className="text-xs text-[#7A6F9A] min-w-[80px]">{opt.option_name}:</span>
                              <span className="text-xs text-[#1A1033] font-medium">
                                {opt.value_label || opt.custom_value || '—'}
                                {opt.price_modifier > 0 && (
                                  <span className="text-[#9667E0] ml-1">(+{formatPrice(opt.price_modifier)})</span>
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Order Notes */}
            {order.notes && (
              <div className={sectionClass}>
                <div className={sectionTitleClass}>
                  <div className={sectionIconClass}><FileText className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                  <h2 className="font-heading font-bold text-base text-[#1A1033]">Customer Notes</h2>
                </div>
                <div className="p-3 bg-[#FFF7ED] border border-[#FED7AA] rounded-xl text-sm text-[#92400E] leading-relaxed">
                  {order.notes}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar (1 col) ──────────────────────────────── */}
          <div className="flex flex-col gap-5">

            {/* Update Status */}
            <div className={sectionClass}>
              <h3 className="font-heading font-bold text-base text-[#1A1033] mb-3">Update Status</h3>
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                disabled={updateStatus.isPending}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CAF0] text-sm font-ui bg-white outline-none focus:border-[#9667E0] capitalize"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{formatStatus(s)}</option>
                ))}
              </select>
            </div>

            {/* Payment Information */}
            <div className={sectionClass}>
              <div className={sectionTitleClass}>
                <div className={sectionIconClass}><CreditCard className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                <h2 className="font-heading font-bold text-base text-[#1A1033]">Payment</h2>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className={labelClass}>Subtotal</span>
                  <span className={valueClass}>{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className={labelClass}>Shipping</span>
                  <span className={valueClass}>{order.shipping_fee > 0 ? formatPrice(order.shipping_fee) : 'Free'}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between">
                    <span className={labelClass}>Discount</span>
                    <span className="text-sm text-red-600 font-semibold">-{formatPrice(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-[#E8E4EE]">
                  <span className="font-bold text-[#1A1033]">Total</span>
                  <span className="font-bold text-lg text-[#1A1033]">{formatPrice(order.total)}</span>
                </div>
                {order.razorpay_payment_id && (
                  <div className="pt-3 border-t border-[#F6F4F9]">
                    <p className={labelClass}>Razorpay Payment ID</p>
                    <p className="text-xs text-[#4A3F6B] font-mono mt-0.5 break-all">{order.razorpay_payment_id}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Email Status */}
            <div className={sectionClass}>
              <div className={sectionTitleClass}>
                <div className={sectionIconClass}><Mail className="w-3.5 h-3.5 text-[#9667E0]" /></div>
                <h2 className="font-heading font-bold text-base text-[#1A1033]">Email Status</h2>
              </div>

              {statusMsg && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-[#9667E0] bg-[#9667E0]/10 rounded-lg p-2 mb-3 text-center"
                >
                  {statusMsg}
                </motion.p>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {EMAIL_ICONS[order.vendor_email_status] || EMAIL_ICONS.pending}
                    <span className="text-sm text-[#1A1033]">Vendor</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      order.vendor_email_status === 'sent' ? 'bg-green-100 text-green-700' :
                      order.vendor_email_status === 'failed' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {order.vendor_email_status || 'pending'}
                    </span>
                  </div>
                  <button
                    onClick={handleResendVendor}
                    disabled={resendVendor.isPending}
                    className="p-1.5 rounded-lg text-[#7A6F9A] hover:bg-[#9667E0]/10 hover:text-[#9667E0] transition-colors"
                    title="Resend Vendor Email"
                  >
                    {resendVendor.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RotateCcw className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {EMAIL_ICONS[order.customer_email_status] || EMAIL_ICONS.pending}
                    <span className="text-sm text-[#1A1033]">Customer</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      order.customer_email_status === 'sent' ? 'bg-green-100 text-green-700' :
                      order.customer_email_status === 'failed' ? 'bg-red-100 text-red-700' :
                      order.customer_email_status === 'skipped' ? 'bg-gray-100 text-gray-500' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {order.customer_email_status || 'pending'}
                    </span>
                  </div>
                  {order.customer_email && (
                    <button
                      onClick={handleResendCustomer}
                      disabled={resendCustomer.isPending}
                      className="p-1.5 rounded-lg text-[#7A6F9A] hover:bg-[#9667E0]/10 hover:text-[#9667E0] transition-colors"
                      title="Resend Customer Email"
                    >
                      {resendCustomer.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <RotateCcw className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className={sectionClass}>
              <h3 className="font-heading font-bold text-base text-[#1A1033] mb-3">Actions</h3>
              <div className="flex flex-col gap-2">
                {order.is_archived ? (
                  <button
                    onClick={() => unarchiveOrder.mutateAsync(order.id)}
                    disabled={unarchiveOrder.isPending}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8CAF0] text-sm font-ui font-semibold text-[#4A3F6B] hover:bg-[#F6F4F9] transition-colors"
                  >
                    <ArchiveRestore className="w-4 h-4" />
                    Unarchive Order
                  </button>
                ) : (
                  <button
                    onClick={() => archiveOrder.mutateAsync(order.id)}
                    disabled={archiveOrder.isPending}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8CAF0] text-sm font-ui font-semibold text-[#4A3F6B] hover:bg-[#F6F4F9] transition-colors"
                  >
                    <Archive className="w-4 h-4" />
                    Archive Order
                  </button>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className={sectionClass}>
              <h3 className="font-heading font-bold text-base text-[#1A1033] mb-3">Timeline</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#9667E0] mt-1.5 shrink-0" />
                  <div>
                    <p className="text-[#1A1033] font-medium">Order Created</p>
                    <p className="text-xs text-[#7A6F9A]">{formatDate(order.created_at)}</p>
                  </div>
                </div>
                {order.updated_at !== order.created_at && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#72DDF7] mt-1.5 shrink-0" />
                    <div>
                      <p className="text-[#1A1033] font-medium">Last Updated</p>
                      <p className="text-xs text-[#7A6F9A]">{formatDate(order.updated_at)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
