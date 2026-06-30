import React, { useState } from 'react';

export default function Contact() {
  const BRAND_NAME = "Sana Computer";
  const MY_WHATSAPP_NUMBER = "917905061684"; // Aapka specified number config ho gaya hai

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Shaadi Card Printing'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert("Kripya Apna Naam aur Mobile Number sahi se bharein!");
      return;
    }

    // Fully Structured WhatsApp Funnel Message
    const message = `👋 *NEW INQUIRY - ${BRAND_NAME.toUpperCase()}* \n\n` +
                    `📝 *Customer Name:* ${formData.name}\n` +
                    `📞 *Mobile Number:* ${formData.phone}\n` +
                    `💼 *Requested Service:* ${formData.service}\n\n` +
                    `_Please respond to this query as soon as possible._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${MY_WHATSAPP_NUMBER}&text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background soft element for depth */}
      <div className="absolute left-0 bottom-0 -z-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Side: Premium Brand Details */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1 py-1 px-3 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                📍 Offline & Online Presence
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                {BRAND_NAME} Se Sampark Karein
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                Kisi bhi custom printing requirement ya digital forms ke liye aap direct hamare center par visit kar sakte hain ya online request drop kar sakte hain.
              </p>
            </div>
            
            {/* Address Cards List */}
            <div className="space-y-4 max-w-md mx-auto lg:mx-0 text-left">
              <div className="p-5 bg-white rounded-2xl border border-slate-200/60 shadow-xs hover:border-blue-500/20 transition-all duration-300 flex items-start gap-4">
                <span className="text-3xl p-2 bg-slate-50 rounded-xl">📍</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">Hamara Pata</h4>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                    Main Market Road, Near Block, Fazilnagar, Kushinagar, UP
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-slate-200/60 shadow-xs hover:border-emerald-500/20 transition-all duration-300 flex items-start gap-4">
                <span className="text-3xl p-2 bg-slate-50 rounded-xl">📞</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">Helpline Mobile</h4>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1 font-mono font-bold tracking-tight">
                    +91 79050 61684
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Enhanced Luxury Form */}
          <div className="lg:col-span-7 w-full max-w-xl mx-auto">
            <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] border border-slate-200/80 shadow-2xl shadow-slate-200/60 space-y-6">
              <div>
                <h3 className="text-xl font-black text-slate-950 tracking-tight">Quick Service Request</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Apni query drop karein, ye automatically chat format me open hogi.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Aapka Poora Naam</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Rahul Kumar" 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50/50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-xs" 
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">WhatsApp Mobile Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98765xxxxx" 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50/50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-xs" 
                  />
                </div>

                {/* Service Select Options Matching Your Active List */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Service Select Karein</label>
                  <div className="relative">
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50/50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer appearance-none shadow-xs"
                    >
                      <option value="Shaadi Card Printing">Shaadi Card Printing 💌</option>
                      <option value="Digital Sticker Design">Digital Sticker Design 🏷️</option>
                      <option value="Flex Banner Printing">Flex Banner Printing 🖼️</option>
                      <option value="Offset Printing">Offset Printing 🖨️</option>
                      <option value="Visiting Card Printing">Visiting Card Printing 📇</option>
                      <option value="Aay, Jati & Niwas Certificate">Aay, Jati & Niwas Certificate 📜</option>
                      <option value="PAN Card Portal">PAN Card Portal 💳</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <button 
                  type="submit" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 text-sm tracking-wide uppercase"
                >
                  <span>💬</span> Send Request via WhatsApp
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}