import React, { useState } from 'react';
import { Sparkles, Heart, ArrowRight, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function AboutOffer({ onBookClick }) {
  const { about, specialOffer } = siteConfig;
  const [readMoreOpen, setReadMoreOpen] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Two-Column Grid (Directly from reference layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: About Us */}
          <div className="lg:col-span-7 bg-ivory rounded-2xl p-6 sm:p-10 border border-stone-200/80 shadow-sm flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
            
            {/* Salon Interior Photograph */}
            <div className="w-full md:w-5/12 aspect-[4/5] rounded-xl overflow-hidden shadow-sm shrink-0">
              <img
                src={about.interiorImage}
                alt="Glamour Salon Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* About Text Content */}
            <div className="w-full md:w-7/12 text-center md:text-left">
              <div className="font-cursive text-2xl sm:text-3xl text-blush-600 mb-0.5">
                {about.scriptTag}
              </div>
              
              <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-dark uppercase mb-2">
                {about.title}
              </h2>

              <div className="flex items-center justify-center md:justify-start gap-1.5 mb-4">
                <span className="w-6 h-[1.5px] bg-blush-400"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
              </div>

              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-3 font-normal">
                {about.description1}
              </p>
              
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                {about.description2}
              </p>

              <button
                type="button"
                onClick={() => setReadMoreOpen(true)}
                className="inline-flex items-center gap-2 bg-blush-500 hover:bg-blush-600 text-white text-[11px] font-bold tracking-wider uppercase py-2.5 px-6 rounded-full shadow-sm hover:shadow transition-all"
              >
                <span>{about.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* Right Column: Special Offer (Deep Black Background from Reference) */}
          <div id="offer" className="lg:col-span-5 bg-[#171515] text-white rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xl border border-stone-800">
            
            {/* Subtle Gold Shimmer Effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blush-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Script Tag */}
            <div className="font-cursive text-3xl sm:text-4xl text-gold mb-1">
              {specialOffer.scriptTag}
            </div>

            {/* Main Headline */}
            <h3 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-1">
              {specialOffer.headline}
            </h3>

            {/* Supporting Headline */}
            <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-stone-300 mb-4">
              {specialOffer.subheadline}
            </div>

            {/* Small Gold Heart Icon (Matching reference) */}
            <div className="flex items-center justify-center mb-4">
              <Heart className="w-4 h-4 fill-gold text-gold animate-pulse" />
            </div>

            {/* Description */}
            <p className="text-stone-400 text-xs sm:text-sm max-w-xs leading-relaxed mb-6">
              {specialOffer.description}
            </p>

            {/* CTA Button */}
            <button
              type="button"
              onClick={onBookClick}
              className="bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold tracking-wider uppercase py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              {specialOffer.ctaText}
            </button>

            {/* Promo Code Pill */}
            <div className="mt-4 text-[10px] font-mono text-stone-500">
              Use code <span className="text-gold font-bold">{specialOffer.discountCode}</span> during online booking
            </div>

          </div>

        </div>

      </div>

      {/* Read More Modal */}
      {readMoreOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95">
            <button
              onClick={() => setReadMoreOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-dark p-2"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="font-cursive text-2xl text-blush-600 mb-1">Our Heritage & Promise</div>
            <h3 className="font-serif text-2xl font-bold text-dark mb-4">Welcome to Glamour Beauty Salon</h3>
            <div className="text-stone-600 text-xs sm:text-sm space-y-3 leading-relaxed">
              <p>
                Founded with a singular vision to redefine everyday luxury, Glamour Beauty Salon has grown into the city's foremost haven for hair artistry, skin restoration, and royal bridal couture.
              </p>
              <p>
                Our stylists undergo rigorous ongoing training in Paris, Milan, and Dubai. We exclusively employ certified organic, ammonia-free botanical formulas, cold-pressed oils, and sterile hospital-grade sanitation protocols.
              </p>
              <p>
                Whether you visit us for a quick midday blow-dry or a full bespoke wedding transformation, our goal is for you to step outside feeling radiant, revitalized, and elevated in self-confidence.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReadMoreOpen(false)}
              className="mt-6 w-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold py-2.5 rounded-full"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
