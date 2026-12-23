import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_DATA, PROGRAMS_DATA } from '../data';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { FAQItem, Program } from '../types';
import { Plus } from 'lucide-react';
import { WaveDivider, triggerStarBurst } from './KidsElements';

const ADMISSION_STEPS = [
  { num: '1', emoji: '📅', title: 'Book Tour', desc: 'Pick a sunny morning slot.' },
  { num: '2', emoji: '🧸', title: 'Play Session', desc: '30 mins of happy exploring.' },
  { num: '3', emoji: '💬', title: 'Meet Teachers', desc: 'Quick chat on goals.' },
  { num: '4', emoji: '🎉', title: 'Join the Fun', desc: 'Save your child’s spot!' },
];

export const FeesAdmissions: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0]?.id || null);
  const [faqs, setFaqs] = useState<FAQItem[]>(FAQ_DATA);
  const [programs, setPrograms] = useState<Program[]>(PROGRAMS_DATA);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const fetchFaqsAndPrograms = async () => {
      try {
        const [faqsRes, progRes] = await Promise.all([
          supabase.from('faqs').select('*').order('display_order', { ascending: true }),
          supabase.from('programs').select('*'),
        ]);
        if (faqsRes.error) throw faqsRes.error;
        if (progRes.error) throw progRes.error;

        if (faqsRes.data && faqsRes.data.length > 0) setFaqs(faqsRes.data);
        if (progRes.data && progRes.data.length > 0) {
          setPrograms(
            progRes.data.map((item) => ({
              id: item.id,
              name: item.name,
              stars: item.stars,
              ageRange: item.age_range,
              highlights: item.highlights,
              timing: item.timing,
              annualFee: item.annual_fee,
            }))
          );
        }
      } catch (err) {
        console.error('Failed to fetch FAQs/programs from Supabase, using local fallback:', err);
      }
    };
    fetchFaqsAndPrograms();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="admissions"
      className="pt-20 pb-28 md:pt-28 md:pb-36 bg-white scroll-mt-24 md:scroll-mt-28 relative z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 bg-[#FFEFF3] border-2 border-ink rounded-full px-4 py-1 font-display font-bold text-sm text-ink mb-4 shadow-[2px_2px_0_#2C3E50]">
            ⭐ Admissions &amp; Fees
          </span>
          <h2 className="text-ink text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08]">
            Simple steps,{' '}
            <span className="text-coral inline-block -rotate-1 bg-[#FFEFF3] px-4 py-1 rounded-2xl border-4 border-coral border-dashed">
              clear fees.
            </span>
          </h2>
        </motion.div>

        {/* 4 Playful Admission Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {ADMISSION_STEPS.map((step, i) => {
            const colors = ['bg-[#FFF7E2]', 'bg-[#FFEFF3]', 'bg-[#EBFAF3]', 'bg-[#F0ECFF]'];
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.08, type: 'spring', stiffness: 220, damping: 20 }}
                whileHover={{ y: -6, scale: 1.03 }}
                onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 6)}
                className={`rounded-[1.75rem] border-4 border-ink shadow-[4px_4px_0_#2C3E50] p-5 text-center cursor-pointer ${colors[i]}`}
              >
                <div className="text-4xl mb-2">{step.emoji}</div>
                <span className="inline-block bg-white border-2 border-ink rounded-full px-2.5 py-0.5 font-display font-bold text-xs mb-2">
                  Step {step.num}
                </span>
                <h3 className="font-display font-bold text-lg text-ink leading-tight">{step.title}</h3>
                <p className="font-sans font-semibold text-xs text-ink/70 mt-1">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Fee Cards Row + FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Compact Fee Table */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-cream rounded-[2rem] border-4 border-ink shadow-[6px_6px_0_#2C3E50] p-6 sm:p-8"
          >
            <h3 className="font-display font-bold text-2xl text-ink mb-5">💰 Annual Fees</h3>
            <div className="space-y-3">
              {programs.map((prog) => (
                <div
                  key={prog.id}
                  className="flex items-center justify-between bg-white rounded-2xl border-3 border-ink/15 px-4 py-3 hover:border-marigold transition-colors"
                >
                  <div>
                    <div className="font-display font-bold text-lg text-ink leading-tight">
                      {prog.name
                        .replace('Lower Kindergarten (LKG)', 'LKG')
                        .replace('Upper Kindergarten (UKG)', 'UKG')}
                    </div>
                    <div className="font-sans font-semibold text-xs text-ink/55">Ages {prog.ageRange}</div>
                  </div>
                  <div className="font-display font-bold text-xl text-twilight-deep">
                    ₹{prog.annualFee.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs font-sans font-semibold text-ink/55 mt-4">
              Includes art kits &amp; healthy fruit snacks. Bus service optional.
            </p>
          </motion.div>

          {/* Interactive FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-3"
          >
            <h3 className="font-display font-bold text-2xl text-ink mb-4">🙋 Quick Questions</h3>
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border-3 border-ink transition-colors overflow-hidden ${
                    isOpen ? 'bg-[#FFF7E2] shadow-[4px_4px_0_#2C3E50]' : 'bg-white shadow-[2px_2px_0_#2C3E50]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-ink cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 w-8 h-8 rounded-full bg-white border-2 border-ink flex items-center justify-center"
                    >
                      <Plus size={18} strokeWidth={3} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm sm:text-base font-sans font-semibold text-ink/75 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <WaveDivider fill="#F0ECFF" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
