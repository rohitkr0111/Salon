import React from 'react';
import Services from '../components/Services';
import Appointment from '../components/Appointment';

export default function ServicesPage({ onBookService, preselectedService }) {
  return (
    <div className="py-12 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 text-center">
        <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-1">
          Menu of Radiance
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-dark uppercase mb-4">
          OUR SALON SERVICES
        </h1>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Explore our complete collection of hair sculpting, bridal makeup, revitalizing facials, and nail spa rituals.
        </p>
      </div>

      <Services onBookService={onBookService} />
      <Appointment preselectedService={preselectedService} />
    </div>
  );
}
