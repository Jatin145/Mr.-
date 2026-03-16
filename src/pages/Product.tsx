import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Minus, Plus, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export default function Product() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isSubscription, setIsSubscription] = useState(false);

  // Mock product data based on ID
  const product = {
    id,
    name: 'Energy Boost',
    desc: 'The classic punch that started it all. A perfect balance of sweet and tart with a massive 200mg caffeine kick to keep you going all night.',
    price: 3.99,
    rating: 4.9,
    reviews: 1284,
    img: '1556881286-fc6915169721',
    flavorProfile: ['Sweet', 'Tart', 'Punch'],
    ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Natural Flavors', 'Caffeine (200mg)', 'B-Vitamins'],
    nutrition: { calories: 10, sugar: '0g', carbs: '2g' }
  };

  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-500 mb-8 font-bold uppercase tracking-wider">
        <Link to="/" className="hover:text-white">Home</Link> / <Link to="/shop" className="hover:text-white">Shop</Link> / <span className="text-primary">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-900 rounded-3xl p-12 flex items-center justify-center relative overflow-hidden border border-white/5"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50"></div>
          <img 
            src={`https://images.unsplash.com/photo-${product.img}?q=80&w=800&auto=format&fit=crop`} 
            alt={product.name} 
            className="relative z-10 w-full max-w-md object-contain drop-shadow-[0_0_50px_rgba(255,0,60,0.3)] mix-blend-lighten"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Product Details */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <span className="text-gray-400 text-sm font-bold">{product.rating} ({product.reviews} Reviews)</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-6">
            {product.name}
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {product.desc}
          </p>

          <div className="text-4xl font-bold mb-8">
            ${(product.price * quantity * (isSubscription ? 0.85 : 1)).toFixed(2)}
            {isSubscription && <span className="text-sm text-accent ml-4 uppercase tracking-wider">15% Off Applied</span>}
          </div>

          {/* Purchase Options */}
          <div className="space-y-4 mb-8">
            <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-colors ${!isSubscription ? 'border-primary bg-primary/10' : 'border-white/10 bg-zinc-900 hover:bg-zinc-800'}`}>
              <div className="flex items-center gap-4">
                <input type="radio" name="purchaseType" checked={!isSubscription} onChange={() => setIsSubscription(false)} className="w-5 h-5 accent-primary" />
                <span className="font-bold uppercase tracking-wider">One-Time Purchase</span>
              </div>
              <span className="font-bold">${product.price} / can</span>
            </label>

            <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-colors ${isSubscription ? 'border-accent bg-accent/10' : 'border-white/10 bg-zinc-900 hover:bg-zinc-800'}`}>
              <div className="flex items-center gap-4">
                <input type="radio" name="purchaseType" checked={isSubscription} onChange={() => setIsSubscription(true)} className="w-5 h-5 accent-accent" />
                <div>
                  <span className="font-bold uppercase tracking-wider block">Monthly Energy Pack</span>
                  <span className="text-sm text-gray-400">Delivered every 30 days</span>
                </div>
              </div>
              <span className="font-bold text-accent">Save 15%</span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="flex items-center justify-between bg-zinc-900 rounded-xl px-4 py-2 border border-white/10 sm:w-1/3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-primary transition-colors"><Minus size={20} /></button>
              <span className="font-bold text-xl">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-primary transition-colors"><Plus size={20} /></button>
            </div>
            <button className="flex-grow py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-xl hover:bg-red-600 transition-colors box-glow text-lg">
              Add To Cart
            </button>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck size={24} className="text-gray-400" />
              <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Secure Checkout</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Truck size={24} className="text-gray-400" />
              <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Fast Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw size={24} className="text-gray-400" />
              <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Money-Back Guarantee</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Details Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16">
        <div>
          <h3 className="text-2xl font-display font-bold uppercase mb-6">Flavor Profile</h3>
          <div className="flex flex-wrap gap-2">
            {product.flavorProfile.map(flavor => (
              <span key={flavor} className="px-4 py-2 bg-zinc-900 rounded-full text-sm font-bold uppercase tracking-wider border border-white/5">
                {flavor}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold uppercase mb-6">Nutrition Facts</h3>
          <ul className="space-y-3">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-gray-400">Calories</span>
              <span className="font-bold">{product.nutrition.calories}</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-gray-400">Total Sugar</span>
              <span className="font-bold">{product.nutrition.sugar}</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-gray-400">Total Carbs</span>
              <span className="font-bold">{product.nutrition.carbs}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold uppercase mb-6">Key Ingredients</h3>
          <ul className="space-y-2 text-gray-400">
            {product.ingredients.map(ingredient => (
              <li key={ingredient} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
