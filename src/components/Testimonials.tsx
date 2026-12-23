import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS_DATA } from '../data';
import { HandDrawnStar } from './SVGIcons';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { Testimonial } from '../types';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { WaveDivider, triggerStarBurst } from './KidsElements';

gsap.registerPlugin(ScrollTrigger);

export const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const fetchTestimonials = async () => {
      try {
        const { data, error } = await supabase.from('testimonials').select('*');
        if (error) throw error;
        if (data && data.length > 0) {
          setTestimonials(
            data.map((item) => ({
              id: item.id,
              quote: item.content,
              parentName: item.parent_name,
              programName: item.role_desc,
              rating: item.rating,
            }))
          );
        }
      } catch (err) {
        console.error('Failed to fetch testimonials from Supabase, using local fallback:', err);
      }
    };
    fetchTestimonials();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.testi-float', {
        y: -10,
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

  const current = testimonials[active] || testimonials[0];
  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((i) => (i + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-cream bg-polka relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="testi-reveal text-center mb-10 md:mb-14">
          <span className="inline-flex items-center gap-2 bg-white border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            💬 Parent Love
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Happy families{' '}
            <span className="text-marigold-deep inline-block rotate-1 bg-white px-4 py-1 rounded-2xl border-4 border-marigold border-dashed">
              say it best.
            </span>
          </h2>
        </div>

        <div className="testi-reveal relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="card-playful bg-white p-8 sm:p-12 text-center relative"
            >
              <div className="w-14 h-14 mx-auto -mt-14 mb-6 rounded-full bg-coral border-4 border-ink shadow-[3px_3px_0_#2C3E50] flex items-center justify-center">
                <Quote size={24} className="text-white fill-current" />
              </div>

              <div className="flex items-center justify-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <HandDrawnStar
                    key={i}
                    size={22}
                    filled={i < current.rating}
                    className={i < current.rating ? 'text-marigold' : 'text-black/10'}
                  />
                ))}
              </div>

              <p className="font-display font-bold text-ink text-2xl md:text-3xl leading-snug max-w-2xl mx-auto mb-8">
                “{current.quote}”
              </p>

              <div>
                <h4 className="font-display font-bold text-xl text-ink">{current.parentName}</h4>
                <span className="inline-block mt-1 bg-marigold/25 px-3 py-0.5 rounded-full font-sans font-bold text-xs text-ink/75">
                  {current.programName}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-white border-3 border-ink shadow-[0_3px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
            >
              <ChevronLeft size={22} strokeWidth={3} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={(e) => {
                    setActive(idx);
                    triggerStarBurst(e.clientX, e.clientY, 6);
                  }}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={`h-3.5 rounded-full border-2 border-ink transition-all duration-300 cursor-pointer ${
                    idx === active ? 'w-10 bg-marigold' : 'w-3.5 bg-white hover:bg-marigold/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-marigold border-3 border-ink shadow-[0_3px_0_#2C3E50] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
            >
              <ChevronRight size={22} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      <WaveDivider fill="#FFFFFF" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
