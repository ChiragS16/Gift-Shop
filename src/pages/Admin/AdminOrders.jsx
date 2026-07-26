import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList, Loader2, Package, Search, Eye, Archive,
  ArchiveRestore, Trash2, X, AlertTriangle,
} from 'lucide-react';
import { useOrders, useArchiveOrder, useUnarchiveOrder, useDeleteOrder } from '@/hooks/useOrders';
import { formatPrice } from '@/utils/priceEngine';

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

function formatStatus(status) {
  return (status || '').replace(/_/g, ' ');
}

export function AdminOrders() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('active'); // 'active' | 'archived'
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteModalId, setDeleteModalId] = useState(null);

  const { data: orders = [], isLoading } = useOrders({
    archived: tab === 'archived' ? 'true' : undefined,
    search: search || undefined,
    status: statusFilter || undefined,
  });

  const archiveOrder = useArchiveOrder();
  const unarchiveOrder = useUnarchiveOrder();
  const deleteOrder = useDeleteOrder();

  const handleArchive = async (e, id) => {
    e.stopPropagation();
    await archiveOrder.mutateAsync(id);
  };

  const handleUnarchive = async (e, id) => {
    e.stopPropagation();
    await unarchiveOrder.mutateAsync(id);
  };

  const handleDelete = async () => {
    if (!deleteModalId) return;
    await deleteOrder.mutateAsync(deleteModalId);
    setDeleteModalId(null);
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
            <p className="font-body text-xs text-[#7A6F9A]">{orders.length} {tab === 'archived' ? 'archived' : 'active'} orders</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto p-5 sm:p-8">

        {/* Tabs */}
        <div className="flex gap-1 bg-[#EDE8F5] rounded-xl p-1 mb-6 w-fit">
          <button
            onClick={() => { setTab('active'); setSearch(''); setStatusFilter(''); }}
            className={`px-5 py-2 rounded-lg text-sm font-ui font-semibold transition-all ${
              tab === 'active'
                ? 'bg-white text-[#1A1033] shadow-sm'
                : 'text-[#7A6F9A] hover:text-[#1A1033]'
            }`}
          >
            Active Orders
          </button>
          <button
            onClick={() => { setTab('archived'); setSearch(''); setStatusFilter(''); }}
            className={`px-5 py-2 rounded-lg text-sm font-ui font-semibold transition-all ${
              tab === 'archived'
                ? 'bg-white text-[#1A1033] shadow-sm'
                : 'text-[#7A6F9A] hover:text-[#1A1033]'
            }`}
          >
            Archived
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B0CC]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order #, name, phone..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CAF0] text-sm font-body bg-white outline-none focus:border-[#9667E0] focus:ring-2 focus:ring-[#9667E0]/10 transition-all"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-[#D8CAF0] text-sm font-ui bg-white outline-none focus:border-[#9667E0]"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="in_production">In Production</option>
            <option value="ready">Ready</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Orders List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#9667E0]/10">
            <Package className="w-12 h-12 text-[#D8CAF0] mx-auto mb-4" />
            <h3 className="font-heading font-bold text-lg text-[#1A1033] mb-2">
              {tab === 'archived' ? 'No archived orders' : 'No orders yet'}
            </h3>
            <p className="text-sm text-[#7A6F9A]">
              {tab === 'archived' ? 'Archived orders will appear here.' : 'Orders will appear here when customers place them.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
                className="bg-white rounded-2xl border border-[#9667E0]/10 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 gap-3">
                  {/* Order Info */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-sm font-bold text-[#9667E0] font-ui">
                      {order.order_number || `#${order.id}`}
                    </span>
                    <span className="text-sm font-semibold text-[#1A1033]">{order.customer_name}</span>
                    <span className="text-xs text-[#7A6F9A]">{order.customer_phone}</span>
                    {order.customer_email && (
                      <span className="text-xs text-[#7A6F9A] hidden lg:inline">{order.customer_email}</span>
                    )}
                  </div>

                  {/* Status + Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Order Status Badge */}
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                      {formatStatus(order.status)}
                    </span>

                    {/* Payment Badge */}
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${PAYMENT_STATUS_COLORS[order.payment_status] || 'bg-gray-100 text-gray-600'}`}>
                      {order.payment_status || 'unpaid'}
                    </span>

                    {/* Total */}
                    <span className="font-ui font-bold text-sm text-[#1A1033] min-w-[70px] text-right">
                      {formatPrice(order.total)}
                    </span>

                    {/* Date */}
                    <span className="text-xs text-[#7A6F9A] min-w-[80px] text-right">
                      {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })}
                    </span>

                    {/* Actions */}
                    <div className="flex items-center gap-1 ml-2">
                      <button
                        onClick={() => navigate(`/admin/orders/${order.id}`)}
                        className="p-2 rounded-lg text-[#7A6F9A] hover:bg-[#9667E0]/10 hover:text-[#9667E0] transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {tab === 'active' ? (
                        <button
                          onClick={(e) => handleArchive(e, order.id)}
                          className="p-2 rounded-lg text-[#7A6F9A] hover:bg-amber-50 hover:text-amber-600 transition-colors"
                          title="Archive"
                          disabled={archiveOrder.isPending}
                        >
                          <Archive className="w-4 h-4" />
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={(e) => handleUnarchive(e, order.id)}
                            className="p-2 rounded-lg text-[#7A6F9A] hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            title="Unarchive"
                            disabled={unarchiveOrder.isPending}
                          >
                            <ArchiveRestore className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); setDeleteModalId(order.id); }}
                            className="p-2 rounded-lg text-[#7A6F9A] hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Delete Permanently"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModalId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteModalId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#1A1033] text-center mb-2">
                Delete Permanently?
              </h3>
              <p className="text-sm text-[#7A6F9A] text-center mb-6 leading-relaxed">
                This action is permanent and cannot be undone. The order, all items, customization options, and temporary files will be permanently removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModalId(null)}
                  className="flex-1 px-4 py-3 rounded-xl border border-[#D8CAF0] text-sm font-ui font-semibold text-[#7A6F9A] hover:bg-[#F6F4F9] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleteOrder.isPending}
                  className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white text-sm font-ui font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {deleteOrder.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
