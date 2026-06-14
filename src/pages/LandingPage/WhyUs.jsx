import React from 'react';

const PROMISES = [
  {
    title: 'Truly Personalised',
    emoji: '🎨',
    description: 'Your photos, names, dates & messages. No two gifts ever the same.'
  },
  {
    title: 'Premium Quality',
    emoji: '✨',
    description: 'Materials that look and feel luxurious, from packaging to the final piece.'
  },
  {
    title: 'Made with Care',
    emoji: '💌',
    description: 'Each piece hand-crafted by our artisans who pour love into every order.'
  },
  {
    title: 'Fast Delivery',
    emoji: '🚀',
    description: 'Gifting moments are time-sensitive. Express 48-hour delivery across Pakistan.'
  },
  {
    title: 'Real-Time Preview',
    emoji: '📸',
    description: 'See exactly how your personalised gift will look before you order.'
  },
  {
    title: 'After-Sale Support',
    emoji: '🤝',
    description: "Not happy? We'll make it right. Our team is there every step of the way."
  }
];

export function WhyUs() {
  return (
    <section className="py-20 px-5 sm:px-8 bg-gradient-to-br from-[#1A1033] to-[#2D1A5E]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest mb-3 font-ui font-semibold text-[#72DDF7]">
            Our Promise
          </p>
          <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-white">
            Why NS Gift Hub?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROMISES.map((promise, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-2xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#9667E0]/10 group bg-white/5 border border-[#9667E0]/20 flex flex-col"
            >
              <span className="text-3xl block mb-4">{promise.emoji}</span>
              <h3 className="mb-2 font-heading text-white text-[1.05rem] font-semibold">
                {promise.title}
              </h3>
              <p className="font-body text-white/55 text-[0.87rem] leading-[1.7] flex-grow">
                {promise.description}
              </p>
              
              <div className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full bg-gradient-primary" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
