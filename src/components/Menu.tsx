import { motion } from 'motion/react';
import { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { formatCurrency } from '../utils';

export default function Menu() {
  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'] as const;
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="menu" className="py-24 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-brand uppercase tracking-[2px] mb-2">Our Offerings</h2>
          <h3 className="text-4xl md:text-[64px] font-serif text-white">The Menu</h3>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded text-xs font-semibold uppercase tracking-wide transition-colors ${
                activeCategory === category
                  ? 'bg-brand text-white border border-brand'
                  : 'bg-white/5 text-[#a1a1aa] border border-white/10 hover:text-white hover:border-brand/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {filteredItems.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={item.id}
              className="group"
            >
              <div className="flex justify-between items-baseline border-b border-white/10 pb-2 mb-3">
                <h4 className="text-base font-semibold text-white flex items-center gap-2">
                  {item.name}
                  {item.isVegetarian && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-500/20 text-green-400" title="Vegetarian">
                      V
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-400" title="Spicy">
                      🌶️
                    </span>
                  )}
                </h4>
                <span className="text-base font-semibold text-brand">
                  {formatCurrency(item.price)}
                </span>
              </div>
              <p className="text-[#a1a1aa] text-xs leading-[1.6]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
