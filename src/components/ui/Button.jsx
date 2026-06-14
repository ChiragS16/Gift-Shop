import React from 'react';
import { cn } from '@/utils/cn';
import { motion } from 'framer-motion';

const Button = React.forwardRef(({ className, variant = 'primary', size = 'default', asChild = false, ...props }, ref) => {
  const Comp = asChild ? motion.div : motion.button;
  
  const variants = {
    primary: 'bg-gradient-primary text-white shadow-lg shadow-[#9667E0]/35 border-0 hover:scale-105 transition-transform duration-200',
    secondary: 'bg-[#72DDF7]/15 text-[#1A1033] border border-[#72DDF7]/60 hover:bg-[#72DDF7]/25 transition-colors duration-200',
    ghost: 'bg-transparent text-[#7A6F9A] hover:bg-[#9667E0]/10 transition-colors duration-200',
    white: 'bg-white text-[#9667E0] shadow-xl shadow-black/10 hover:scale-105 transition-transform duration-200',
  };

  const sizes = {
    default: 'px-6 py-3 text-sm font-semibold',
    sm: 'px-4 py-2 text-xs font-medium',
    lg: 'px-9 py-4 text-sm font-bold',
    icon: 'w-9 h-9 flex items-center justify-center p-0',
  };

  return (
    <Comp
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-ui',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});

Button.displayName = 'Button';

export { Button };
