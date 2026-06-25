import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar as CalendarIcon, Clock, Users, CheckCircle, MessageSquare } from 'lucide-react';
import { safeStorage } from '../../utils/storage';

export default function BookTableModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '12:30 PM',
    guests: '2 Guests',
    comments: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const timeslots = [
    { label: 'Breakfast Slots', slots: ['08:00 AM', '09:00 AM', '10:00 AM'] },
    { label: 'Lunch Slots', slots: ['12:30 PM', '01:30 PM', '02:30 PM'] },
    { label: 'Dinner Slots', slots: ['07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'] },
  ];

  const guestOptions = [
    '1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6+ Guests'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectSlot = (slot) => {
    setFormData(prev => ({ ...prev, time: slot }));
  };

  const handleSelectGuests = (count) => {
    setFormData(prev => ({ ...prev, guests: count }));
  };

  const handleSubmit = (e, viaWhatsApp = false) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      setValidationError('Please fill in your name, phone number, and preferred date.');
      return;
    }

    setValidationError(null);
    setIsSubmitting(true);

    // Simulate luxury API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Store in local storage for a real persistence mock
      const existingBookings = JSON.parse(safeStorage.getItem('kairali_bookings') || '[]');
      existingBookings.push({
        ...formData,
        id: 'res-' + Math.random().toString(36).substring(2, 11),
        createdAt: new Date().toISOString()
      });
      safeStorage.setItem('kairali_bookings', JSON.stringify(existingBookings));

      if (viaWhatsApp) {
        const textMessage = `Hello Kairali! I would like to reserve a table:\n` +
          `• Name: ${formData.name}\n` +
          `• Guests: ${formData.guests}\n` +
          `• Date: ${formData.date}\n` +
          `• Time: ${formData.time}\n` +
          `• Contact: ${formData.phone}\n` +
          `• Note: ${formData.comments || 'None'}`;
        
        try {
          window.open(`https://wa.me/919000000000?text=${encodeURIComponent(textMessage)}`, '_blank', 'noreferrer');
        } catch (e) {
          console.warn('window.open was blocked or is unsupported. App remains functional.', e);
        }
      }
    }, 1500);
  };

  const resetAndClose = () => {
    setIsSuccess(false);
    setValidationError(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '12:30 PM',
      guests: '2 Guests',
      comments: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-dark/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-cream border border-secondary/15 rounded-sm shadow-2xl overflow-hidden w-full max-w-2xl relative z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary text-cream p-6 flex items-center justify-between border-b border-secondary/10">
              <div>
                <h3 className="font-serif text-2xl tracking-wide text-secondary">Table Reservation</h3>
                <p className="text-xs text-cream/70 font-light mt-0.5">Experience authentic Royal Kerala hospitality.</p>
              </div>
              <button
                onClick={resetAndClose}
                className="text-cream/70 hover:text-white hover:rotate-90 transition-all duration-300 p-1.5 rounded-full border border-cream/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isSuccess ? (
                /* Success Slate */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center space-y-4"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-secondary mb-2 border border-secondary/20">
                    <CheckCircle className="w-10 h-10 animate-pulse" />
                  </div>
                  <h4 className="font-serif text-2xl text-primary font-bold">Reservation Requested!</h4>
                  <div className="max-w-md mx-auto space-y-2 text-sm text-text-main font-light leading-relaxed">
                    <p>
                      Thank you, <strong className="text-primary font-semibold">{formData.name}</strong>. We have securely saved your booking inquiry of <strong className="text-primary">{formData.guests}</strong> on <strong className="text-secondary">{formData.date}</strong> at <strong className="text-primary">{formData.time}</strong>.
                    </p>
                    <p className="text-xs text-gray-400">
                      We will reach out to you on <span className="text-primary font-medium">{formData.phone}</span> within 15 minutes to confirm availability.
                    </p>
                  </div>
                  <div className="pt-6">
                    <button
                      onClick={resetAndClose}
                      className="bg-primary text-cream font-serif px-8 py-3 rounded-sm hover:bg-secondary hover:text-dark transition-colors tracking-widest text-xs font-bold uppercase cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Reservation Form */
                <form className="space-y-6">
                  {/* Step 1: Guest Selection */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-secondary" />
                      Number of Guests
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {guestOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectGuests(opt)}
                          className={`py-2 px-1 text-xs font-medium cursor-pointer border rounded-sm transition-all text-center ${
                            formData.guests === opt
                              ? 'bg-primary text-secondary border-primary shadow-sm'
                              : 'bg-white text-text-main border-gray-200 hover:border-secondary hover:bg-cream'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Date Picker */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5 text-left">
                        <CalendarIcon className="w-3.5 h-3.5 text-secondary animate-bounce" />
                        Select Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={handleChange}
                        className="w-full p-3 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5 text-left">
                        <Clock className="w-3.5 h-3.5 text-secondary" />
                        Aesthetic Target Slot
                      </label>
                      <div className="h-full p-3 bg-white border border-gray-200 rounded-sm text-sm font-medium text-primary">
                        {formData.time} (Selected below)
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Time Slot Selector Chips */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-secondary" />
                      Aesthetic Time Selection
                    </label>
                    <div className="bg-white p-4 border border-gray-150 rounded-sm space-y-4">
                      {timeslots.map((group) => (
                        <div key={group.label} className="space-y-1.5">
                          <p className="text-[10px] font-bold tracking-wider uppercase text-gray-400">{group.label}</p>
                          <div className="flex flex-wrap gap-2">
                            {group.slots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => handleSelectSlot(slot)}
                                className={`py-1.5 px-3 text-xs rounded-full cursor-pointer transition-all ${
                                  formData.time === slot
                                    ? 'bg-secondary text-dark font-semibold'
                                    : 'bg-gray-100 text-text-main hover:bg-cream hover:text-secondary'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 4: Personal Information */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Contact Details
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-3 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors"
                      />
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="Mobile digits (+91 ...)"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-3 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors"
                      />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address for digital confirmation"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>

                  {/* Optional Notes */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Culinary Requests / Dietary Notes
                    </label>
                    <textarea
                      name="comments"
                      rows={2}
                      placeholder="e.g. Traditional Sadhya requests, seating near the water pond, high-chair for baby, allergy restrictions..."
                      value={formData.comments}
                      onChange={handleChange}
                      className="w-full p-3 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
                    />
                  </div>
                  
                  {validationError && (
                    <div className="bg-red-50 text-red-600 border border-red-200 text-xs p-3 rounded-sm font-sans font-medium text-left">
                      {validationError}
                    </div>
                  )}

                  {/* Submit Actions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={(e) => handleSubmit(e, false)}
                      className="w-full bg-primary text-cream font-serif font-bold py-3.5 rounded-sm hover:colors hover:bg-primary-hover transition-colors tracking-widest text-xs uppercase flex items-center justify-center gap-2 cursor-pointer border border-primary"
                    >
                      {isSubmitting ? 'Securing...' : 'Verify & Reserve'}
                    </button>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={(e) => handleSubmit(e, true)}
                      className="w-full bg-[#25D366] text-white font-serif font-bold py-3.5 rounded-sm hover:scale-[1.01] transition-all tracking-widest text-xs uppercase flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-green-200"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Book over WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
