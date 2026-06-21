import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#d97706] to-[#92400e] rounded"></div>
            <a href="#home" className="font-serif text-2xl font-bold tracking-tight text-[#f5f5f5]">
              Mphaya & Lesley's
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[1px] text-[#a1a1aa] hover:text-[#f5f5f5] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservations"
              className="bg-brand text-white px-6 py-2.5 rounded font-semibold text-[13px] uppercase tracking-wide transition-colors"
            >
              Book a Table
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#a1a1aa] hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-surface border-b border-white/10"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-xs uppercase tracking-[1px] text-[#a1a1aa] hover:text-[#f5f5f5] hover:bg-white/5 rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 px-3">
              <a
                href="#reservations"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-brand text-white px-5 py-3 rounded font-semibold text-[13px] uppercase tracking-wide transition-colors"
              >
                Book a Table
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
