import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CircleCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CTA() {
  const navigate = useNavigate();
  return (
    <section className="py-20 px-5 sm:px-8 text-center relative overflow-hidden bg-gradient-to-br from-[#9667E0] via-[#8090F1] to-[#72DDF7]">
      <div className="absolute w-[400px] h-[400px] bg-white -top-[100px] -left-[60px] blur-[64px] opacity-20 rounded-full pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] bg-white -bottom-[80px] -right-[40px] blur-[64px] opacity-15 rounded-full pointer-events-none" />
      
      <div className="relative max-w-2xl mx-auto flex flex-col items-center">
        <CircleCheck className="text-white w-[40px] h-[40px] mb-4" strokeWidth={2} />
        
        <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-white mb-4">
          Ready to Create<br />
          <em className="not-italic italic">Something Unforgettable?</em>
        </h2>
        
        <p className="mb-8 font-body text-white/85 text-[1rem] leading-[1.7]">
          Turn your precious moments into timeless keepsakes. Shop now and get free express delivery.
        </p>
        
        <Button variant="white" className="px-9 py-4 text-sm font-bold shadow-lg text-[#9667E0] hover:text-[#9667E0]" onClick={() => navigate('/shop')}>
          Shop the Collection <ArrowRight className="w-[15px]" strokeWidth={2} />
        </Button>
      </div>
    </section>
  );
}
