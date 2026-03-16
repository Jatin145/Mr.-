import { ReactNode, useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ExitIntentPopup from './ExitIntentPopup';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownPopup) {
        setShowExitPopup(true);
        setHasShownPopup(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownPopup]);

  return (
    <div className="min-h-screen flex flex-col bg-dark text-white font-sans selection:bg-primary selection:text-white">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {children}
      </main>

      <Footer />

      {/* Floating Buy Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <Link 
          to="/cart"
          className="flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-[0_0_20px_rgba(255,0,60,0.5)] hover:scale-105 transition-transform"
        >
          <ShoppingCart size={24} />
        </Link>
      </div>

      <AnimatePresence>
        {showExitPopup && (
          <ExitIntentPopup onClose={() => setShowExitPopup(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
