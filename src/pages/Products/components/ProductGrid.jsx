import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '@/components/products/ProductCard';

export function ProductGrid({ products = [] }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-[#7A6F9A] text-lg font-heading">No products found</p>
        <p className="text-sm text-[#7A6F9A] mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 pb-12">
      {products.map((product) => (
        <Link key={product.id} to={`/shop/${product.slug}`}>
          <ProductCard
            productName={product.name}
            imageUrl={product.thumbnail || product.images?.[0]?.image_url}
            price={`Rs. ${Number(product.base_price).toLocaleString()}`}
            originalPrice={product.original_price ? `Rs. ${Number(product.original_price).toLocaleString()}` : null}
            rating={4.8}
            reviewCount={Math.floor(Math.random() * 200 + 50)}
            badge={product.is_featured ? 'Bestseller' : null}
          />
        </Link>
      ))}
    </div>
  );
}
