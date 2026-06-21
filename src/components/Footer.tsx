export default function Footer() {
  return (
    <footer className="bg-[#080808] text-[#a1a1aa] py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#d97706] to-[#92400e] rounded flex-shrink-0"></div>
              <span className="font-serif text-2xl font-bold text-[#f5f5f5] tracking-tight">
                Mphaya & Lesley's
              </span>
            </div>
            <p className="text-sm">
              Honest food, served with soul. Your local Tuckshop.
            </p>
          </div>
          
          <div className="flex space-x-6 text-xs uppercase tracking-[1px]">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#menu" className="hover:text-white transition-colors">Menu</a>
            <a href="#reservations" className="hover:text-white transition-colors">Reservations</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-xs text-center flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Mphaya & Lesley's Tuckshop. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for the neighborhood.</p>
        </div>
      </div>
    </footer>
  );
}
