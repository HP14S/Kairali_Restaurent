import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Wifi, Award, Navigation, MessageCircle } from 'lucide-react';
import { safeStorage } from '../utils/storage';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMessageSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Save locally using safeStorage wrapper
      const inboxList = JSON.parse(safeStorage.getItem('kairali_messages') || '[]');
      inboxList.push({
        ...formData,
        id: 'msg-' + Math.random().toString(36).substring(2, 11),
        createdAt: new Date().toISOString()
      });
      safeStorage.setItem('kairali_messages', JSON.stringify(inboxList));
    }, 1200);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSuccess(false);
  };

  const facilities = [
    { label: 'Air Conditioning', desc: 'Individually regulated zones matching classic heritage aesthetics.' },
    { label: 'Premium Valet Parking', desc: 'Secure parking deck catering completely to 75+ motor vehicles.' },
    { label: 'Family Banquet Tables', desc: 'Dedicated layout grids perfect for grand traditional multi-generational events.' },
    { label: 'Complimentary High-speed Wi-Fi', desc: 'High-speed internet access throughout the heritage courtyard.' },
    { label: 'Partnered Online Delivery', desc: 'Secure takeaway containers packed freshly inside thermal leaf layers.' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-cream overflow-hidden">
      {/* Page Title */}
      <section className="bg-primary pt-16 pb-20 text-cream text-center relative">
        <div className="absolute inset-0 bg-dark z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200"
            alt="Courtyard dining at sunset"
            className="w-full h-full object-cover filter blur-[1px]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-secondary text-xs sm:text-sm tracking-[0.3em] font-sans font-bold uppercase block">
            The Sanctuary Location
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">Contact & Locator</h1>
          <p className="text-cream/85 max-w-xl mx-auto text-xs sm:text-sm font-light">
            Locate Kairali Heritage Manor in Kochi, schedule direct call-ins, or order takeaways.
          </p>
        </div>
      </section>

      {/* Main Coordinate Section & Feedbacks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Coordinates Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase block">
                The Heritage Manor
              </span>
              <h2 className="font-serif text-3xl font-bold text-primary">Get In Touch</h2>
            </div>

            {/* Core Info cards */}
            <div className="space-y-6">
              {/* Card Address */}
              <div className="flex gap-4 p-5 bg-white border border-secondary/10 shadow-md rounded-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-primary">Location Coordinates</h3>
                  <p className="text-xs text-text-main font-light leading-relaxed">
                    Heritage Villa, NH-47 Bypass, Kochi, <br />
                    Kerala, PIN-682025
                  </p>
                </div>
              </div>

              {/* Card Phone */}
              <div className="flex gap-4 p-5 bg-white border border-secondary/10 shadow-md rounded-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-primary">Direct Hotlines</h3>
                  <p className="text-xs text-text-main font-light font-semibold text-primary">
                    +91 90000 00000
                  </p>
                  <p className="text-xs text-text-main font-light">
                    +91 90000 11111 <span className="text-[10px] text-gray-400 font-light italic">(Valet Queries)</span>
                  </p>
                </div>
              </div>

              {/* Card Email */}
              <div className="flex gap-4 p-5 bg-white border border-secondary/10 shadow-md rounded-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-primary">Electronic Mail</h3>
                  <p className="text-xs text-text-main font-light text-primary font-medium">
                    dine@kairalicafe.com
                  </p>
                  <p className="text-xs text-text-main font-light">
                    events@kairalicafe.com <span className="text-[10px] text-gray-400 font-light italic">(Marriage Sadhya)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="space-y-3 pt-4">
              <a
                href="tel:+919000000000"
                className="w-full text-center bg-primary text-cream font-serif font-bold py-3.5 tracking-widest text-xs uppercase block hover:bg-secondary hover:text-dark transition-all rounded-sm shadow-md"
              >
                Call Now (+91 90000 00000)
              </a>

              <a
                href="https://wa.me/919000000000?text=Hello%20Kairali%20Restaurant,%20I'd%20like%20to%20order%20some%20delicious%20takeaway%20food."
                target="_blank"
                rel="noreferrer"
                className="w-full text-center bg-[#25D366] text-white font-serif font-bold py-3.5 tracking-widest text-xs uppercase block hover:scale-[1.01] transition-all rounded-sm shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Order Takeaway on WhatsApp
              </a>
            </div>
          </div>

          {/* Feedback Form Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-secondary/10 shadow-2xl rounded-sm">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 text-secondary flex items-center justify-center border border-secondary/30">
                  <ShieldCheck className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary">Message Dispatched!</h3>
                <p className="text-xs text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
                  Thank you for writing. We have received your query and saved it locally. Our team will read and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-primary text-cream font-serif text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-sm hover:colors hover:bg-secondary hover:text-dark transition-colors cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleMessageSubmit} className="space-y-6">
                <div className="space-y-1 text-center">
                  <h3 className="font-serif text-2xl font-bold text-primary">Electronic Dispatch</h3>
                  <p className="text-xs text-gray-400 font-light">Have feedback or corporate reservation queries? Drop our team a line.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Radhika Nair"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 bg-cream border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary text-primary"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. radhika@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 bg-cream border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary text-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-primary">Topic / Inquiry Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="e.g. Corporate Lunch, Marriage Sadhya reservation..."
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-3 bg-cream border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary text-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-primary">Your Message Details</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="e.g. Tell us your thoughts, special requirements, bulk bookings timeline..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-3 bg-cream border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary text-primary resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-cream font-serif font-bold py-3.5 tracking-widest text-xs uppercase block hover:bg-secondary hover:text-dark transition-colors rounded-sm cursor-pointer shadow-md text-center border border-primary"
                >
                  {isSubmitting ? 'Dispatching...' : 'Dispatch Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Facilities Section checklist */}
      <section className="bg-primary text-cream py-20 relative border-t border-b border-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-secondary text-xs tracking-widest font-sans font-bold uppercase block">
              Our Hospitality Deliveries
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cream">Manor Amenities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div key={idx} className="p-6 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all rounded-sm text-left space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary border border-secondary/20 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-cream">{fac.label}</h3>
                </div>
                <p className="text-xs text-cream/70 font-light leading-relaxed font-sans">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Locator embed */}
      <section className="relative h-[450px] w-full bg-dark/20 border-t border-secondary/15">
        <div className="absolute top-4 left-4 z-10 bg-primary/95 backdrop-blur-md px-5 py-4 text-cream max-w-xs border border-secondary/20 rounded-sm shadow-xl space-y-2 text-left hidden sm:block">
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-secondary animate-pulse" />
            <h4 className="font-serif font-bold text-sm text-secondary uppercase tracking-wider">Coordinates</h4>
          </div>
          <p className="text-[11px] font-sans text-cream/80 leading-relaxed font-light">
            We are situated along the NH-47 Bypass road in Kochi, 15 minutes away from Ernakulam Junction. Premium valet teams stand ready.
          </p>
        </div>
        <iframe
          src="https://maps.google.com/maps?q=Kochi,+Kerala,+India&t=&z=14&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0 grayscale saturate-25"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer"
          title="Google Map Locator of Kairali"
        />
      </section>
    </div>
  );
}
