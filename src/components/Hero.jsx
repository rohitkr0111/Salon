import React, { useState } from 'react';
import { Play, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Hero({ onBookClick }) {
  const { hero } = siteConfig;
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section id="hero" className="relative bg-gradient-to-br from-[#FFF5F7] via-[#F8E5E9] to-[#F4DEE4] overflow-hidden py-12 lg:py-20 border-b border-blush-100">
      
      {/* Subtle Floating Petals (Pure CSS Animation) */}
      <div className="absolute top-12 left-10 w-6 h-6 rounded-full bg-blush-300/40 blur-[1px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-16 left-1/3 w-8 h-8 rounded-full bg-blush-400/30 blur-[1px] animate-float-slower pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-5 h-5 rounded-full bg-blush-300/50 blur-[1px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-10 h-10 rounded-full bg-blush-200/50 blur-[2px] animate-float-slower pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-6 text-center lg:text-left pt-4 lg:pt-0">
            
            {/* Cursive Decorative Subtitle */}
            <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-1 transform -rotate-1 select-none">
              {hero.scriptSubtitle}
            </div>

            {/* Giant Bold Headline */}
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-dark leading-[0.95] mb-3">
              {hero.title}
            </h1>

            {/* Supporting Headline */}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-stone-800 tracking-normal mb-5">
              {hero.subtitle}
            </h2>

            {/* Description */}
            <p className="text-stone-600 text-sm sm:text-base font-normal max-w-lg mx-auto lg:mx-0 leading-relaxed mb-8">
              {hero.description}
            </p>

            {/* Dual CTAs (Matching reference screenshot) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="bg-blush-500 hover:bg-blush-600 text-white font-semibold text-xs tracking-wider uppercase py-3.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{hero.primaryCtaText}</span>
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="bg-white/80 hover:bg-white text-dark font-semibold text-xs tracking-wider uppercase py-3.5 px-7 rounded-full border border-stone-200 shadow-sm hover:shadow transition-all flex items-center gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-blush-100 flex items-center justify-center text-blush-600">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>{hero.secondaryCtaText}</span>
              </button>
            </div>

          </div>

          {/* Right Image Column (Matching reference layout) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-xl">
              
              {/* Soft Radial Ambient Behind Model */}
              <div className="absolute inset-0 bg-gradient-to-t from-blush-300/40 to-transparent rounded-full filter blur-2xl transform scale-95 pointer-events-none" />

              {/* Main Model Photography */}
              <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl border-4 border-white/60 group">
                <img
                  src={hero.modelImage}
                  alt="Glamour Beauty Model"
                  className="w-full h-[380px] sm:h-[480px] lg:h-[540px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle soft gradient fade at base for integration */}
                <div className="absolute inset-0 bg-gradient-to-t from-blush-900/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Small floating badge */}
              <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:-left-6 bg-white/95 backdrop-blur-md py-3 px-5 rounded-2xl shadow-lg border border-blush-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blush-100 flex items-center justify-center text-blush-600 text-lg">
                  ✨
                </div>
                <div>
                  <div className="text-xs font-bold text-dark">5-Star Luxury Experience</div>
                  <div className="text-[10px] text-stone-500">Over 2,500 Happy Clients</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-dark rounded-2xl overflow-hidden max-w-2xl w-full aspect-video shadow-2xl">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 text-white hover:text-blush-400 p-2"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Glamour Salon Showcase Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
