import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAMS_DATA } from '../data';
import { HandDrawnStar } from './SVGIcons';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { Program } from '../types';
import { Clock, Sparkles, ArrowRight } from 'lucide-react';
import { WaveDivider, ToyBlocksDoodle, triggerStarBurst } from './KidsElements';

gsap.registerPlugin(ScrollTrigger);

const PROGRAM_META: Record<
  string,
  { emoji: string; bg: string; pill: string; accent: string; chips: string[]; shortDesc: string }
> = {
  playgroup: {
    emoji: '🧸',
    bg: 'bg-[#FFF7E2]',
    pill: 'bg-marigold text-ink',
    accent: 'text-marigold-deep',
    shortDesc: 'Gentle first steps with songs, sensory play & sharing.',
    chips: ['Sensory Play', 'First Words', 'Sharing Circles'],
  },
  nursery: {
    emoji: '🎨',
    bg: 'bg-[#FFEFF3]',
    pill: 'bg-coral text-white',
    accent: 'text-coral',
    shortDesc: 'Colors, clay, story loops & joyful independence.',
    chips: ['Story Loops', 'Clay & Art', 'Pre-Math Fun'],
  },
  lkg: {
    emoji: '🌱',
    bg: 'bg-[#EBFAF3]',
    pill: 'bg-meadow text-ink',
    accent: 'text-meadow',
    shortDesc: 'Phonics games, number puzzles & garden adventures.',
    chips: ['Phonics Play', 'Patterns', 'Garden Time'],
  },
  ukg: {
    emoji: '🚀',
    bg: 'bg-[#F0ECFF]',
    pill: 'bg-twilight text-white',
    accent: 'text-twilight',
    shortDesc: 'Early reading, science curiosity & school readiness.',
    chips: ['Early Reading', 'Mini Science', 'Team Games'],
  },
};

export const Programs: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>(PROGRAMS_DATA);
  const [activeId, setActiveId] = useState<string>(PROGRAMS_DATA[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const fetchPrograms = async () => {
      try {
        const { data, error } = await supabase.from('programs').select('*').order('id', { ascending: true });
        if (error) throw error;
        if (data && data.length > 0) {
          const mapped: Program[] = data.map((item) => ({
            id: item.id,
            name: item.name,
            stars: item.stars,
            ageRange: item.age_range,
            highlights: item.highlights,
            timing: item.timing,
            annualFee: item.annual_fee,
          }));
          const order = ['playgroup', 'nursery', 'lkg', 'ukg'];
          mapped.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
          setPrograms(mapped);
          setActiveId(mapped[0].id);
        }
      } catch (err) {
        console.error('Failed to fetch programs from Supabase, using local fallback:', err);
      }
    };
    fetchPrograms();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.prog-float', {
        y: -16,
        rotation: 8,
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

  const activeProgram = programs.find((p) => p.id === activeId) || programs[0];
  const meta = PROGRAM_META[activeProgram.id] || PROGRAM_META.playgroup;

  const scrollToBook = () => {
    document.getElementById('book-visit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-cream bg-polka relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      <div className="absolute top-14 left-6 hidden xl:block opacity-75 pointer-events-none animate-wiggle">
        <ToyBlocksDoodle size={76} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="prog-reveal text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 bg-white border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            🧩 Our Programs
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Pick your child&apos;s{' '}
            <span className="text-twilight-deep inline-block rotate-1 bg-white px-4 py-1 rounded-2xl border-4 border-twilight border-dashed">
              star stage.
            </span>
          </h2>
        </div>

        {/* Interactive Age Selector Tabs */}
        <div className="prog-reveal flex flex-wrap justify-center gap-3 mb-10">
          {programs.map((prog) => {
            const pMeta = PROGRAM_META[prog.id] || PROGRAM_META.playgroup;
            const isActive = prog.id === activeProgram.id;
            return (
              <button
                key={prog.id}
                type="button"
                onClick={(e) => {
                  setActiveId(prog.id);
                  triggerStarBurst(e.clientX, e.clientY, 8);
                }}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full border-4 border-ink font-display font-bold text-base md:text-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? `${pMeta.pill} shadow-[0_6px_0_#2C3E50] -translate-y-1 scale-105`
                    : 'bg-white text-ink shadow-[0_3px_0_#2C3E50] hover:-translate-y-0.5'
                }`}
              >
                <span className="text-xl">{pMeta.emoji}</span>
                <span>{prog.name.replace('Lower Kindergarten (LKG)', 'LKG').replace('Upper Kindergarten (UKG)', 'UKG')}</span>
                <span className="text-xs font-sans font-bold opacity-80 hidden sm:inline">
                  ({prog.ageRange})
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className={`card-playful ${meta.bg} p-7 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center`}
          >
            {/* Left Identity */}
            <div className="md:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 bg-white px-4 py-1.5 rounded-full border-3 border-ink font-display font-bold text-sm shadow-[2px_2px_0_#2C3E50]">
                  Ages {activeProgram.ageRange}
                </span>
                <span className="inline-flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border-3 border-ink shadow-[2px_2px_0_#2C3E50]">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <HandDrawnStar
                      key={i}
                      size={16}
                      filled={i < activeProgram.stars}
                      className={i < activeProgram.stars ? meta.accent : 'text-black/15'}
                    />
                  ))}
                </span>
              </div>

              <h3 className="text-ink font-display font-bold text-4xl md:text-5xl leading-tight flex items-center gap-3">
                <span className="text-4xl md:text-5xl animate-wiggle inline-block">{meta.emoji}</span>
                <span>{activeProgram.name}</span>
              </h3>

              <p className="text-ink/80 font-sans font-semibold text-lg md:text-xl leading-snug max-w-lg">
                {meta.shortDesc}
              </p>

              {/* Bite-sized skill chips instead of dense paragraphs */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {meta.chips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 bg-white/90 px-4 py-2 rounded-full border-2 border-ink/20 font-display font-bold text-sm text-ink"
                  >
                    <Sparkles size={14} className={meta.accent} />
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Quick Info & CTA */}
            <div className="md:col-span-5 bg-white rounded-[1.75rem] border-4 border-ink shadow-[5px_5px_0_#2C3E50] p-6 space-y-5">
              <div className="flex items-center justify-between border-b-2 border-dashed border-ink/15 pb-4">
                <span className="flex items-center gap-2 text-ink/60 font-sans font-bold text-sm">
                  <Clock size={16} className={meta.accent} />
                  Timing
                </span>
                <span className="font-display font-bold text-base text-ink">{activeProgram.timing}</span>
              </div>

              <div className="flex items-center justify-between border-b-2 border-dashed border-ink/15 pb-4">
                <span className="text-ink/60 font-sans font-bold text-sm">Annual Fee</span>
                <span className="font-display font-bold text-2xl text-ink">
                  ₹{activeProgram.annualFee.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  triggerStarBurst(e.clientX, e.clientY, 12);
                  scrollToBook();
                }}
                className="w-full btn-playful bg-marigold text-ink py-3.5 text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Try a Free Visit</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <WaveDivider fill="#FFFFFF" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
