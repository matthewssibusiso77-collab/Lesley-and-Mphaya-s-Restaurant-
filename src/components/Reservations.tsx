import { useState } from 'react';
import { motion } from 'motion/react';
import { generateId } from '../utils';

export default function Reservations() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call and local storage save
    const formData = new FormData(e.currentTarget);
    const reservation = {
      id: generateId(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      guests: parseInt(formData.get('guests') as string, 10),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    setTimeout(() => {
      // In a real app, send to backend. Here we save to localStorage for demo.
      const existing = JSON.parse(localStorage.getItem('reservations') || '[]');
      localStorage.setItem('reservations', JSON.stringify([...existing, reservation]));
      
      setIsSubmitting(false);
      setSuccess(true);
      e.currentTarget.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  // Get tomorrow's date for the min date attribute
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <section id="reservations" className="py-24 bg-surface-light border-y border-white/10 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-brand uppercase tracking-[2px] mb-2">Save your seat</h2>
          <h3 className="font-serif text-4xl md:text-[64px] text-white mb-6">Book a Table</h3>
          <p className="text-base text-[#a1a1aa] max-w-2xl mx-auto leading-[1.6]">
            Join us for lunch or dinner. We recommend booking in advance, especially for weekends.
            For parties larger than 8, please contact us directly.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface p-8 md:p-10 border border-white/10 rounded-lg shadow-2xl"
        >
          {success ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 text-green-500 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-2xl font-serif font-bold mb-2">Request Received</h4>
              <p className="text-stone-300">
                Thank you for your reservation request. We will contact you shortly to confirm your table.
              </p>
              <button 
                onClick={() => setSuccess(false)}
                className="mt-8 text-brand hover:text-white transition-colors underline"
              >
                Make another booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="guests" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={minDate}
                    required
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-[11px] uppercase tracking-wide text-[#71717a] mb-1.5">Time</label>
                  <select
                    id="time"
                    name="time"
                    required
                    className="w-full bg-[#0c0c0c] border border-[#333] rounded px-3 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                  >
                    <option value="">Select a time</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-transparent border border-brand hover:bg-brand/10 disabled:opacity-50 text-brand font-semibold uppercase tracking-[1px] py-4 rounded transition-colors flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-brand" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Request...
                    </>
                  ) : (
                    'Request Reservation'
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
