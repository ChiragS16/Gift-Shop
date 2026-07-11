import React, { useState } from 'react';
import { Gift, Search, Heart, ShoppingBag, Menu, Settings } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { MobileMenu } from './MobileMenu';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Admin', to: '/admin/products' },
];

function IconButton({ icon: Icon, onClick, className = '', badge }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative flex w-10 h-10 items-center justify-center rounded-full transition-colors duration-200 ${className}`}
    >
      <Icon className={`w-[15px] ${className.includes('bg-gradient-primary') ? 'text-white' : 'text-[#7A6F9A]'}`} strokeWidth={2} />
      {badge !== undefined && (
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center bg-[#72DDF7] text-[#1A1033] font-ui text-[9px] font-bold">
          {badge}
        </div>
      )}
    </motion.button>
  );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:px-6 lg:px-8 bg-[#FAFAFE]/80 backdrop-blur-[14px] border-b border-transparent transition-all"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#9667E0] to-[#72DDF7]">
              <Gift className="text-white w-[15px] h-[15px]" strokeWidth={2} />
            </div>
            <span className="font-heading text-[20px] font-bold text-[#1A1033] tracking-[-0.02em]">
              NS Gift Hub
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) => `relative text-sm transition-colors duration-200 group font-body ${isActive ? 'text-[#9667E0] font-medium' : 'text-[#4A3F6B] font-normal hover:text-[#9667E0]'}`}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full bg-gradient-to-r from-[#9667E0] to-[#72DDF7] ${isActive ? 'w-full' : 'w-0'}`}></span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Icons & Controls */}
          <div className="flex items-center gap-2.5">
            <IconButton icon={Search} className="hidden md:flex bg-[#9667E0]/10" />
            <IconButton icon={Heart} className="hidden md:flex bg-[#9667E0]/10" />
            <IconButton icon={ShoppingBag} className="bg-gradient-primary" badge={cartCount} onClick={() => navigate('/cart')} />
            <IconButton
              icon={Menu}
              className="md:hidden bg-[#9667E0]/10 !text-[#1A1033]"
              onClick={() => setIsMobileMenuOpen(true)}
            />
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
