import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Heart } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);

  const prevReview = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : testimonialsData.length - 1));
  };

  const nextReview = () => {
    setStartIndex((prev) => (prev < testimonialsData.length - 1 ? prev + 1 : 0));
  };

  // Get 3 visible testimonials (with wrapping)
  const getVisibleTestimonials = () => {
    const list = [];
    for (let i = 0; i < 3; i++) {
      const idx = (startIndex + i) % testimonialsData.length;
      list.push(testimonialsData[idx]);
    }
    return list;
  };

  const visibleList = getVisibleTestimonials();

  return (
    <section id="reviews" className="py-20 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header (Matching Reference) */}
        <div className="text-center mb-14">
          <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-0.5">
            What Our Clients Say
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark uppercase mb-2">
            CLIENT REVIEWS
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-blush-300"></span>
            <span className="text-blush-500 text-xs">♥</span>
            <span className="w-8 h-[1px] bg-blush-300"></span>
          </div>
        </div>

        {/* Testimonials Carousel Wrapper with Left & Right Arrow Buttons (from reference) */}
        <div className="relative flex items-center justify-center gap-3 sm:gap-6">
          
          {/* Previous Arrow Button (Pink circle from reference) */}
          <button
            type="button"
            onClick={prevReview}
            className="w-10 h-10 rounded-full bg-blush-500 hover:bg-blush-600 text-white flex items-center justify-center shadow-md transition-all shrink-0 hover:scale-105 active:scale-95"
            aria-label="Previous Testimonials"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>

          {/* Testimonial Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {visibleList.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="bg-ivory rounded-2xl p-6 sm:p-7 border border-stone-200/80 shadow-sm hover:shadow-card transition-all flex flex-col justify-between text-center relative group"
              >
                <div>
                  {/* 5 Golden Stars */}
                  <div className="flex justify-center items-center gap-1 text-gold mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 italic">
                    "{item.review}"
                  </p>
                </div>

                {/* Client Profile Info */}
                <div className="pt-4 border-t border-stone-200/60 flex items-center justify-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-blush-200 shadow-xs"
                  />
                  <div className="text-left">
                    <span className="text-xs font-bold text-dark block">
                      — {item.name}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Next Arrow Button (Pink circle from reference) */}
          <button
            type="button"
            onClick={nextReview}
            className="w-10 h-10 rounded-full bg-blush-500 hover:bg-blush-600 text-white flex items-center justify-center shadow-md transition-all shrink-0 hover:scale-105 active:scale-95"
            aria-label="Next Testimonials"
          >
            <ChevronRight className="w-5 h-5 -mr-0.5" />
          </button>

        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => setStartIndex(i)}
              className={`h-2 rounded-full transition-all ${
                startIndex === i ? 'w-6 bg-blush-500' : 'w-2 bg-stone-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
