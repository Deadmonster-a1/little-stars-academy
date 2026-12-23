import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { triggerStarBurst } from './KidsElements';

interface StickyNavProps {
  onBookVisitClick: () => void;
}

export const StickyNav: React.FC<StickyNavProps> = ({ onBookVisitClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Us', href: '#why-us', emoji: '💛' },
    { name: 'Programs', href: '#programs', emoji: '🧩' },
    { name: 'A Day Here', href: '#day-here', emoji: '☀️' },
    { name: 'Teachers', href: '#teachers', emoji: '🎨' },
    { name: 'Fees', href: '#admissions', emoji: '⭐' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        id="main-nav"
        className="fixed top-4 md:top-6 left-0 right-0 z-50 transition-all duration-500 flex justify-center px-3 md:px-8"
      >
        <div
          className={`w-full max-w-5xl transition-all duration-500 rounded-full ${
            isScrolled
              ? 'border-4 border-ink bg-white/95 backdrop-blur-md shadow-[0_6px_0_#2C3E50]'
              : 'bg-white/60 backdrop-blur-sm border-2 border-ink/10'
          }`}
        >
          <div className={`w-full rounded-full transition-all duration-300 ${isScrolled ? 'py-2.5 px-5' : 'py-3 px-5'}`}>
            <div className="flex justify-between items-center w-full">
              {/* Logo */}
              <a
                href="#"
                className="flex items-center space-x-2 focus:outline-none rounded-xl px-1 py-0.5 group"
                onClick={(e) => {
                  e.preventDefault();
                  triggerStarBurst(e.clientX, e.clientY, 10);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span
                  className="text-marigold text-3xl font-black select-none transition-transform duration-300 group-hover:rotate-180 group-hover:scale-125"
                  style={{ textShadow: '0 2px 0 #2C3E50' }}
                >
                  ★
                </span>
                <span className="font-display font-bold text-2xl tracking-tight text-twilight-deep">
                  Little Stars
                </span>
              </a>

              {/* Desktop Navigation links */}
              <div className="hidden md:flex items-center space-x-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group relative flex items-center gap-1.5 font-display text-base font-bold tracking-wide text-ink hover:text-twilight-deep transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="text-sm transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">
                      {link.emoji}
                    </span>
                    <span>{link.name}</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-1 bg-coral rounded-full transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>

              {/* Book a visit CTA */}
              <div className="hidden md:block">
                <button
                  onClick={(e) => {
                    triggerStarBurst(e.clientX, e.clientY, 10);
                    onBookVisitClick();
                  }}
                  className="btn-playful bg-marigold text-ink px-6 py-2.5 text-sm uppercase tracking-wider cursor-pointer"
                >
                  Book Visit 🚀
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-xl border-2 border-ink/15 hover:border-ink bg-white/80 focus:outline-none w-11 h-11 flex flex-col items-center justify-center space-y-1.5"
                  aria-expanded={isMobileMenuOpen}
                  aria-label="Toggle navigation menu"
                >
                  <span
                    className={`block w-6 h-1 rounded-full transition-fluid origin-center bg-ink ${
                      isMobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''
                    }`}
                  />
                  <span
                    className={`block w-6 h-1 rounded-full transition-fluid origin-center bg-ink ${
                      isMobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-twilight/85 backdrop-blur-md z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 22, stiffness: 150 }}
              className="fixed inset-x-4 top-20 bottom-6 z-50 flex flex-col rounded-[2rem] bg-white border-4 border-ink shadow-[8px_8px_0_#2C3E50] p-7 overflow-hidden"
            >
              <div className="flex items-center justify-between pb-5 border-b-4 border-twilight/15">
                <div className="flex items-center space-x-2">
                  <span className="text-marigold text-3xl select-none">★</span>
                  <span className="font-display font-bold text-2xl text-twilight-deep">Menu</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl border-2 border-ink/10 hover:border-ink text-ink"
                  aria-label="Close menu"
                >
                  <X size={24} strokeWidth={3} />
                </button>
              </div>

              <div className="flex flex-col space-y-3 mt-6 flex-1 justify-center">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="flex items-center gap-3 font-display text-3xl font-bold text-ink hover:text-twilight hover:translate-x-2 transition-all py-2"
                  >
                    <span>{link.emoji}</span>
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-5 border-t-4 border-twilight/15">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookVisitClick();
                  }}
                  className="w-full btn-playful bg-marigold text-ink text-lg py-4"
                >
                  Book a Free Visit 🚀
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
