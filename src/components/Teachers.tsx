import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TEACHERS_DATA } from '../data';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { Teacher } from '../types';
import { WaveDivider, triggerStarBurst } from './KidsElements';

const IMAGES = [
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=600&auto=format&fit=crop',
];

const CARD_STYLES = [
  { bg: 'bg-[#FFF7E2]', badge: 'bg-marigold', emoji: '🌻' },
  { bg: 'bg-[#FFEFF3]', badge: 'bg-coral text-white', emoji: '🎨' },
  { bg: 'bg-[#EBFAF3]', badge: 'bg-meadow', emoji: '🧱' },
  { bg: 'bg-[#F0ECFF]', badge: 'bg-twilight text-white', emoji: '📚' },
];

export const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(TEACHERS_DATA);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const fetchTeachers = async () => {
      try {
        const { data, error } = await supabase.from('teachers').select('*');
        if (error) throw error;
        if (data && data.length > 0) {
          setTeachers(
            data.map((item) => ({
              id: item.id,
              initials: item.initials,
              name: item.name,
              role: item.role,
              quote: item.quote,
              experienceYears: item.experience_years,
            }))
          );
        }
      } catch (err) {
        console.error('Failed to fetch teachers from Supabase, using local fallback:', err);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <section
      id="teachers"
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-white relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-[#F0ECFF] border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            💛 Caring Educators
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Meet our{' '}
            <span className="text-twilight-deep inline-block -rotate-2 bg-[#F0ECFF] px-4 py-1 rounded-2xl border-4 border-twilight border-dashed">
              star guides.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length];
            const img = IMAGES[index % IMAGES.length];
            return (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 220, damping: 20 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 8)}
                className={`card-playful ${style.bg} p-5 flex flex-col cursor-pointer group select-none`}
              >
                <div className="relative h-56 rounded-[1.5rem] border-3 border-ink overflow-hidden bg-white mb-4">
                  <img
                    src={img}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-3 right-3 w-10 h-10 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50] flex items-center justify-center text-lg ${style.badge}`}
                  >
                    {style.emoji}
                  </span>
                  <span className="absolute bottom-3 left-3 bg-white/95 border-2 border-ink px-3 py-0.5 rounded-full font-display font-bold text-xs text-ink shadow-[2px_2px_0_#2C3E50]">
                    {teacher.experienceYears}+ yrs
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-ink leading-tight">{teacher.name}</h3>
                <p className="font-sans font-bold text-sm text-ink/60 mb-3">{teacher.role}</p>

                <div className="mt-auto bg-white rounded-2xl border-2 border-ink/15 p-3.5 text-sm font-sans font-semibold text-ink/80 leading-relaxed">
                  “{teacher.quote}”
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
