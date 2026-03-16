import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Reviews() {
  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-6">
          Real <span className="text-primary">Reviews</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Don't just take our word for it. See what the Mr Drinker crew has to say.
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="text-6xl font-display font-bold text-white">4.9</div>
          <div className="flex flex-col items-start">
            <div className="flex text-accent mb-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <span className="text-gray-400 font-bold uppercase tracking-wider text-sm">Based on 10,000+ reviews</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/5"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex text-accent">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">2 days ago</span>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-4">"Absolutely Game Changing"</h3>
            
            <p className="text-gray-400 mb-8 flex-grow">
              "I've tried every energy drink on the market. This is the only one that doesn't make me feel like my heart is going to explode, but still gives me the focus I need for a 12-hour shift."
            </p>
            
            <div className="flex items-center gap-4 border-t border-white/10 pt-6">
              <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
                <img src={`https://i.pravatar.cc/150?img=${i + 30}`} alt="User" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Verified Customer {i}</p>
                <p className="text-xs text-primary font-bold uppercase tracking-wider">Purchased: Energy Boost</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
