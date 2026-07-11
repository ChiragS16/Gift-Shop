import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Package,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useProducts, useDeleteProduct, useUpdateProductStatus } from '@/hooks/useProducts';
import { formatPrice } from '@/utils/priceEngine';

export function AdminProductList() {
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const updateStatus = useUpdateProductStatus();

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'draft' : 'active';
    await updateStatus.mutateAsync({ id, status: newStatus });
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Archive "${name}"? This will hide it from customers.`)) {
      await deleteProduct.mutateAsync(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4F9] pt-20">
      {/* Header */}
      <div className="bg-white border-b border-[#9667E0]/10 px-5 sm:px-8 py-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1033] to-[#4A3F6B] flex items-center justify-center shadow-lg">
              <Package className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-[#1A1033]">Products</h1>
              <p className="font-body text-xs text-[#7A6F9A]">{products.length} products</p>
            </div>
          </div>
          <Button
            variant="primary"
            className="gap-2"
            onClick={() => navigate('/admin/products/new')}
          >
            <Plus className="w-4 h-4" /> New Product
          </Button>
        </div>
      </div>

      {/* Product List */}
      <div className="max-w-[1200px] mx-auto p-5 sm:p-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#9667E0] animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#9667E0]/10">
            <Package className="w-12 h-12 text-[#D8CAF0] mx-auto mb-4" />
            <h3 className="font-heading font-bold text-lg text-[#1A1033] mb-2">No products yet</h3>
            <p className="text-sm text-[#7A6F9A] mb-6">Start by creating your first product.</p>
            <Button variant="primary" onClick={() => navigate('/admin/products/new')}>
              <Plus className="w-4 h-4 mr-2" /> Create Product
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#9667E0]/10 overflow-hidden">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-[1fr_120px_100px_100px_140px] gap-4 px-6 py-3 bg-[#F6F4F9] text-xs font-bold text-[#7A6F9A] uppercase tracking-wider">
              <span>Product</span>
              <span>Price</span>
              <span>Category</span>
              <span>Status</span>
              <span className="text-right">Actions</span>
            </div>

            {/* Table Rows */}
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="grid grid-cols-1 md:grid-cols-[1fr_120px_100px_100px_140px] gap-4 px-6 py-4 border-t border-[#9667E0]/5 items-center hover:bg-[#FAFAFE] transition-colors"
              >
                {/* Product */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F6F4F9] flex-shrink-0">
                    {product.thumbnail && (
                      <img src={product.thumbnail} alt="" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-sm text-[#1A1033] truncate">{product.name}</p>
                    <p className="text-xs text-[#7A6F9A] truncate">{product.slug}</p>
                  </div>
                </div>

                {/* Price */}
                <div>
                  <span className="font-ui font-bold text-sm text-[#1A1033]">
                    {formatPrice(product.base_price)}
                  </span>
                </div>

                {/* Category */}
                <div>
                  <span className="text-xs text-[#7A6F9A]">
                    {product.category_name || '—'}
                  </span>
                </div>

                {/* Status */}
                <div>
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    product.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : product.status === 'draft'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-gray-100 text-gray-500'
                  }`}>
                    {product.status}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 justify-end">
                  <button
                    onClick={() => handleToggleStatus(product.id, product.status)}
                    className="p-2 rounded-lg hover:bg-[#F6F4F9] text-[#7A6F9A] transition-colors"
                    title={product.status === 'active' ? 'Unpublish' : 'Publish'}
                  >
                    {product.status === 'active' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => navigate(`/admin/products/${product.id}/edit`)}
                    className="p-2 rounded-lg hover:bg-[#F6F4F9] text-[#7A6F9A] transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id, product.name)}
                    className="p-2 rounded-lg hover:bg-red-50 text-[#7A6F9A] hover:text-red-500 transition-colors"
                    title="Archive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
