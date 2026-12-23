import React, { useState } from 'react';
import { motion } from 'motion/react';
import { StoryCircleIllustration, OutdoorIllustration, ArtIllustration } from './SVGIcons';
import { WaveDivider, triggerStarBurst } from './KidsElements';

const MOMENTS = [
  {
    id: '01',
    emoji: '📖',
    category: 'Story Time',
    title: 'Reading Oak',
    color: 'bg-[#FFF7E2]',
    tilt: '-rotate-2',
    badge: 'bg-marigold',
    tape: 'bg-coral/60',
    illustration: StoryCircleIllustration,
  },
  {
    id: '02',
    emoji: '🐞',
    category: 'Garden Lab',
    title: 'Little Explorers',
    color: 'bg-[#EBFAF3]',
    tilt: 'rotate-1',
    badge: 'bg-meadow',
    tape: 'bg-marigold/70',
    illustration: OutdoorIllustration,
  },
  {
    id: '03',
    emoji: '🎨',
    category: 'Art Corner',
    title: 'Paint & Giggle',
    color: 'bg-[#FFEFF3]',
    tilt: '-rotate-1',
    badge: 'bg-coral text-white',
    tape: 'bg-twilight/60',
    illustration: ArtIllustration,
  },
];

export const LittleMoments: React.FC = () => {
  const [likes, setLikes] = useState<Record<string, number>>({ '01': 14, '02': 19, '03': 22 });

  const handleHeart = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    triggerStarBurst(e.clientX, e.clientY, 10);
  };

  return (
    <section
      id="moments"
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-cream bg-polka relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-white border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            💫 Happy Moments
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Little hands,{' '}
            <span className="text-coral inline-block rotate-1 bg-white px-4 py-1 rounded-2xl border-4 border-coral border-dashed">
              big wonder.
            </span>
          </h2>
        </motion.div>

        {/* Playful Illustrated Polaroid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOMENTS.map((moment, idx) => {
            const Illustration = moment.illustration;
            return (
              <motion.div
                key={moment.id}
                initial={{ opacity: 0, y: 32, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.1, type: 'spring', stiffness: 220, damping: 20 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 10)}
                className={`card-playful ${moment.color} ${moment.tilt} p-5 flex flex-col cursor-pointer select-none group relative`}
              >
                {/* Cute craft tape strip at top */}
                <span
                  className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-sm ${moment.tape} rotate-2 pointer-events-none z-20`}
                  aria-hidden="true"
                />

                <div className="bg-white rounded-[1.5rem] border-3 border-ink h-56 flex items-center justify-center p-5 overflow-hidden relative">
                  <div className="w-full h-full max-w-[220px] transition-transform duration-500 group-hover:scale-110">
                    <Illustration className="w-full h-full text-twilight" />
                  </div>
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full border-2 border-ink font-display font-bold text-xs shadow-[2px_2px_0_#2C3E50] ${moment.badge}`}
                  >
                    {moment.emoji} {moment.category}
                  </span>
                </div>

                <div className="pt-5 pb-1 px-1 flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-2xl text-ink">{moment.title}</h3>
                  <button
                    type="button"
                    onClick={(e) => handleHeart(moment.id, e)}
                    className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50] font-display font-bold text-sm text-ink hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                    aria-label={`Love ${moment.title}`}
                  >
                    <span>❤️</span>
                    <span>{likes[moment.id]}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Punchy 1-line Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <p className="font-display font-bold text-2xl md:text-4xl text-ink leading-snug">
            “Childhood is a <span className="text-coral">playground</span>, not a race.”
          </p>
        </motion.div>
      </div>

      <WaveDivider fill="#FFFFFF" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
