import React, { useState } from 'react';
import { Calendar, Clock, Sparkles, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/services';

export default function Appointment({ preselectedService = '', onCloseModal = null, isModal = false }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || servicesData[0].name,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '11:00 AM',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.phone.trim()) errs.phone = 'Please enter your phone number';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Please enter a valid email';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const ref = 'GLAM-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setSubmitted(true);

    // Prepare WhatsApp Pre-filled message
    const waText = encodeURIComponent(
      `Hello Glamour Beauty Salon! 🌸\n\nI would like to book an appointment:\n• Ref: ${ref}\n• Name: ${formData.name}\n• Service: ${formData.service}\n• Date: ${formData.date}\n• Time: ${formData.time}\n• Phone: ${formData.phone}\n• Notes: ${formData.message || 'None'}\n\nPlease confirm availability. Thank you!`
    );

    const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${waText}`;

    // Auto-open WhatsApp after brief delay or give user instant button
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <section id="appointment" className={`py-16 sm:py-20 ${isModal ? 'p-0' : 'bg-gradient-to-br from-[#FFF8FA] via-ivory to-blush-50 border-b border-stone-200'}`}>
      <div className={`${isModal ? 'w-full' : 'max-w-4xl mx-auto px-4 sm:px-8'}`}>
        
        {!isModal && (
          <div className="text-center mb-12">
            <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-0.5">
              Reserve Your Time
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark uppercase mb-2">
              BOOK AN APPOINTMENT
            </h2>
            <div className="flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-blush-300"></span>
              <span className="text-blush-500 text-xs">◆</span>
              <span className="w-8 h-[1px] bg-blush-300"></span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-card relative">
          
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs uppercase font-mono tracking-widest text-stone-400">Appointment Request Sent</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark mt-1 mb-2">
                Thank You, {formData.name}!
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed mb-6">
                Your appointment request for <strong>{formData.service}</strong> on <strong>{formData.date} at {formData.time}</strong> has been received with reference <span className="font-mono font-bold text-blush-600">{bookingRef}</span>.
              </p>
              
              <div className="bg-blush-50/60 border border-blush-100 rounded-xl p-4 max-w-sm mx-auto text-xs text-stone-700 mb-6 flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Redirecting to WhatsApp to complete confirmation with our front desk...</span>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    if (onCloseModal) onCloseModal();
                  }}
                  className="bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold py-2.5 px-6 rounded-full"
                >
                  Close & Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  />
                  {errors.name && <span className="text-[11px] text-red-500 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+92 312 3456789"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  />
                  {errors.phone && <span className="text-[11px] text-red-500 mt-1 block">{errors.phone}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ayesha@example.com"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  />
                  {errors.email && <span className="text-[11px] text-red-500 mt-1 block">{errors.email}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Select Service *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.price})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Preferred Time Slot *
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                  >
                    <option value="10:30 AM">10:30 AM (Morning)</option>
                    <option value="11:30 AM">11:30 AM (Morning)</option>
                    <option value="01:30 PM">01:30 PM (Afternoon)</option>
                    <option value="03:00 PM">03:00 PM (Afternoon)</option>
                    <option value="05:00 PM">05:00 PM (Evening)</option>
                    <option value="06:30 PM">06:30 PM (Evening)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Additional Notes (Optional)
                </label>
                <textarea
                  rows="2"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about special skin sensitivities, wedding dates, or stylist preferences..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2 text-xs text-dark focus:bg-white focus:border-blush-500 outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold tracking-wider uppercase py-3.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>CONFIRM APPOINTMENT</span>
              </button>

              <p className="text-[10px] text-center text-stone-400 font-mono">
                Instant WhatsApp verification • No upfront deposit required
              </p>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
