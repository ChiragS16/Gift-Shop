import React from 'react';

const Instagram = ({ className, strokeWidth = 2 }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const POSTS = [
  'https://images.unsplash.com/photo-1713496736683-ffb12c754c27?w=300&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1625552186152-668cd2f0b707?w=300&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1637575587720-152b0471d747?w=300&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1694395998828-d3dc988895a9?w=300&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1664481213824-91bdfaa987aa?w=300&h=300&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=300&h=300&fit=crop&auto=format'
];

export function FollowStory() {
  return (
    <section className="py-20 px-5 sm:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Instagram className="text-[#9667E0] w-[18px]" strokeWidth={2} />
            <p className="text-xs uppercase tracking-widest font-ui font-semibold text-[#9667E0]">
              @nsgifthub
            </p>
          </div>
          <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-[#1A1033]">
            Follow Our Story
          </h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {POSTS.map((url, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-[16px] cursor-pointer aspect-square">
              <img 
                src={url} 
                alt={`Instagram post ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#9667E0]/55">
                <Instagram className="text-white w-[20px]" strokeWidth={2} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
