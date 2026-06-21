import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-32 flex items-center min-h-[90vh] overflow-hidden">
      {/* Background Image (Using placeholder since no custom images) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0c] to-[#0c0c0c]/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2670"
          alt="Restaurant interior"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-brand font-bold uppercase tracking-[2px] text-xs mb-4"
        >
          Welcome to the tuckshop
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-5xl md:text-[64px] leading-[1.1] text-white mb-6 max-w-4xl"
        >
          Honest Food,<br /> <span className="italic text-brand">Served with Soul.</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base text-[#a1a1aa] mb-10 max-w-2xl leading-[1.6]"
        >
          Experience hearty, flavor-packed meals made from scratch daily. 
          Your new favorite spot in the neighborhood.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#reservations"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold uppercase tracking-[1px] rounded bg-brand text-white hover:bg-brand-dark transition-colors"
          >
            Reserved a Table
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold uppercase tracking-[1px] rounded border border-brand text-brand hover:bg-brand/10 transition-colors"
          >
            Explore Menu
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
