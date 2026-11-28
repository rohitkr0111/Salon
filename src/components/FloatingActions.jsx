import React from 'react';
import { MessageCircle, Calendar, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function FloatingActions({ onBookClick }) {
  const { contact } = siteConfig;

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Glamour Beauty Salon! 🌸 I would like to inquire about booking an appointment.");
    window.open(`https://wa.me/${contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Desktop Floating Right Action Bar (Matching Reference Screenshot) */}
      <div className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-2.5 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-blush-200">
        
        {/* WhatsApp */}
        <button
          onClick={handleWhatsApp}
          className="group flex flex-col items-center justify-center p-2 rounded-xl hover:bg-blush-50 transition-all text-stone-700 hover:text-emerald-600"
          title="Chat on WhatsApp"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <MessageCircle className="w-4 h-4 fill-emerald-100" />
          </div>
          <span className="text-[9px] font-bold tracking-tight mt-1 text-stone-600 group-hover:text-emerald-700">
            WhatsApp
          </span>
        </button>

        <div className="w-full h-[1px] bg-stone-100" />

        {/* Book Now */}
        <button
          onClick={onBookClick}
          className="group flex flex-col items-center justify-center p-2 rounded-xl hover:bg-blush-50 transition-all text-stone-700 hover:text-blush-600"
          title="Book Appointment"
        >
          <div className="w-8 h-8 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Calendar className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight mt-1 text-stone-600 group-hover:text-blush-700">
            Book Now
          </span>
        </button>

        <div className="w-full h-[1px] bg-stone-100" />

        {/* Call Us */}
        <a
          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
          className="group flex flex-col items-center justify-center p-2 rounded-xl hover:bg-blush-50 transition-all text-stone-700 hover:text-blush-600"
          title="Call Salon"
        >
          <div className="w-8 h-8 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight mt-1 text-stone-600 group-hover:text-dark">
            Call Us
          </span>
        </a>

      </div>

      {/* Mobile Floating Action Bottom Pill */}
      <div className="fixed bottom-4 inset-x-4 z-40 sm:hidden flex items-center justify-between gap-2 bg-[#171515]/95 backdrop-blur-md p-2 rounded-full shadow-2xl border border-stone-800 text-white">
        <button
          onClick={handleWhatsApp}
          className="flex-1 py-2 px-3 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </button>

        <button
          onClick={onBookClick}
          className="flex-1 py-2 px-3 rounded-full bg-blush-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Now</span>
        </button>

        <a
          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
          className="w-9 h-9 rounded-full bg-stone-800 text-white flex items-center justify-center"
          aria-label="Call Us"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
