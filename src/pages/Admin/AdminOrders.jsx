import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, ChevronDown, ChevronUp, Loader2, Package } from 'lucide-react';
import { useOrders, useUpdateOrderStatus } from '@/hooks/useOrders';
import { formatPrice } from '@/utils/priceEngine';

const STATUS_COLORS = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-cyan-100 text-cyan-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const STATUS_OPTIONS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export function AdminOrders() {
  const { data: orders = [], isLoading } = useOrders();
  const updateStatus = useUpdateOrderStatus();
  const [expandedOrder, setExpandedOrder] = useState(null);

  const handleStatusChange = async (id, status) => {
    await updateStatus.mutateAsync({ id, status });
  };

  return (
    <div className="min-h-screen bg-[#F6F4F9] pt-20">
      {/* Header */}
      <div className="bg-white border-b border-[#9667E0]/10 px-5 sm:px-8 py-6">
        <div className="max-w-[1200px] mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1033] to-[#4A3F6B] flex items-center justify-center shadow-lg">
            <ClipboardList className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <div>
            <h1 className="font-heading font-bold text-xl text-[#1A1033]">Orders</h1>
            <p className="font-body text-xs text-[#7A6F9A]">{orders.length} total orders</p>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-[1200px] mx-auto p-5 sm:p-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#9667E0]/10">
            <Package className="w-12 h-12 text-[#D8CAF0] mx-auto mb-4" />
            <h3 className="font-heading font-bold text-lg text-[#1A1033] mb-2">No orders yet</h3>
            <p className="text-sm text-[#7A6F9A]">Orders will appear here when customers place them.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="bg-white rounded-2xl border border-[#9667E0]/10 overflow-hidden"
              >
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#FAFAFE] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-[#1A1033]">#{order.id}</span>
                    <span className="text-sm text-[#7A6F9A]">{order.customer_name}</span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${STATUS_COLORS[order.status] || ''}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-ui font-bold text-sm text-[#1A1033]">
                      {formatPrice(order.total)}
                    </span>
                    <span className="text-xs text-[#7A6F9A]">
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                    {expandedOrder === order.id ? (
                      <ChevronUp className="w-4 h-4 text-[#7A6F9A]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#7A6F9A]" />
                    )}
                  </div>
                </button>

                {/* Order Details */}
                {expandedOrder === order.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-5 border-t border-[#9667E0]/5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      {/* Customer Info */}
                      <div className="space-y-2 text-sm">
                        <h4 className="font-bold text-[#1A1033]">Customer</h4>
                        <p className="text-[#4A3F6B]">{order.customer_name}</p>
                        <p className="text-[#7A6F9A]">{order.customer_phone}</p>
                        {order.customer_email && <p className="text-[#7A6F9A]">{order.customer_email}</p>}
                        <p className="text-[#7A6F9A]">{order.shipping_address}</p>
                      </div>

                      {/* Status Update */}
                      <div className="space-y-2">
                        <h4 className="font-bold text-sm text-[#1A1033]">Update Status</h4>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D8CAF0] text-sm font-ui bg-white"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Order Items */}
                    {order.items && order.items.length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-bold text-sm text-[#1A1033] mb-2">Items</h4>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex justify-between items-start p-3 bg-[#F6F4F9] rounded-xl">
                              <div>
                                <p className="font-medium text-sm text-[#1A1033]">{item.product_name} × {item.quantity}</p>
                                {item.selected_options?.map((opt) => (
                                  <p key={opt.id} className="text-xs text-[#7A6F9A]">
                                    {opt.option_name}: {opt.value_label || opt.custom_value || '—'}
                                    {opt.price_modifier > 0 && ` (+${formatPrice(opt.price_modifier)})`}
                                  </p>
                                ))}
                              </div>
                              <span className="font-bold text-sm text-[#1A1033]">{formatPrice(item.total_price)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
