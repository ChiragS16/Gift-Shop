import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Camera, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const navigate = useNavigate();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#FAFAFE] via-[#EEEAF0] to-[#D8CAF0]">
      {/* Decorative Blur Elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute w-[520px] h-[520px] bg-[#9667E0] -top-[140px] -right-[80px] blur-[64px] rounded-full pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute w-[360px] h-[360px] bg-[#72DDF7] bottom-[40px] -left-[80px] blur-[64px] rounded-full pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.4 }}
        className="absolute w-[240px] h-[240px] bg-[#8090F1] top-[55%] left-[40%] blur-[48px] rounded-full pointer-events-none" 
      />

      {/* Inner Content Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-32 pb-14 grid lg:grid-cols-2 gap-12 items-center"
      >
        
        {/* Left Content */}
        <div>
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs mb-6 bg-[#9667E0]/10 border border-[#9667E0]/30 font-ui text-[#9667E0]">
            <Sparkles className="w-3 h-3" strokeWidth={2} />
            <span>Handcrafted with love · Free express delivery</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="font-heading text-[#1A1033] text-5xl md:text-[56px] font-bold leading-[1.08] mb-5">
            Gifts That <br />
            <em className="not-italic text-gradient-primary">Tell Your Story</em>
          </motion.h1>

          <motion.p variants={itemVariants} className="font-body text-[#4A3F6B] text-[1.05rem] leading-[1.625] max-w-md mb-9">
            Every gift is a chapter. Personalise it with photos, names &amp; heartfelt messages — crafted by hand, delivered with care.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
            <Button variant="primary" onClick={() => navigate('/shop')}>
              Shop Now <ArrowRight className="w-[15px]" strokeWidth={2} />
            </Button>
            <Button variant="secondary" onClick={() => navigate('/shop')}>
              Customise Gift <Camera className="w-[14px]" strokeWidth={2} />
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-8">
            {[
              { num: '12K+', label: 'Happy Customers' },
              { num: '4.9★', label: 'Average Rating' },
              { num: '48hr', label: 'Delivery' }
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-heading font-bold text-xl text-[#1A1033]">{stat.num}</p>
                <p className="font-body text-[11px] text-[#7A6F9A] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Content */}
        <div className="relative hidden lg:flex items-center justify-center">
          {/* Main Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="relative overflow-hidden shadow-2xl w-[340px] h-[430px] border-[3px] border-[#9667E0]/20 z-10" 
            style={{ borderRadius: '2.5rem 2.5rem 6rem 2.5rem' }}
          >
            <img 
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=400&h=500&fit=crop&auto=format" 
              alt="Featured Gift" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1033]/35 to-transparent to-[55%]" />
            
            {/* Dots Pagination */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              <div className="w-[22px] h-1.5 bg-[#9667E0] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#9667E0]/30 rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#9667E0]/30 rounded-full" />
            </div>
          </motion.div>

          {/* Floating Badge 1: Bestseller */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute -left-16 top-14 px-4 py-3 rounded-2xl shadow-xl bg-white border border-[#9667E0]/10 min-w-[158px] z-20"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-full flex items-center justify-center bg-gradient-to-br from-[#9667E0] to-[#72DDF7]">
                <Star className="w-[11px] h-[11px] text-white fill-white" />
              </div>
              <span className="font-heading font-bold text-[13px] text-[#1A1033]">Bestseller</span>
            </div>
            <p className="font-body text-[11px] text-[#7A6F9A]">Photo Frame Set</p>
            <p className="font-ui font-bold text-[13px] text-[#9667E0] mt-0.5">PKR 1,299</p>
          </motion.div>

          {/* Floating Badge 2: Just ordered by */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute -right-12 bottom-20 px-4 py-3 rounded-2xl shadow-xl bg-white border border-[#72DDF7]/20 z-20"
          >
            <p className="font-body text-[11px] text-[#7A6F9A] mb-1.5">Just ordered by</p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs bg-gradient-to-br from-[#9667E0] to-[#72DDF7] text-white font-ui font-medium">
                S
              </div>
              <p className="font-body text-[12px] font-medium text-[#1A1033]">Sana M.</p>
            </div>
          </motion.div>
        </div>

      </motion.div>

      {/* Scroll Mouse Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <div className="w-5 h-8 rounded-full border-2 border-[#9667E0]/35 flex items-start justify-center pt-1">
          <div className="w-1 h-2 rounded-full bg-[#9667E0] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
