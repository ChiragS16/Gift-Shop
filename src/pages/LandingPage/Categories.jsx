import React from 'react';

const CATEGORIES = [
  {
    name: 'Photo Frames',
    emoji: '🖼️',
    count: '48',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=400&h=500&fit=crop&auto=format'
  },
  {
    name: 'Gift Hampers',
    emoji: '🎁',
    count: '32',
    image: 'https://images.unsplash.com/photo-1625552186152-668cd2f0b707?w=400&h=500&fit=crop&auto=format'
  },
  {
    name: 'Custom Mugs',
    emoji: '☕',
    count: '24',
    image: 'https://images.unsplash.com/photo-1664481213824-91bdfaa987aa?w=400&h=500&fit=crop&auto=format'
  },
  {
    name: 'Jewellery',
    emoji: '💍',
    count: '19',
    image: 'https://images.unsplash.com/photo-1694395998828-d3dc988895a9?w=400&h=500&fit=crop&auto=format'
  }
];

export function Categories() {
  return (
    <section className="py-20 px-5 sm:px-8 bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest mb-3 font-ui font-semibold text-[#9667E0]">
            Browse
          </p>
          <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-[#1A1033]">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <button key={idx} className="group relative overflow-hidden rounded-[24px] w-full text-left aspect-[3/4]">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div 
                className="absolute inset-0" 
                style={{ background: 'linear-gradient(to top, rgba(26, 16, 51, 0.72) 0%, rgba(150, 103, 224, 0.15) 55%, transparent 80%)' }} 
              />
              
              <div className="absolute bottom-0 left-0 p-5">
                <span className="block text-2xl mb-1">{cat.emoji}</span>
                <h3 className="font-heading text-white font-bold text-base mb-0.5">
                  {cat.name}
                </h3>
                <p className="font-body text-white/65 text-[12px]">
                  {cat.count} products
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-primary" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
