import React, { useState } from 'react';

export default function Navbar() {
  const BRAND_NAME = "Sana Computer";
  const MY_WHATSAPP_NUMBER = "917905061684"; // Aapka configure kiya hua number

  // Mobile menu open aur close state manage karne ke liye
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Contact Us', href: '#contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600 rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            <span className="relative text-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white w-12 h-12 flex items-center justify-center rounded-2xl font-black shadow-lg shadow-blue-500/20 transform group-hover:scale-105 transition-transform duration-300">
              SC
            </span>
          </div>
          <div>
            <span className="text-xl font-black tracking-tight block text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
              {BRAND_NAME}
            </span>
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Digital Seva Kendra
            </span>
          </div>
        </div>
        
        {/* Navigation Links (sirf Desktop/Laptop 'md:' screens ke liye dikhega) */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-sm text-slate-600">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href} 
              className="relative py-2 hover:text-blue-600 transition-colors group/link"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover/link:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Premium Action Button Group */}
        <div className="flex items-center gap-4">
          {/* Chat Support Button (Mobile par thoda chota aur desktop par perfect dikhega) */}
          <a 
            href={`https://wa.me/${MY_WHATSAPP_NUMBER}`}
            target="_blank" 
            rel="noreferrer" 
            className="hidden sm:flex bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-2xl font-bold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all items-center gap-2 text-xs uppercase tracking-wider cursor-pointer border border-emerald-500/20"
          >
            <span className="text-base">💬</span> Chat Support
          </a>

          {/* 🍔 Mobile Hamburger Menu Button (Sirf Mobile aur Tablet par dikhega) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              // Close X Icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L12 12M12 12l6 6M12 12l6-6M12 12L6 6" />
              </svg>
            ) : (
              // Menu Bar Icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
        
      </div>

      {/* 📱 Mobile Dropdown Menu Drawer (Sirf active hone par niche open hoga) */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-slate-150 ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)} // Click karte hi menu automatic close ho jaye
              className="block px-4 py-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
            >
              {item.name}
            </a>
          ))}
          {/* Mobile screen par block level chat button */}
          <a 
            href={`https://wa.me/${MY_WHATSAPP_NUMBER}`}
            target="_blank" 
            rel="noreferrer" 
            className="sm:hidden w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-xs uppercase tracking-wider border border-emerald-500/20 shadow-md"
          >
            <span>💬</span> WhatsApp Support
          </a>
        </div>
      </div>
    </header>
  );
}