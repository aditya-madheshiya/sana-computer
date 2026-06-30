import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';

// AOS Library aur uski CSS ko import karein
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  useEffect(() => {
    // AOS ko initialize karein aur timing set karein
    AOS.init({
      duration: 1000, // Animation 1 second tak chalegi
      once: true,     // Scroll karne par animation sirf ek baar chalegi
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      
      {/* Premium Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-xs border-t border-slate-800">
        <p className="font-semibold text-slate-300">© 2026 Sana Computer. All Rights Reserved.</p>
        <p className="text-slate-500 text-[11px] mt-1.5 uppercase tracking-widest">Authorized Digital Seva Kendra | Managed by VLE</p>
      </footer>
    </div>
  );
}