import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { useProducts } from '@/hooks/useProducts';

// Static fallback for when API is not available
const STATIC_FEATURED = [
  {
    productName: 'Personalized Love Photo Frame',
    imageUrl: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500&h=600&fit=crop&auto=format',
    badge: 'Bestseller',
    rating: '4.9',
    reviewCount: '324',
    price: 'PKR 1,299',
    originalPrice: 'PKR 1,799'
  },
  {
    productName: 'Custom Engraved Gift Hamper',
    imageUrl: 'https://images.unsplash.com/photo-1625552186152-668cd2f0b707?w=500&h=600&fit=crop&auto=format',
    badge: 'New',
    rating: '4.8',
    reviewCount: '189',
    price: 'PKR 2,899',
    originalPrice: 'PKR 3,499'
  },
  {
    productName: 'Rose Gold Memory Box',
    imageUrl: 'https://images.unsplash.com/photo-1637575587720-152b0471d747?w=500&h=600&fit=crop&auto=format',
    badge: 'Trending',
    rating: '4.7',
    reviewCount: '92',
    price: 'PKR 1,899'
  },
  {
    productName: 'Custom Birth Flower Print',
    imageUrl: 'https://images.unsplash.com/photo-1694395998828-d3dc988895a9?w=500&h=600&fit=crop&auto=format',
    badge: 'Sale',
    rating: '4.9',
    reviewCount: '450',
    price: 'PKR 799',
    originalPrice: 'PKR 999'
  },
  {
    productName: 'Luxury Ceramic Mug Set',
    imageUrl: 'https://images.unsplash.com/photo-1664481213824-91bdfaa987aa?w=500&h=600&fit=crop&auto=format',
    badge: null,
    rating: '4.6',
    reviewCount: '78',
    price: 'PKR 1,599',
    originalPrice: 'PKR 1,999'
  },
  {
    productName: 'Personalised Jewellery Box',
    imageUrl: 'https://images.unsplash.com/photo-1713496736683-ffb12c754c27?w=500&h=600&fit=crop&auto=format',
    badge: 'Popular',
    rating: '4.8',
    reviewCount: '256',
    price: 'PKR 2,199',
    originalPrice: 'PKR 2,799'
  }
];

export function FeaturedGifts() {
  const { data: apiProducts } = useProducts({ status: 'active', featured: 'true' });

  // Convert API products to card format, or fall back to static
  const displayProducts = apiProducts && apiProducts.length > 0
    ? apiProducts.slice(0, 6).map((p) => ({
        productName: p.name,
        imageUrl: p.thumbnail || p.images?.[0]?.image_url,
        badge: p.is_featured ? 'Bestseller' : null,
        rating: '4.8',
        reviewCount: String(Math.floor(Math.random() * 200 + 80)),
        price: `PKR ${Number(p.base_price).toLocaleString()}`,
        originalPrice: p.original_price ? `PKR ${Number(p.original_price).toLocaleString()}` : null,
        slug: p.slug,
      }))
    : STATIC_FEATURED;

  return (
    <section className="py-20 px-5 sm:px-8 bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest mb-2 font-ui font-semibold text-[#9667E0]">
              Curated
            </p>
            <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-[#1A1033]">
              Featured Gifts
            </h2>
          </div>
          
          <Link to="/shop" className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70 font-ui font-medium text-[#9667E0]">
            View All <ArrowRight className="w-[14px]" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {displayProducts.map((product, idx) => (
            <Link key={idx} to={product.slug ? `/shop/${product.slug}` : '/shop'}>
              <ProductCard {...product} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
