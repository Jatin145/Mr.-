import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Droplet, Clock, Utensils } from 'lucide-react';

const flavors = [
  {
    id: 'energy-boost',
    name: 'Energy Boost',
    color: 'bg-red-600',
    glow: 'shadow-[0_0_30px_rgba(220,38,38,0.6)]',
    notes: 'Sweet, Tart, Classic Punch',
    energy: 'High (200mg)',
    bestTime: 'Pre-workout, Morning Kickstart',
    pairing: 'Spicy foods, Citrus fruits',
    img: '1556881286-fc6915169721'
  },
  {
    id: 'citrus-storm',
    name: 'Citrus Storm',
    color: 'bg-yellow-500',
    glow: 'shadow-[0_0_30px_rgba(234,179,8,0.6)]',
    notes: 'Zesty, Refreshing, Lemon-Lime',
    energy: 'Medium (150mg)',
    bestTime: 'Mid-day slump, Gaming sessions',
    pairing: 'Salty snacks, Light salads',
    img: '1622543925917-763c34d1a86e'
  },
  {
    id: 'midnight-berry',
    name: 'Midnight Berry',
    color: 'bg-purple-600',
    glow: 'shadow-[0_0_30px_rgba(147,51,234,0.6)]',
    notes: 'Dark, Rich, Mixed Berries',
    energy: 'High (200mg)',
    bestTime: 'Late night grinds, Focus work',
    pairing: 'Dark chocolate, Nuts',
    img: '1556881286-fc6915169721'
  },
  {
    id: 'neon-watermelon',
    name: 'Neon Watermelon',
    color: 'bg-green-500',
    glow: 'shadow-[0_0_30px_rgba(34,197,94,0.6)]',
    notes: 'Sweet, Juicy, Summer Vibes',
    energy: 'Medium (150mg)',
    bestTime: 'Beach days, Parties',
    pairing: 'BBQ, Fresh fruit',
    img: '1622543925917-763c34d1a86e'
  }
];

export default function FlavorExplorer() {
  const [activeFlavor, setActiveFlavor] = useState(flavors[0]);

  return (
    <div className="min-h-screen pt-10 pb-32 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 transition-colors duration-1000 opacity-20" style={{ backgroundColor: activeFlavor.color.replace('bg-', '') }}></div>
      
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-4">
          Flavor <span className="text-primary">Explorer</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Select a flavor to reveal its unique profile and find your perfect match.
        </p>
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Selector */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
          {flavors.map((flavor) => (
            <button
              key={flavor.id}
              onClick={() => setActiveFlavor(flavor)}
              className={`flex-shrink-0 w-16 h-16 lg:w-full lg:h-auto lg:py-4 lg:px-6 rounded-full lg:rounded-2xl font-display font-bold uppercase tracking-wider transition-all duration-300 border-2 ${
                activeFlavor.id === flavor.id 
                  ? `border-white ${flavor.color} text-white ${flavor.glow} scale-110 lg:scale-105` 
                  : 'border-white/10 bg-zinc-900 text-gray-400 hover:border-white/30'
              }`}
            >
              <span className="hidden lg:block">{flavor.name}</span>
              <span className="lg:hidden block w-full h-full rounded-full" style={{ backgroundColor: flavor.color.replace('bg-', '') }}></span>
            </button>
          ))}
        </div>

        {/* Display */}
        <div className="lg:col-span-9 bg-zinc-900/80 backdrop-blur-xl rounded-3xl border border-white/10 p-8 md:p-12 min-h-[500px] flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeFlavor.id}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ duration: 0.5 }}
              className="w-full md:w-1/2 flex justify-center relative"
            >
              <div className={`absolute inset-0 ${activeFlavor.color} opacity-20 blur-3xl rounded-full`}></div>
              <img 
                src={`https://images.unsplash.com/photo-${activeFlavor.img}?q=80&w=600&auto=format&fit=crop`} 
                alt={activeFlavor.name} 
                className="w-64 h-auto object-contain relative z-10 mix-blend-lighten drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div 
              key={`${activeFlavor.id}-info`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full md:w-1/2 space-y-8"
            >
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-2">{activeFlavor.name}</h2>
                <div className={`h-1 w-20 ${activeFlavor.color} rounded-full`}></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-2 text-gray-400">
                    <Droplet size={20} className={activeFlavor.color.replace('bg-', 'text-')} />
                    <span className="font-bold uppercase text-xs tracking-wider">Taste Notes</span>
                  </div>
                  <p className="font-medium">{activeFlavor.notes}</p>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-2 text-gray-400">
                    <Zap size={20} className={activeFlavor.color.replace('bg-', 'text-')} />
                    <span className="font-bold uppercase text-xs tracking-wider">Energy Level</span>
                  </div>
                  <p className="font-medium">{activeFlavor.energy}</p>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-2 text-gray-400">
                    <Clock size={20} className={activeFlavor.color.replace('bg-', 'text-')} />
                    <span className="font-bold uppercase text-xs tracking-wider">Best Time</span>
                  </div>
                  <p className="font-medium">{activeFlavor.bestTime}</p>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-2 text-gray-400">
                    <Utensils size={20} className={activeFlavor.color.replace('bg-', 'text-')} />
                    <span className="font-bold uppercase text-xs tracking-wider">Pairing</span>
                  </div>
                  <p className="font-medium">{activeFlavor.pairing}</p>
                </div>
              </div>

              <button className={`w-full py-4 ${activeFlavor.color} text-white font-bold uppercase tracking-wider rounded-xl hover:brightness-110 transition-all ${activeFlavor.glow}`}>
                Shop {activeFlavor.name}
              </button>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
