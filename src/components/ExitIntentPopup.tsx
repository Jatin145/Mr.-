import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ExitIntentPopupProps {
  onClose: () => void;
}

export default function ExitIntentPopup({ onClose }: ExitIntentPopupProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white/50 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 text-center">
          <h2 className="text-4xl font-display font-bold text-primary mb-2 uppercase tracking-wider text-glow">Wait! Don't Go</h2>
          <p className="text-gray-300 mb-6">
            Get <span className="text-accent font-bold">15% OFF</span> your first order of Mr Drinker. Fuel your energy today.
          </p>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required
              className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
            />
            <button 
              type="submit"
              className="w-full py-3 bg-primary text-white font-bold uppercase tracking-wider rounded-lg hover:bg-red-600 transition-colors box-glow"
            >
              Claim My Discount
            </button>
          </form>

          <button 
            onClick={onClose}
            className="mt-4 text-sm text-gray-500 hover:text-white transition-colors underline"
          >
            No thanks, I prefer low energy
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
