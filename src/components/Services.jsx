import React, { useState } from 'react';
import { Sparkles, Scissors, Smile, Flower2, Heart, Gem, Feather, ArrowRight, X } from 'lucide-react';
import { servicesData } from '../data/services';

const SERVICE_ICONS = {
  'hair-styling': Scissors,
  'makeup': Sparkles,
  'facials': Smile,
  'nails': Flower2,
  'bridal': Gem,
  'waxing': Feather,
};

export default function Services({ onBookService }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="py-20 bg-ivory border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header (Matching Reference) */}
        <div className="text-center mb-16">
          <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-0.5">
            What We Offer
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark uppercase mb-2">
            OUR SERVICES
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-blush-300"></span>
            <span className="text-blush-500 text-xs">◆</span>
            <span className="w-8 h-[1px] bg-blush-300"></span>
          </div>
        </div>

        {/* 6 Responsive Service Cards Grid (2 cols on mobile, 3 cols on tablet, 6 cols on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {servicesData.map((service) => {
            const IconComponent = SERVICE_ICONS[service.id] || Sparkles;

            return (
              <div
                key={service.id}
                className="group bg-white rounded-xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-card hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    
                    {/* Pink Icon Floating Circle Badge */}
                    <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border border-blush-200 text-blush-600 shadow-sm flex items-center justify-center transition-transform group-hover:scale-110">
                      <IconComponent className="w-4 h-4 text-blush-500" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="pt-6 pb-4 px-3 text-center">
                    <h3 className="font-serif text-sm sm:text-base font-bold text-dark uppercase tracking-tight group-hover:text-blush-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-stone-500 text-[11px] sm:text-xs leading-relaxed mt-1.5 line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="pb-4 px-3 text-center border-t border-stone-50 pt-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-[11px] font-semibold tracking-wider uppercase text-blush-600 hover:text-blush-700 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-700 flex items-center justify-center shadow-sm"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full relative">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-blush-200">
                    {selectedService.duration} • {selectedService.price}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
                    {selectedService.name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-stone-600 text-sm leading-relaxed mb-4">
                {selectedService.fullDesc}
              </p>

              <div className="mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-2">
                  Treatment Inclusions:
                </span>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-blush-500">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const s = selectedService;
                    setSelectedService(null);
                    onBookService(s.name);
                  }}
                  className="w-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold tracking-wider uppercase py-3 rounded-full text-center shadow-md transition-all"
                >
                  BOOK THIS SERVICE
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
