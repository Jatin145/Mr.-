import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Minus, Plus, X, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';

const initialCart = [
  { id: 1, name: 'Energy Boost', price: 3.99, quantity: 12, img: '1556881286-fc6915169721', type: 'One-Time' },
  { id: 2, name: 'Citrus Storm', price: 3.39, quantity: 24, img: '1622543925917-763c34d1a86e', type: 'Subscription' },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState(initialCart);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-5xl font-display font-bold uppercase tracking-tight mb-6">Your Cart is Empty</h1>
        <p className="text-gray-400 mb-8 text-lg">Looks like you're running low on energy.</p>
        <Link to="/shop" className="px-10 py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-full hover:bg-red-600 transition-colors box-glow">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-12">
        Your <span className="text-primary">Cart</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-zinc-900 rounded-3xl p-6 border border-white/5 flex flex-col sm:flex-row items-center gap-6 relative"
            >
              <button 
                onClick={() => removeItem(item.id)}
                className="absolute top-4 right-4 text-gray-500 hover:text-primary transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-32 h-32 bg-black rounded-2xl flex items-center justify-center p-4">
                <img 
                  src={`https://images.unsplash.com/photo-${item.img}?q=80&w=200&auto=format&fit=crop`} 
                  alt={item.name} 
                  className="h-full object-contain mix-blend-lighten"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-grow flex flex-col justify-between h-full w-full">
                <div>
                  <h3 className="text-2xl font-display font-bold uppercase mb-1">{item.name}</h3>
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${item.type === 'Subscription' ? 'bg-accent/20 text-accent' : 'bg-white/10 text-gray-300'}`}>
                    {item.type}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center justify-between bg-black rounded-xl px-4 py-2 border border-white/10 w-32">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-primary transition-colors"><Minus size={16} /></button>
                    <span className="font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-primary transition-colors"><Plus size={16} /></button>
                  </div>
                  <span className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 sticky top-32">
            <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-white">{shipping === 0 ? <span className="text-accent">FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <div className="text-xs text-accent text-right">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                </div>
              )}
              <div className="border-t border-white/10 pt-4 mt-4 flex justify-between items-center">
                <span className="text-xl font-bold text-white">Total</span>
                <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-xl hover:bg-red-600 transition-colors box-glow flex items-center justify-center gap-2 mb-6">
              Checkout <ArrowRight size={20} />
            </button>

            <div className="flex items-center justify-center gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
