import React from 'react';
import Location from '../components/Location';
import Appointment from '../components/Appointment';

export default function Contact() {
  return (
    <div className="py-12 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 text-center">
        <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-1">
          Get in Touch
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-dark uppercase mb-4">
          CONTACT & RESERVATIONS
        </h1>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          We invite you to experience our salon sanctuary. Drop by, call us, or reserve your session online.
        </p>
      </div>

      <Location />
      <Appointment />
    </div>
  );
}
