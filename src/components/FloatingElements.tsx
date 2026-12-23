import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { ToyRocket, triggerStarBurst } from './KidsElements';

interface FloatingElementsProps {
  onBookVisitClick: () => void;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({ onBookVisitClick }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowScrollTop(scrollY > 450);
      setShowMobileCta(scrollY > 550);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerStarBurst(e.clientX, e.clientY, 10);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Hello Little Stars Academy! I would like to inquire about booking an academy tour.'
    );
    window.open(`https://wa.me/919999999999?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+919999999999';
  };

  return (
    <>
      {/* Right Side Floating Widgets */}
      <div className="fixed bottom-20 md:bottom-6 right-5 z-40 flex flex-col items-center space-y-3 select-none">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              key="scroll-top-btn"
              initial={{ opacity: 0, scale: 0.6, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              onClick={scrollToTop}
              className="w-13 h-13 rounded-full bg-cream border-4 border-ink shadow-[3px_3px_0_#2C3E50] flex items-center justify-center transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 active:translate-y-0.5 cursor-pointer"
              aria-label="Blast off back to top"
              title="Back to top!"
            >
              <ToyRocket size={34} />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          onClick={handleWhatsAppClick}
          className="w-13 h-13 rounded-full bg-[#25D366] text-white border-4 border-ink shadow-[3px_3px_0_#2C3E50] flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 relative cursor-pointer"
          aria-label="Chat on WhatsApp"
          title="Chat with us!"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping -z-10" />
          <MessageCircle size={24} fill="currentColor" />
        </button>
      </div>

      {/* Mobile Sticky CTA Bar */}
      <AnimatePresence>
        {showMobileCta && (
          <motion.div
            key="mobile-sticky-cta"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-4 border-ink py-2.5 px-4 flex items-center justify-between gap-3 md:hidden"
          >
            <button
              onClick={handleCallClick}
              className="flex-1 bg-cream-soft text-ink font-display font-bold text-sm py-3 px-4 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center gap-2 active:translate-y-0.5"
              aria-label="Call Admissions desk"
            >
              <Phone size={16} className="text-coral shrink-0" />
              <span>Call</span>
            </button>

            <button
              onClick={onBookVisitClick}
              className="flex-1 bg-marigold text-ink font-display font-bold text-sm py-3 px-4 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center gap-2 active:translate-y-0.5"
              aria-label="Book academy visit tour"
            >
              <Calendar size={16} className="text-ink shrink-0" />
              <span>Book Visit</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
