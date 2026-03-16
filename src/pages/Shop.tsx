import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Filter } from 'lucide-react';

const products = [
  { id: 1, name: 'Energy Boost', desc: 'Classic punch with a kick', price: 3.99, rating: 4.9, category: 'energy', img: '1556881286-fc6915169721' },
  { id: 2, name: 'Citrus Storm', desc: 'Zesty lemon-lime explosion', price: 3.99, rating: 4.8, category: 'sugar-free', img: '1622543925917-763c34d1a86e' },
  { id: 3, name: 'Midnight Berry', desc: 'Dark mixed berry fusion', price: 4.49, rating: 5.0, category: 'energy', img: '1556881286-fc6915169721' },
  { id: 4, name: 'Tropical Voltage', desc: 'Mango pineapple rush', price: 3.99, rating: 4.7, category: 'sugar-free', img: '1622543925917-763c34d1a86e' },
  { id: 5, name: 'Neon Watermelon', desc: 'Limited edition summer vibe', price: 5.99, rating: 5.0, category: 'limited', img: '1556881286-fc6915169721' },
  { id: 6, name: 'Arctic Frost', desc: 'Cooling mint and blue raspberry', price: 3.99, rating: 4.6, category: 'energy', img: '1622543925917-763c34d1a86e' },
];

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-4">
            Shop <span className="text-primary">All</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Stock up on your favorite flavors. Buy more, save more with our bundle deals.
          </p>
        </div>

        <div className="flex items-center gap-4 overflow-x-auto pb-2 w-full md:w-auto">
          <Filter size={20} className="text-gray-500 hidden md:block" />
          {['all', 'energy', 'sugar-free', 'limited'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider text-sm whitespace-nowrap transition-colors ${
                activeFilter === filter 
                  ? 'bg-white text-black' 
                  : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
              }`}
            >
              {filter.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, i) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-zinc-900 rounded-3xl p-6 border border-white/5 flex flex-col"
          >
            <Link to={`/product/${product.id}`} className="relative h-64 mb-6 flex justify-center items-center">
              <img 
                src={`https://images.unsplash.com/photo-${product.img}?q=80&w=400&auto=format&fit=crop`} 
                alt={product.name} 
                className="h-full object-contain mix-blend-lighten group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {product.category === 'limited' && (
                <span className="absolute top-0 right-0 bg-accent text-black text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Limited
                </span>
              )}
            </Link>
            
            <div className="flex justify-between items-start mb-2">
              <Link to={`/product/${product.id}`}>
                <h3 className="text-2xl font-display font-bold uppercase hover:text-primary transition-colors">{product.name}</h3>
              </Link>
              <div className="flex items-center gap-1 text-accent bg-accent/10 px-2 py-1 rounded text-sm font-bold">
                <Star size={14} fill="currentColor" /> {product.rating}
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-6 flex-grow">{product.desc}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <span className="text-2xl font-bold">${product.price}</span>
              <button className="px-6 py-3 bg-white/10 hover:bg-primary text-white font-bold uppercase tracking-wider rounded-xl transition-colors">
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
