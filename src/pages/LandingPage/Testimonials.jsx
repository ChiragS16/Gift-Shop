import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

const REVIEWS = [
  {
    name: 'Sana Malik',
    initials: 'SM',
    city: 'Lahore',
    time: '2 weeks ago',
    text: "Ordered a customised frame for my parents' anniversary — they cried happy tears. The quality is unmatched and delivery was faster than expected!"
  },
  {
    name: 'Aisha Khan',
    initials: 'AK',
    city: 'Karachi',
    time: '1 month ago',
    text: "I've been gifting from NS Gift Hub for every occasion now. The packaging is absolutely gorgeous — looks like a luxury brand. 10/10!"
  },
  {
    name: 'Fatima Rizvi',
    initials: 'FR',
    city: 'Islamabad',
    time: '3 weeks ago',
    text: "Found them on Instagram and took a chance. The personalised mug set I ordered for my sister came out SO beautiful. Already placed a second order!"
  },
  {
    name: 'Zara Hussain',
    initials: 'ZH',
    city: 'Rawalpindi',
    time: '5 days ago',
    text: "The custom jewellery box was more beautiful than the product photos. The engraving detail was flawless. Highly recommend!"
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const renderCard = (review, idx) => (
    <div key={idx} className="p-6 rounded-2xl bg-white border border-[#9667E0]/10 w-full">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-[12px] h-[12px] text-[#F0B429] fill-[#F0B429]" />
        ))}
      </div>
      
      <p className="mb-4 leading-relaxed font-body text-[#4A3F6B] text-[0.9rem]">
        "{review.text}"
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm bg-gradient-to-br from-[#9667E0] to-[#72DDF7] text-white font-ui font-semibold">
            {review.initials}
          </div>
          <div>
            <p className="font-ui font-semibold text-[13px] text-[#1A1033]">
              {review.name}
            </p>
            <p className="font-body text-[11px] text-[#7A6F9A]">
              {review.city}
            </p>
          </div>
        </div>
        <span className="font-body text-[11px] text-[#7A6F9A]">
          {review.time}
        </span>
      </div>
    </div>
  );

  return (
    <section className="py-20 px-5 sm:px-8 bg-[#FAFAFE]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest mb-3 font-ui font-semibold text-[#9667E0]">
            Reviews
          </p>
          <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-[#1A1033]">
            Loved by Thousands
          </h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-5">
          {REVIEWS.map((review, idx) => renderCard(review, idx))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          {renderCard(REVIEWS[activeIndex], activeIndex)}
          
          <div className="flex items-center justify-center gap-3 mt-5">
            <button 
              onClick={prevReview}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#9667E0]/15"
            >
              <ChevronLeft className="w-4 text-[#9667E0]" />
            </button>
            
            <div className="flex gap-1">
              {REVIEWS.map((_, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === activeIndex ? "w-[18px] bg-[#9667E0]" : "w-1.5 bg-[#9667E0]/20"
                  )}
                />
              ))}
            </div>

            <button 
              onClick={nextReview}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#9667E0]/15"
            >
              <ChevronRight className="w-4 text-[#9667E0]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
