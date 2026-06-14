import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Camera, Type, Truck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const STEPS = [
  {
    step: '01',
    title: 'Choose a Gift',
    icon: Package,
    description: 'Browse our curated collection and pick the perfect base gift.'
  },
  {
    step: '02',
    title: 'Upload Photo',
    icon: Camera,
    description: 'Add your cherished photo or artwork to personalise the gift.'
  },
  {
    step: '03',
    title: 'Add Message',
    icon: Type,
    description: 'Write a heartfelt message and pick your font and colour palette.'
  },
  {
    step: '04',
    title: 'We Deliver',
    icon: Truck,
    description: 'Your bespoke gift is crafted and delivered within 48 hours.'
  }
];

export function HowItWorks() {
  const navigate = useNavigate();
  return (
    <section className="py-20 px-5 sm:px-8 relative overflow-hidden bg-gradient-to-br from-[#EEEAF0] via-[#D8CAF0] to-[#C1A6F0]">
      <div className="absolute w-[400px] h-[400px] bg-[#9667E0] -top-[100px] -right-[60px] blur-[64px] opacity-25 rounded-full pointer-events-none" />
      
      <div className="relative max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest mb-3 font-ui font-semibold text-[#7344C8]">
            Simple Process
          </p>
          <h2 className="font-heading text-[40px] font-semibold leading-[48px] text-[#1A1033]">
            How It Works
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => (
            <div key={idx} className="relative text-center w-full">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg bg-gradient-primary">
                <step.icon className="w-[22px] h-[22px] text-white" strokeWidth={2} />
              </div>
              <span className="block mb-1 font-ui text-[11px] font-semibold tracking-[0.05em] text-[#7344C8]">
                STEP {step.step}
              </span>
              <h3 className="mb-2 font-heading text-[1.05rem] font-semibold text-[#1A1033]">
                {step.title}
              </h3>
              <p className="font-body text-[#4A3F6B] text-[0.84rem] leading-[1.7]">
                {step.description}
              </p>

              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-7 -right-3 text-lg text-[#9667E0]/40">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" className="px-8 py-4 text-sm" onClick={() => navigate('/shop')}>
            Start Creating <Sparkles className="w-[14px]" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </section>
  );
}
