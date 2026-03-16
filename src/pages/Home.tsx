import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Droplet, Flame, ArrowRight, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold uppercase leading-[0.9] mb-6 tracking-tight text-glow">
              Fuel Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Energy.</span><br />
              Own The Moment.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0 font-medium">
              The bold drink built for creators, gamers, athletes and hustlers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                to="/shop" 
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-full hover:bg-red-600 transition-all box-glow hover:scale-105"
              >
                Try Mr Drinker
              </Link>
              <Link 
                to="/flavors" 
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-wider rounded-full hover:bg-white/10 transition-all"
              >
                Explore Flavors
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative flex justify-center"
          >
            <img 
              src="https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=1000&auto=format&fit=crop" 
              alt="Mr Drinker Energy Can" 
              className="w-full max-w-md object-contain drop-shadow-[0_0_30px_rgba(255,0,60,0.6)] mix-blend-lighten"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase mb-12 tracking-wide text-gray-400">
            Thousands Already Drinking Mr Drinker
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-zinc-900 p-8 rounded-2xl border border-white/5">
                <div className="flex justify-center gap-1 mb-4 text-accent">
                  {[...Array(5)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6">
                  "Best energy drink I've ever had. No crash, just pure focus for my 8-hour gaming sessions."
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-white">Alex Gamer</p>
                    <p className="text-xs text-gray-500">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight">Our Top <br/><span className="text-primary">Flavors</span></h2>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-accent font-bold uppercase tracking-wider hover:text-white transition-colors">
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Energy Boost', desc: 'Classic punch with a kick', color: 'from-red-500 to-red-900', img: '1556881286-fc6915169721' },
              { name: 'Citrus Storm', desc: 'Zesty lemon-lime explosion', color: 'from-yellow-400 to-green-600', img: '1622543925917-763c34d1a86e' },
              { name: 'Midnight Berry', desc: 'Dark mixed berry fusion', color: 'from-purple-500 to-indigo-900', img: '1556881286-fc6915169721' },
              { name: 'Tropical Voltage', desc: 'Mango pineapple rush', color: 'from-orange-400 to-red-600', img: '1622543925917-763c34d1a86e' }
            ].map((product, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative bg-zinc-900 rounded-3xl p-6 border border-white/5 overflow-hidden flex flex-col items-center text-center"
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                <div className="relative w-48 h-64 mb-6 z-10">
                  <img 
                    src={`https://images.unsplash.com/photo-${product.img}?q=80&w=400&auto=format&fit=crop`} 
                    alt={product.name} 
                    className="w-full h-full object-contain drop-shadow-2xl mix-blend-lighten group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h3 className="text-2xl font-display font-bold uppercase mb-2 relative z-10">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-6 relative z-10">{product.desc}</p>
                
                <button className="w-full py-3 bg-white/10 hover:bg-primary text-white font-bold uppercase tracking-wider rounded-xl transition-colors relative z-10">
                  Add to Cart - $3.99
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Mr Drinker */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-6 shadow-2xl">
                <Zap size={40} className="text-accent" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase mb-4">Instant Energy</h3>
              <p className="text-red-100 font-medium">200mg of clean caffeine. No jitters. No crash. Just pure performance.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-6 shadow-2xl">
                <Droplet size={40} className="text-accent" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase mb-4">Premium Ingredients</h3>
              <p className="text-red-100 font-medium">Zero sugar options. B-Vitamins. Electrolytes for maximum hydration.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-6 shadow-2xl">
                <Flame size={40} className="text-accent" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase mb-4">Next-Level Flavor</h3>
              <p className="text-red-100 font-medium">Bold, unapologetic taste profiles that actually taste good.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Viral Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-6 tracking-tight">
            Not Just a Drink. <br/><span className="text-accent text-glow-accent">A Movement.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join thousands of creators, athletes, and gamers who fuel their grind with Mr Drinker.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-zinc-900 rounded-2xl overflow-hidden relative group">
                <img 
                  src={`https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop&sig=${i}`} 
                  alt="UGC" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-bold">@user_{i}99</p>
                </div>
              </div>
            ))}
          </div>

          <Link 
            to="/community" 
            className="inline-block px-10 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-full hover:bg-gray-200 transition-colors"
          >
            Join the Mr Drinker Crew
          </Link>
        </div>
      </section>

      {/* Limited Drop Section */}
      <section className="py-24 bg-zinc-900 border-y border-white/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-accent/20 to-transparent blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <div className="inline-block px-4 py-1 bg-accent/20 text-accent font-bold uppercase tracking-widest rounded-full mb-6 border border-accent/50">
              Limited Edition
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-6 tracking-tight">
              Neon <br/>Watermelon
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Only 5,000 cans produced. Once it's gone, it's gone forever.
            </p>
            
            <div className="flex gap-4 mb-10">
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-black rounded-xl border border-white/10">
                <span className="text-3xl font-display font-bold text-accent">02</span>
                <span className="text-xs uppercase text-gray-500">Days</span>
              </div>
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-black rounded-xl border border-white/10">
                <span className="text-3xl font-display font-bold text-accent">14</span>
                <span className="text-xs uppercase text-gray-500">Hours</span>
              </div>
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-black rounded-xl border border-white/10">
                <span className="text-3xl font-display font-bold text-accent">59</span>
                <span className="text-xs uppercase text-gray-500">Mins</span>
              </div>
            </div>

            <button className="px-10 py-4 bg-accent text-black font-bold uppercase tracking-wider rounded-full hover:bg-green-400 transition-colors box-glow-accent">
              Grab Before It's Gone
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop" 
              alt="Limited Edition" 
              className="w-full max-w-sm object-contain drop-shadow-[0_0_40px_rgba(57,255,20,0.4)] mix-blend-lighten"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Email Capture Section */}
      <section className="py-32 bg-black text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6 tracking-tight">
            Unlock Secret <span className="text-primary">Flavor Drops</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join the VIP list and get <span className="text-white font-bold">10% OFF</span> your first order.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="flex-grow px-6 py-4 bg-zinc-900 border border-white/10 rounded-full focus:outline-none focus:border-primary text-white placeholder-gray-500"
            />
            <button 
              type="submit"
              className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-full hover:bg-red-600 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
