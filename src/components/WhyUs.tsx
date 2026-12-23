import React, { useRef, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafetyStarBurst, PlayGrowthPath, SmallGroupsCircles, UpdatesEnvelope } from './SVGIcons';
import { CrayonDoodle, WaveDivider, triggerStarBurst } from './KidsElements';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    id: 'safety',
    emoji: '🛡️',
    title: 'Safe & Cozy',
    short: '1:8 ratio in child-proofed, sunny rooms.',
    bg: 'bg-[#FFF7E2]',
    accent: 'text-marigold-deep',
    badge: 'bg-marigold',
    tilt: 'md:-rotate-1',
    icon: SafetyStarBurst,
  },
  {
    id: 'play',
    emoji: '🧩',
    title: 'Play-First Learning',
    short: 'No boring worksheets—just blocks, sand & joy.',
    bg: 'bg-[#FFEFF3]',
    accent: 'text-coral',
    badge: 'bg-coral text-white',
    tilt: 'md:rotate-1',
    icon: PlayGrowthPath,
  },
  {
    id: 'size',
    emoji: '🤗',
    title: 'Tiny Groups',
    short: 'Every child gets warm 1-on-1 attention.',
    bg: 'bg-[#EBFAF3]',
    accent: 'text-meadow',
    badge: 'bg-meadow',
    tilt: 'md:-rotate-1',
    icon: SmallGroupsCircles,
  },
  {
    id: 'updates',
    emoji: '📸',
    title: 'Daily Photo Notes',
    short: 'Meals, naps & giggles sent to your phone.',
    bg: 'bg-[#F0ECFF]',
    accent: 'text-twilight',
    badge: 'bg-twilight text-white',
    tilt: 'md:rotate-1',
    icon: UpdatesEnvelope,
  },
];

export const WhyUs: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.why-crayon', {
        y: -18,
        rotation: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={containerRef}
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-white relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      {/* Decorative Crayon */}
      <div className="why-crayon absolute top-14 right-8 hidden md:block rotate-12 opacity-85 pointer-events-none">
        <CrayonDoodle size={92} color="#FF6B8B" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-marigold/25 border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            ✨ Why Families Love Us
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Made for{' '}
            <span className="text-coral inline-block -rotate-2 bg-[#FFEFF3] px-4 py-1 rounded-2xl border-4 border-coral border-dashed">
              happy kids.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map((card, index) => {
            const IconComp = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 220, damping: 20 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 10)}
                className={`card-playful ${card.bg} ${card.tilt} p-7 flex flex-col justify-between min-h-[260px] cursor-pointer group select-none relative`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-16 h-16 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${card.accent}`}>
                    <IconComp className="w-full h-full" />
                  </div>
                  <span
                    className={`w-11 h-11 rounded-full border-3 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center text-xl ${card.badge} transition-transform duration-300 group-hover:rotate-12`}
                  >
                    {card.emoji}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="text-ink font-display font-bold text-2xl leading-tight mb-2">
                    {card.title}
                  </h3>
                  <p className="text-ink/75 font-sans font-semibold text-base leading-snug">
                    {card.short}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <WaveDivider fill="#FFF9F2" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
