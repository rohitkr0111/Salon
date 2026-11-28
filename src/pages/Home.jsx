import React, { useState } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import AboutOffer from '../components/AboutOffer';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Appointment from '../components/Appointment';
import Location from '../components/Location';

export default function Home({ onBookClick, onBookService, bookingModalOpen, setBookingModalOpen, preselectedService }) {
  return (
    <main>
      <Hero onBookClick={onBookClick} />
      <Services onBookService={onBookService} />
      <AboutOffer onBookClick={onBookClick} />
      <Gallery />
      <Testimonials />
      <Appointment preselectedService={preselectedService} />
      <Location />
    </main>
  );
}
