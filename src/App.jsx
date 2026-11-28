import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import Appointment from './components/Appointment';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import Contact from './pages/Contact';
import { X } from 'lucide-react';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const handleOpenBooking = (serviceName = '') => {
    setPreselectedService(serviceName);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setPreselectedService('');
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-ivory text-dark relative selection:bg-blush-200 selection:text-blush-900">
        
        {/* Slim Top Announcement Bar (From Reference) */}
        <TopBar />

        {/* Clean White Sticky Navigation Bar (From Reference) */}
        <Navbar onBookClick={() => handleOpenBooking()} />

        {/* Main Routed Content */}
        <div className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  onBookClick={() => handleOpenBooking()} 
                  onBookService={(name) => handleOpenBooking(name)}
                  preselectedService={preselectedService}
                />
              } 
            />
            <Route 
              path="/about" 
              element={<About onBookClick={() => handleOpenBooking()} />} 
            />
            <Route 
              path="/services" 
              element={
                <ServicesPage 
                  onBookService={(name) => handleOpenBooking(name)} 
                  preselectedService={preselectedService}
                />
              } 
            />
            <Route 
              path="/contact" 
              element={<Contact />} 
            />
          </Routes>
        </div>

        {/* 5-Column Luxury Black Footer (From Reference) */}
        <Footer onBookClick={() => handleOpenBooking()} />

        {/* Floating Quick Action Buttons (Right-side Vertical Pill from Reference) */}
        <FloatingActions onBookClick={() => handleOpenBooking()} />

        {/* Global Appointment Booking Modal */}
        {bookingModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl my-8 animate-in fade-in zoom-in-95">
              
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseBooking}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-4 sm:p-6">
                <div className="text-center mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blush-600">Quick Concierge</span>
                  <h3 className="font-serif text-2xl font-bold text-dark">Book Your Session</h3>
                </div>

                <Appointment 
                  isModal={true} 
                  preselectedService={preselectedService}
                  onCloseModal={handleCloseBooking}
                />
              </div>

            </div>
          </div>
        )}

      </div>
    </BrowserRouter>
  );
}
