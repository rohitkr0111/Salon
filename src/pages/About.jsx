import React from 'react';
import { siteConfig } from '../config/siteConfig';
import AboutOffer from '../components/AboutOffer';
import Testimonials from '../components/Testimonials';

export default function About({ onBookClick }) {
  const { about } = siteConfig;

  return (
    <div className="py-12 bg-ivory">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-12 text-center">
        <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-1">
          Our Story
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-dark uppercase mb-4">
          ABOUT GLAMOUR SALON
        </h1>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Discover our philosophy of mindful self-care, artisanal hair craft, and royal bridal couture.
        </p>
      </div>

      <AboutOffer onBookClick={onBookClick} />

      {/* Values Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center mx-auto mb-4 text-xl">
              🌿
            </div>
            <h3 className="font-serif text-xl font-bold text-dark mb-2">Organic & Pure Formulations</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              We exclusively use ammonia-free colors, sulfate-free cleansers, and cold-pressed plant botanicals.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center mx-auto mb-4 text-xl">
              👑
            </div>
            <h3 className="font-serif text-xl font-bold text-dark mb-2">Master Artists Only</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Our stylists and dermatological estheticians hold minimum 8+ years international training.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center mx-auto mb-4 text-xl">
              ✨
            </div>
            <h3 className="font-serif text-xl font-bold text-dark mb-2">Unhurried Sanctuary</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              No double-booking. Your appointed bay is reserved solely for your relaxation and renewal.
            </p>
          </div>
        </div>
      </div>

      <Testimonials />
    </div>
  );
}
