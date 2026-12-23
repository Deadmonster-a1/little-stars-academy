import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WaveDivider, triggerStarBurst } from './KidsElements';

gsap.registerPlugin(ScrollTrigger);

const DAY_STOPS = [
  {
    time: '8:45 AM',
    label: 'Welcome',
    emoji: '👋',
    title: 'Warm Hellos & Hugs',
    short: 'Drop off bags and start the day with big smiles.',
    bg: 'bg-[#FFF7E2]',
    badge: 'bg-marigold',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '9:15 AM',
    label: 'Songs',
    emoji: '🎵',
    title: 'Circle Time & Songs',
    short: 'Clap, sing, and meet today’s Star Captain!',
    bg: 'bg-[#FFEFF3]',
    badge: 'bg-coral text-white',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '9:45 AM',
    label: 'Play',
    emoji: '🧱',
    title: 'Sensory & Block Play',
    short: 'Build tall towers, scoop sand & explore textures.',
    bg: 'bg-[#EBFAF3]',
    badge: 'bg-meadow',
    image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '10:30 AM',
    label: 'Snack',
    emoji: '🍎',
    title: 'Yummy Fruit Break',
    short: 'Fresh fruit, water & chatting with friends.',
    bg: 'bg-[#F0ECFF]',
    badge: 'bg-twilight text-white',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '11:00 AM',
    label: 'Garden',
    emoji: '🌻',
    title: 'Outdoor Garden Fun',
    short: 'Climb, run, water plants & spot ladybugs.',
    bg: 'bg-[#EBFAF3]',
    badge: 'bg-meadow',
    image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb39bd?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '11:45 AM',
    label: 'Art',
    emoji: '🖌️',
    title: 'Art & Paint Studio',
    short: 'Finger paint, clay sculpting & leaf collages.',
    bg: 'bg-[#FFEFF3]',
    badge: 'bg-coral text-white',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '12:15 PM',
    label: 'Stories',
    emoji: '📚',
    title: 'Stories & Puppets',
    short: 'Cozy puppet shows under our starry canopy.',
    bg: 'bg-[#F0ECFF]',
    badge: 'bg-twilight text-white',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1000&auto=format&fit=crop',
  },
  {
    time: '12:30 PM',
    label: 'Home',
    emoji: '🌈',
    title: 'High-Fives & Home Time',
    short: 'Backpacks on, big hugs & happy memories.',
    bg: 'bg-[#FFF7E2]',
    badge: 'bg-marigold',
    image: 'https://images.unsplash.com/photo-1503437313881-503a91226402?q=80&w=1000&auto=format&fit=crop',
  },
];

export const DayHere: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.day-float', {
        y: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const current = DAY_STOPS[activeIndex];
  const prev = () => setActiveIndex((i) => (i - 1 + DAY_STOPS.length) % DAY_STOPS.length);
  const next = () => setActiveIndex((i) => (i + 1) % DAY_STOPS.length);

  return (
    <section id="day-here" ref={sectionRef} className="pt-20 pb-28 md:pt-28 md:pb-36 bg-white relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="day-reveal text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 bg-[#EBFAF3] border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4">
            ☀️ A Day Here
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Tap through our{' '}
            <span className="text-meadow inline-block -rotate-2 bg-[#EBFAF3] px-4 py-1 rounded-2xl border-4 border-meadow border-dashed">
              daily fun!
            </span>
          </h2>
        </div>

        {/* Interactive Timeline Strip */}
        <div className="day-reveal flex gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-8 justify-start lg:justify-center">
          {DAY_STOPS.map((stop, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stop.time}
                type="button"
                onClick={(e) => {
                  setActiveIndex(idx);
                  triggerStarBurst(e.clientX, e.clientY, 6);
                }}
                className={`shrink-0 flex flex-col items-center px-4 py-2.5 rounded-2xl border-3 border-ink transition-all duration-200 cursor-pointer ${
                  isActive
                    ? `${stop.badge} -translate-y-1 shadow-[0_5px_0_#2C3E50] scale-105`
                    : 'bg-white text-ink shadow-[0_2px_0_#2C3E50] hover:-translate-y-0.5'
                }`}
              >
                <span className="text-2xl leading-none mb-1">{stop.emoji}</span>
                <span className="font-display font-bold text-sm leading-tight">{stop.label}</span>
                <span className="text-[10px] font-sans font-bold opacity-75">{stop.time}</span>
              </button>
            );
          })}
        </div>

        {/* Active Storybook Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.time}
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            className={`card-playful ${current.bg} overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch`}
          >
            {/* Photo */}
            <div className="md:col-span-6 h-60 md:h-[360px] relative overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-ink">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <span className="absolute top-4 left-4 bg-white border-3 border-ink shadow-[3px_3px_0_#2C3E50] px-4 py-1.5 rounded-full font-display font-bold text-sm text-ink">
                {current.time}
              </span>
            </div>

            {/* Content */}
            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-5xl mb-4 inline-block animate-wiggle">{current.emoji}</div>
                <h3 className="text-ink font-display font-bold text-3xl md:text-4xl leading-tight mb-3">
                  {current.title}
                </h3>
                <p className="text-ink/75 font-sans font-semibold text-lg md:text-xl leading-snug">
                  {current.short}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between pt-8">
                <span className="font-display font-bold text-sm text-ink/50">
                  {activeIndex + 1} / {DAY_STOPS.length}
                </span>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous activity"
                    className="w-11 h-11 rounded-full bg-white border-3 border-ink shadow-[0_3px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                  >
                    <ChevronLeft size={20} strokeWidth={3} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next activity"
                    className="w-11 h-11 rounded-full bg-marigold border-3 border-ink shadow-[0_3px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                  >
                    <ChevronRight size={20} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <WaveDivider fill="#FFF9F2" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
