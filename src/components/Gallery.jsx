import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { galleryData } from '../data/gallery';

export default function Gallery() {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const openLightbox = (index) => setActiveLightboxIndex(index);
  const closeLightbox = () => setActiveLightboxIndex(null);

  const prevImage = () => {
    setActiveLightboxIndex((prev) => (prev > 0 ? prev - 1 : galleryData.length - 1));
  };

  const nextImage = () => {
    setActiveLightboxIndex((prev) => (prev < galleryData.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="py-20 bg-ivory border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header (Matching Reference) */}
        <div className="text-center mb-12">
          <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-0.5">
            Our Work Speaks
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark uppercase mb-2">
            GALLERY
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-blush-300"></span>
            <span className="text-blush-500 text-xs">♥</span>
            <span className="w-8 h-[1px] bg-blush-300"></span>
          </div>
        </div>

        {/* 8 Images Horizontal Grid (Matching reference image composition) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {galleryData.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer shadow-sm border border-stone-200/80 bg-stone-100"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-blush-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 text-white">
                <span className="text-[9px] uppercase font-mono tracking-widest text-blush-200 block truncate">
                  {item.category}
                </span>
                <span className="text-[11px] font-semibold leading-tight line-clamp-1">
                  {item.title}
                </span>
                <div className="mt-1 flex items-center gap-1 text-[9px] text-white/80">
                  <Eye className="w-3 h-3" />
                  <span>Inspect</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered View More Button (Directly from reference screenshot) */}
        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="bg-blush-500 hover:bg-blush-600 text-white text-[11px] font-bold tracking-wider uppercase py-2.5 px-8 rounded-full shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5"
          >
            VIEW MORE
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-blush-400 p-2 text-2xl z-20"
            aria-label="Close Lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-blush-400 p-2 z-20 bg-white/10 hover:bg-white/20 rounded-full"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-blush-400 p-2 z-20 bg-white/10 hover:bg-white/20 rounded-full"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-3xl max-h-[85vh] flex flex-col items-center">
            <img
              src={galleryData[activeLightboxIndex].image}
              alt={galleryData[activeLightboxIndex].title}
              className="max-h-[68vh] w-auto object-contain rounded-lg border border-white/20 shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase font-mono tracking-widest text-blush-300">
                {galleryData[activeLightboxIndex].category} • {activeLightboxIndex + 1} of {galleryData.length}
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold mt-0.5">
                {galleryData[activeLightboxIndex].title}
              </h4>
              <p className="text-xs text-stone-300 font-light mt-1 max-w-md">
                {galleryData[activeLightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
