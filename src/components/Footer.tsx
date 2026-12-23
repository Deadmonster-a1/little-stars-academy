import React from 'react';
import { CONTACT_INFO } from '../data';
import { Mail, Phone, MapPin, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { triggerStarBurst } from './KidsElements';

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    triggerStarBurst(e.clientX, e.clientY, 10);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cream text-ink pt-14 pb-10 relative z-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b-2 border-dashed border-ink/15 items-start">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span
                className="text-marigold text-3xl font-black select-none"
                style={{ textShadow: '0 2px 0 #2C3E50' }}
              >
                ★
              </span>
              <span className="font-display font-bold text-3xl text-twilight-deep">
                Little Stars
              </span>
            </div>
            <p className="text-ink/70 font-sans font-semibold text-sm max-w-xs">
              Happy, play-first preschool for little stars ages 2–6.
            </p>
            <div className="flex space-x-3 pt-1">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 transition-transform"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 transition-transform"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 transition-transform"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-lg text-ink">Explore</h4>
            <div className="grid grid-cols-2 gap-2.5 text-sm font-sans font-bold text-ink/70">
              <a href="#why-us" onClick={(e) => handleLinkClick(e, '#why-us')} className="hover:text-twilight-deep">
                Why Us
              </a>
              <a href="#programs" onClick={(e) => handleLinkClick(e, '#programs')} className="hover:text-twilight-deep">
                Programs
              </a>
              <a href="#day-here" onClick={(e) => handleLinkClick(e, '#day-here')} className="hover:text-twilight-deep">
                A Day Here
              </a>
              <a href="#teachers" onClick={(e) => handleLinkClick(e, '#teachers')} className="hover:text-twilight-deep">
                Teachers
              </a>
              <a href="#admissions" onClick={(e) => handleLinkClick(e, '#admissions')} className="hover:text-twilight-deep">
                Fees
              </a>
              <a href="#book-visit" onClick={(e) => handleLinkClick(e, '#book-visit')} className="hover:text-twilight-deep">
                Book Visit
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm font-sans font-semibold text-ink/75">
            <h4 className="font-display font-bold text-lg text-ink">Visit Us</h4>
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-coral mt-0.5 shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={16} className="text-meadow shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={16} className="text-twilight shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans font-bold text-ink/50">
          <span>© {new Date().getFullYear()} Little Stars Academy</span>
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 bg-white text-ink px-4 py-2 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50] hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
