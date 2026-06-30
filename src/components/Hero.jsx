import React from 'react';

export default function Hero() {
  const BRAND_NAME = "Sana Computer";

  return (
    <section id="home" className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-transparent">
      {/* Background Graphic Element for Premium Look */}
      <div className="absolute top-0 right-0 -z-10 w-[45%]" aria-hidden="true">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -right-40 top-20 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Enhanced Tagline & Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 max-w-3xl mx-auto lg:mx-0">
            <span className="inline-flex items-center gap-1.5 py-1.5 px-3.5 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-200">
              🚀 Welcome to {BRAND_NAME}
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
              Premium Printing Aur <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700">
                Digital Services
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Shaadi Card, Flex Banner, Offset Printing jaisi high-quality printing sevayein aur Aay, Jati, Niwas, PAN Card jise sabhi sarkari form online bharwein ek hi chhat ke niche.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <a 
                href="#services" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all text-center"
              >
                Explore Services
              </a>
              <a 
                href="#contact" 
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-8 py-4 rounded-2xl font-bold shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all text-center"
              >
                Contact Us
              </a>
            </div>
          </div>
          
          {/* Right Side: Enhanced Luxury Timing & Badge Card */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-2xl shadow-slate-200/50 space-y-6 relative overflow-hidden backdrop-blur-sm">
              
              {/* Top Banner Status */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Kendra Info</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Authorized Center</p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200/50 animate-pulse">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Open Now
                </span>
              </div>
              
              {/* Timings List */}
              <div className="space-y-3.5 text-sm text-slate-600">
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="font-medium">Monday - Saturday:</span>
                  <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-100 shadow-xs">
                    09:00 AM - 07:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5">
                  <span className="font-medium">Sunday:</span>
                  <span className="text-amber-600 font-bold bg-amber-50/50 px-2.5 py-1 rounded-lg border border-amber-100/50">
                    Closed
                  </span>
                </div>
                
                <hr className="border-slate-100 my-4" />
                
                {/* Live Notice Bullet Box */}
                <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-2xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800">
                    <span>📢</span> LIVE NOTICE
                  </div>
                  <p className="text-xs text-blue-950 leading-relaxed font-medium">
                    Naye Shadi Cards ke orders aur Aay, Jati, Niwas praman patra ke online aavedan shuru hain. Fast delivery guaranteed!
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}