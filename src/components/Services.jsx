import React, { useState } from 'react';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null); 
  const [formData, setFormData] = useState({ name: '', phone: '', utr: '' });

  const BRAND_NAME = "Sana Computer";
  const MY_WHATSAPP_NUMBER = "917905061684"; 
  const MY_UPI_ID = "sanacomputer@upi"; 
  const SERVICE_FEE = "₹50"; 

  const services = [
    { id: 1, title: 'Shaadi Card Printing', icon: '💌', desc: 'Premium aur designer Shadi Cards, Invitation Cards ki behtareen printing.', delay: "0" },
    { id: 2, title: 'Digital Sticker Design', icon: '🏷️', desc: 'Custom business stickers, product labels aur digital cutting stickers.', delay: "100" },
    { id: 3, title: 'Flex Banner Printing', icon: '🖼️', desc: 'High-quality large size flex banners, hoardings aur promotional boards.', delay: "200" },
    { id: 4, title: 'Offset Printing', icon: '🖨️', desc: 'Bulk printing sevayein jaise Bill Book, Pamflet, Letterhead aur Handbills.', delay: "0" },
    { id: 5, title: 'Visiting Card Printing', icon: '📇', desc: 'Professional Business Cards / Visiting Cards (Glossy, Matte & Textured finishes).', delay: "100" },
    { id: 6, title: 'Aay, Jati & Niwas Certificate', icon: '📜', desc: 'Income, Caste aur Domicile praman patra ka fast online aavedan.', delay: "200" },
    { id: 7, title: 'PAN Card Portal', icon: '💳', desc: 'Naya PAN Card apply karein ya purane card me koi bhi sudhar ya correction karwein.', delay: "0" },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.utr) {
      alert("Kripya saari details sahi se bharein!");
      return;
    }

    const message = `🔔 *NEW ORDER - ${BRAND_NAME.toUpperCase()}* \n\n` +
                    `💼 *Service:* ${selectedService.title}\n` +
                    `👤 *Customer Name:* ${formData.name}\n` +
                    `📞 *Mobile Number:* ${formData.phone}\n\n` +
                    `💳 *PAYMENT VERIFICATION* \n` +
                    `💰 *Amount Paid:* ${SERVICE_FEE}\n` +
                    `🆔 *UTR / Ref No:* ${formData.utr}\n\n` +
                    `_Thank you for choosing ${BRAND_NAME}!_`;

    window.open(`https://api.whatsapp.com/send?phone=${MY_WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`, '_blank');
    setFormData({ name: '', phone: '', utr: '' });
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-20 bg-slate-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Fade-Up Scroll Animation */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16" data-aos="fade-up">
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-200">
            ⚡ Fast & Premium Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hamari High-Quality Sevayein
          </h2>
          <p className="text-slate-600 text-sm">
            {BRAND_NAME} par aapko milti hai behtareen printing aur digital sevayein ekdum sahi daam par.
          </p>
        </div>

        {/* Grid with dynamic delaying scroll effect */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              data-aos="fade-up"
              data-aos-delay={service.delay}
              className="border border-slate-200/60 p-8 rounded-3xl bg-white hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 ease-out flex flex-col justify-between group relative overflow-hidden transform hover:-translate-y-2"
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all duration-300"></div>

              <div className="space-y-4 relative z-10">
                {/* Icon bouncing/scaling animation on hover */}
                <span className="text-4xl p-3 bg-slate-50 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white rounded-2xl inline-block transition-all duration-300 shadow-sm">
                  {service.icon}
                </span>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex justify-between items-center relative z-10">
                <span className="text-xs font-medium text-slate-400 bg-slate-50 border border-slate-200/60 px-2.5 py-1 rounded-lg">
                  {BRAND_NAME} Special
                </span>
                <button 
                  onClick={() => setSelectedService(service)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-md shadow-blue-200 transition-all active:scale-95 cursor-pointer"
                >
                  Apply Now ➔
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POPUP MODAL GATEWAY (With scaling transition overlay) */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md transition-all duration-300">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-6 relative animate-[scaleIn_0.3s_ease-out]">
            
            <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold text-xl p-2 rounded-full hover:bg-slate-50 transition-all cursor-pointer">✕</button>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-100">
                {BRAND_NAME} Gateway
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 pt-1">{selectedService.title}</h3>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Aapka Poora Naam</label>
                <input type="text" name="name" required value={formData.name} onChange={handleInputChange} placeholder="Rahul Kumar" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp Mobile Number</label>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="98765xxxxx" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-600">💸 Processing Fee:</span>
                  <span className="text-sm font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">{SERVICE_FEE}</span>
                </div>
                
                <div className="flex flex-col items-center justify-center py-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=upi://pay?pa=${MY_UPI_ID}%26pn=Sana%20Computer%26am=${SERVICE_FEE.replace('₹','')}%26cu=INR`} alt="Scan to Pay" className="w-32 h-32 object-contain" />
                  <p className="text-xs font-mono font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/60 mt-2 select-all">{MY_UPI_ID}</p>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Payment UTR / Ref No.</label>
                  <input type="text" name="utr" required maxLength="12" pattern="\d{12}" value={formData.utr} onChange={handleInputChange} placeholder="Enter 12-digit UPI Ref No." className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-mono text-center focus:outline-none focus:border-emerald-500 transition-all shadow-sm" />
                </div>
              </div>

              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 text-sm">
                Confirm Payment & Send Order 💬
              </button>
            </form>

          </div>
        </div>
      )}
    </section>
  );
}