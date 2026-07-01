import React from 'react';
import { ProductCard } from '@/components/ui/ProductCard';
import { products } from '@/constants/products';

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
