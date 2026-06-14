import React from 'react';
import { Gift, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Instagram = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Facebook = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Twitter = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-[#1A1033] text-[#EEEAF0]">
      {/* Newsletter Top Bar
      <div className="py-10 px-4 bg-gradient-to-br from-[#9667E0] via-[#8090F1] to-[#72DDF7]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="mb-2 font-heading text-white text-[1.6rem] font-bold">Get Gifting Inspiration</h3>
          <p className="mb-6 text-sm text-white/85 font-body">Join 12,000+ gift lovers. New arrivals, exclusive offers & real stories.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none bg-white/20 border border-white/35 text-white font-body placeholder:text-white/70" 
            />
            <button className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 whitespace-nowrap bg-[#1A1033] text-white font-ui">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      */}

      {/* Footer Links Grid */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 (Brand info) */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#9667E0] to-[#72DDF7]">
              <Gift className="text-white w-[15px]" strokeWidth={2} />
            </div>
            <span className="text-xl font-heading font-bold text-white">NS Gift Hub</span>
          </div>
          <p className="text-sm leading-relaxed mb-5 text-[#EEEAF0]/55 font-body">
            Handcrafted gifts that speak from the heart. Every piece thoughtfully designed, personally made.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <button key={i} className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 bg-[#9667E0]/20 border border-[#9667E0]/30 text-[#C1A6F0]">
                <Icon className="w-[13px]" />
              </button>
            ))}
          </div>
        </div>

        {/* Column 2 (Shop) */}
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest font-ui text-[#72DDF7] font-semibold">Shop</h4>
          <ul className="space-y-3">
            {['All Products', 'Custom Gifts', 'Gift Hampers', 'Photo Frames', 'Mugs & Cups', 'Jewellery'].map(link => (
              <li key={link}>
                <Link to="/" className="text-sm text-[#EEEAF0]/55 hover:text-white transition-colors font-body">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 (Help) */}
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest font-ui text-[#72DDF7] font-semibold">Help</h4>
          <ul className="space-y-3">
            {['Track Order', 'Shipping Policy', 'Returns & Exchanges', 'Gift Wrapping', 'FAQ', 'Contact Us'].map(link => (
              <li key={link}>
                <Link to="/" className="text-sm text-[#EEEAF0]/55 hover:text-white transition-colors font-body">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 (Contact) */}
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest font-ui text-[#72DDF7] font-semibold">Contact</h4>
          <ul className="space-y-3 mb-5">
            <li className="flex items-center gap-3 text-sm text-[#EEEAF0]/80 font-body">
              <Mail className="w-[13px] text-[#C1A6F0]" /> hello@nsgifthub.com
            </li>
            <li className="flex items-center gap-3 text-sm text-[#EEEAF0]/80 font-body">
              <Phone className="w-[13px] text-[#C1A6F0]" /> +92 300 1234567
            </li>
            <li className="flex items-center gap-3 text-sm text-[#EEEAF0]/80 font-body">
              <MapPin className="w-[13px] text-[#C1A6F0]" /> Lahore, Pakistan
            </li>
          </ul>
          <div className="p-3 rounded-xl text-sm bg-[#9667E0]/10 border border-[#9667E0]/20 font-body text-[#EEEAF0]">
            📦 Free delivery on orders above <strong className="font-semibold">PKR 2,000</strong>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#9667E0]/15 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        <p className="text-xs flex items-center gap-1 text-[#EEEAF0]/35 font-body">
          © 2024 NS Gift Hub. Made with <Heart className="w-[11px] fill-[#9667E0] text-[#9667E0]" /> in Pakistan.
        </p>
        <div className="flex gap-5">
          <Link to="/" className="text-xs text-[#EEEAF0]/35 hover:text-white transition-colors font-body">Privacy Policy</Link>
          <Link to="/" className="text-xs text-[#EEEAF0]/35 hover:text-white transition-colors font-body">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
