import React from 'react';
import { ProductCard } from '@/components/ui/ProductCard';

// Mock Data
const products = [
  {
    id: 1,
    name: 'Classic Photo Frame Set',
    category: 'Photo Frames',
    price: 1299,
    originalPrice: 1599,
    discount: 18,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=400&h=500&fit=crop&auto=format',
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false
  },
  {
    id: 2,
    name: 'Luxury Velvet Hamper',
    category: 'Gift Hampers',
    price: 3499,
    originalPrice: null,
    discount: 0,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=500&fit=crop&auto=format',
    isBestseller: false,
    isCustomizable: false,
    isOutOfStock: false
  },
  {
    id: 3,
    name: 'Personalized Magic Mug',
    category: 'Mugs & Cups',
    price: 799,
    originalPrice: 999,
    discount: 20,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=500&fit=crop&auto=format',
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false
  },
  {
    id: 4,
    name: 'Engraved Silver Pendant',
    category: 'Jewelry',
    price: 2199,
    originalPrice: null,
    discount: 0,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1599643477874-5c866f4b16ed?w=400&h=500&fit=crop&auto=format',
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: true
  },
  {
    id: 5,
    name: 'Wooden Memory Box',
    category: 'Memory Boxes',
    price: 1899,
    originalPrice: 2299,
    discount: 17,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1589417976785-05e8dae4f62e?w=400&h=500&fit=crop&auto=format',
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false
  },
  {
    id: 6,
    name: 'Custom Neon Sign',
    category: 'Neon Signs',
    price: 4999,
    originalPrice: 5999,
    discount: 16,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be8078?w=400&h=500&fit=crop&auto=format',
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false
  }
];

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
