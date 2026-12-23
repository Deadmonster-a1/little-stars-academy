import React, { useRef, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SmilingSun,
  PuffyCloud,
  PlayfulRainbow,
  PaperPlaneDoodle,
  ToyBlocksDoodle,
  CuteBadgeSticker,
  WaveDivider,
  triggerStarBurst,
} from './KidsElements';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onBookVisitClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookVisitClick }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger playful doodles into view
      gsap.from('.hero-doodle', {
        scale: 0.4,
        opacity: 0,
        rotation: -15,
        duration: 0.9,
        stagger: 0.12,
        ease: 'back.out(1.8)',
      });

      // Scroll-linked parallax on decorative kids doodles
      gsap.to('.hero-cloud-left', {
        x: -70,
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-cloud-right', {
        x: 80,
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-plane', {
        x: 120,
        y: -90,
        rotation: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden min-h-[100dvh] flex flex-col justify-center items-center bg-polka pt-28 pb-24 md:pt-36 md:pb-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/55 to-cream z-0 pointer-events-none" />

      {/* Decorative Kids Doodles */}
      <div className="hero-doodle absolute top-24 left-[5%] md:left-[8%] z-20 hidden sm:block animate-float-gentle">
        <SmilingSun size={96} />
      </div>

      <div className="hero-doodle hero-cloud-left absolute top-44 left-[1%] md:left-[3%] z-10 pointer-events-none opacity-90 hidden md:block">
        <PuffyCloud size={130} tint="#FFFFFF" />
      </div>

      <div className="hero-doodle hero-cloud-right absolute top-28 right-[2%] md:right-[6%] z-10 pointer-events-none opacity-95 hidden sm:block">
        <PuffyCloud size={115} tint="#FFF0DF" />
      </div>

      <div className="hero-doodle hero-plane absolute bottom-32 right-[4%] md:right-[10%] z-10 pointer-events-none hidden sm:block animate-float-reverse">
        <PaperPlaneDoodle size={82} />
      </div>

      <div className="hero-doodle absolute bottom-24 left-[4%] md:left-[9%] z-10 pointer-events-none hidden lg:block -rotate-6 animate-wiggle">
        <ToyBlocksDoodle size={88} />
      </div>

      <div className="hero-doodle absolute top-[14%] right-[16%] z-10 pointer-events-none hidden lg:block rotate-6">
        <PlayfulRainbow size={135} />
      </div>

      {/* Hero Core Content */}
      <div className="max-w-[1100px] w-full z-20 flex flex-col items-center justify-center relative px-4 sm:px-6 text-center space-y-8">
        {/* Tap-to-sparkle age badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <CuteBadgeSticker emoji="🌟" label="Ages 2–6" bg="bg-marigold" />
          <CuteBadgeSticker emoji="🎨" label="Play-First" bg="bg-[#FFD6E0]" />
          <CuteBadgeSticker emoji="🛡️" label="1:8 Care Ratio" bg="bg-[#D4F5E6]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-ink text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.03] tracking-tight text-balance"
        >
          Play, giggle &amp;{' '}
          <span
            onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 14)}
            className="inline-block w-20 h-11 md:w-28 md:h-14 lg:w-32 lg:h-16 rounded-full align-middle mx-1 lg:mx-3 bg-cover bg-center border-4 border-ink shadow-[4px_4px_0_#2C3E50] cursor-pointer transition-transform duration-300 hover:scale-110 hover:-rotate-6"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=1200&auto=format&fit=crop)',
            }}
            title="Tap for sparkles!"
          />
          <br />
          <span className="text-twilight-deep relative inline-block mt-2">
            shine bright!
            <svg
              viewBox="0 0 260 18"
              className="w-full h-4 text-marigold -mt-1 pointer-events-none"
              fill="none"
            >
              <path
                d="M4 12C65 2 185 2 256 12"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.h1>

        {/* Short, punchy subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-ink/70 font-sans font-semibold text-lg md:text-2xl max-w-xl leading-snug text-balance"
        >
          A happy preschool where tiny hands build big dreams.
        </motion.p>

        {/* Playful CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              triggerStarBurst(e.clientX, e.clientY, 14);
              onBookVisitClick();
            }}
            className="w-full sm:w-auto btn-playful bg-marigold text-ink text-lg md:text-xl px-10 py-4 cursor-pointer"
          >
            Book a Free Visit 🚀
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              scrollToSection('#programs');
            }}
            className="w-full sm:w-auto btn-playful bg-white text-ink text-lg md:text-xl px-10 py-4 cursor-pointer"
          >
            See Programs ↓
          </button>
        </motion.div>

        {/* Tiny interactive hint on mobile/desktop */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-ink/45 font-handwriting text-xl select-none"
        >
          psst… tap the sun or badges for magic ✨
        </motion.p>
      </div>

      {/* Organic Wavy Transition into White Section */}
      <WaveDivider fill="#FFFFFF" className="absolute bottom-0 left-0 right-0 z-20" />
    </section>
  );
};
