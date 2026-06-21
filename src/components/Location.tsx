import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-xs font-bold text-brand uppercase tracking-[2px] mb-2">Find Us</h2>
            <h3 className="font-serif text-4xl md:text-[64px] text-white mb-8 leading-[1.1]">Drop by for a bite</h3>
            
            <p className="text-base text-[#a1a1aa] mb-10 leading-[1.6]">
              Located in the heart of the neighborhood, Mphaya & Lesley's Tuckshop is your everyday escape for great food and good times.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-white/5 p-3 rounded shadow-sm border border-white/10">
                  <MapPin className="text-brand h-6 w-6" />
                </div>
                <div className="ml-5">
                  <h4 className="text-base font-semibold text-white mb-1">Address</h4>
                  <p className="text-[#a1a1aa] text-sm leading-[1.6]">
                    123 Culinary Boulevard<br />
                    Main Street District<br />
                    Cityville, ST 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-white/5 p-3 rounded shadow-sm border border-white/10">
                  <Clock className="text-brand h-6 w-6" />
                </div>
                <div className="ml-5">
                  <h4 className="text-base font-semibold text-white mb-1">Opening Hours</h4>
                  <p className="text-[#a1a1aa] text-sm leading-[1.6]">
                    <span className="block">Mon - Thu: 11:30 AM - 10:00 PM</span>
                    <span className="block">Fri - Sat: 11:30 AM - 11:00 PM</span>
                    <span className="block">Sunday: 12:00 PM - 9:00 PM</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-white/5 p-3 rounded shadow-sm border border-white/10">
                  <Phone className="text-brand h-6 w-6" />
                </div>
                <div className="ml-5">
                  <h4 className="text-base font-semibold text-white mb-1">Contact</h4>
                  <p className="text-[#a1a1aa] text-sm leading-[1.6]">
                    <span className="block">Phone: (555) 123-4567</span>
                    <span className="block">Email: hello@mphaya-lesleys.com</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed (Placeholder standard iframe for now) */}
          <div className="h-[500px] w-full bg-surface-light rounded overflow-hidden shadow-xl border border-white/10 relative">
            <div className="absolute inset-0 pointer-events-none bg-brand/5 mix-blend-overlay z-10 hidden"></div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d102927.42621111624!2d-118.43577382404556!3d34.0205282496791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1709405625442!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location Map"
              className="grayscale invert opacity-80"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
