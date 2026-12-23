import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { HandDrawnStar } from './SVGIcons';
import { supabase } from '../lib/supabaseClient';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ToyRocket, triggerStarBurst, WaveDivider } from './KidsElements';

const inquirySchema = z.object({
  parentName: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  childAge: z.string().optional(),
  preferredProgram: z.string().optional(),
  message: z.string().optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

export const BookVisit: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      parentName: '',
      phone: '',
      childAge: '',
      preferredProgram: '',
      message: '',
    },
  });

  const onSubmit = async (data: InquiryFormValues) => {
    setSubmitError(null);
    try {
      const { error } = await supabase.from('visit_inquiries').insert([
        {
          parent_name: data.parentName,
          phone: data.phone,
          child_age: data.childAge || null,
          preferred_program: data.preferredProgram || null,
          visit_date: null,
          message: data.message || null,
        },
      ]);

      if (error) throw error;
      setIsSuccess(true);
      triggerStarBurst(window.innerWidth / 2, window.innerHeight / 2, 24);
    } catch (err: any) {
      console.error('Error submitting visit inquiry:', err);
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section
      id="book-visit"
      className="relative bg-[#F0ECFF] text-ink scroll-mt-24 md:scroll-mt-28 overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36 z-10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block mb-3 animate-float-gentle">
            <ToyRocket size={58} />
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-ink mb-3">
            Come say <span className="text-twilight-deep">hello!</span>
          </h2>
          <p className="font-sans font-semibold text-lg text-ink/70">
            Book a free morning tour—takes 30 seconds.
          </p>
        </div>

        {/* Contact Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 text-xs sm:text-sm font-sans font-bold">
          <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50]">
            <MapPin size={15} className="text-coral" />
            {CONTACT_INFO.address}
          </span>
          <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50]">
            <Clock size={15} className="text-marigold-deep" />
            {CONTACT_INFO.hours}
          </span>
          <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border-2 border-ink shadow-[2px_2px_0_#2C3E50]">
            <Phone size={15} className="text-meadow" />
            {CONTACT_INFO.phone}
          </span>
        </div>

        {/* Playful Form Card */}
        <div className="card-playful bg-white p-7 sm:p-10 md:p-12">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="inquiry-form"
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-display font-bold text-sm text-ink mb-1.5">
                      Parent Name *
                    </label>
                    <input
                      type="text"
                      {...register('parentName')}
                      className="w-full bg-cream rounded-2xl border-3 border-ink/20 px-4 py-3 text-base font-sans font-semibold text-ink focus:outline-none focus:border-twilight transition-colors"
                      placeholder="Your name"
                    />
                    {errors.parentName && (
                      <span className="text-xs text-coral font-bold mt-1 block">
                        {errors.parentName.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block font-display font-bold text-sm text-ink mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                      className="w-full bg-cream rounded-2xl border-3 border-ink/20 px-4 py-3 text-base font-sans font-semibold text-ink focus:outline-none focus:border-twilight transition-colors"
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && (
                      <span className="text-xs text-coral font-bold mt-1 block">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block font-display font-bold text-sm text-ink mb-1.5">
                      Child&apos;s Age
                    </label>
                    <select
                      {...register('childAge')}
                      className="w-full bg-cream rounded-2xl border-3 border-ink/20 px-4 py-3 text-base font-sans font-semibold text-ink focus:outline-none focus:border-twilight transition-colors"
                    >
                      <option value="">Select age</option>
                      <option value="2-3">2 – 3 Years</option>
                      <option value="3-4">3 – 4 Years</option>
                      <option value="4-5">4 – 5 Years</option>
                      <option value="5-6">5 – 6 Years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-display font-bold text-sm text-ink mb-1.5">
                      Program
                    </label>
                    <select
                      {...register('preferredProgram')}
                      className="w-full bg-cream rounded-2xl border-3 border-ink/20 px-4 py-3 text-base font-sans font-semibold text-ink focus:outline-none focus:border-twilight transition-colors"
                    >
                      <option value="">Pick a stage</option>
                      <option value="playgroup">🧸 Playgroup</option>
                      <option value="nursery">🎨 Nursery</option>
                      <option value="lkg">🌱 LKG</option>
                      <option value="ukg">🚀 UKG</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-display font-bold text-sm text-ink mb-1.5">
                      Quick Note (optional)
                    </label>
                    <input
                      type="text"
                      {...register('message')}
                      className="w-full bg-cream rounded-2xl border-3 border-ink/20 px-4 py-3 text-base font-sans font-semibold text-ink focus:outline-none focus:border-twilight transition-colors"
                      placeholder="Preferred day or any questions..."
                    />
                  </div>
                </div>

                <div className="pt-3 text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-playful bg-marigold text-ink text-lg md:text-xl px-12 py-4 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending...' : 'Book My Free Tour 🚀'}
                  </button>
                  {submitError && (
                    <p className="text-sm text-coral font-bold mt-3">{submitError}</p>
                  )}
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-[#EBFAF3] border-4 border-ink shadow-[4px_4px_0_#2C3E50] flex items-center justify-center relative mb-6">
                  <CheckCircle2 size={48} className="text-meadow" />
                  <div className="absolute -top-3 -right-3 text-marigold">
                    <HandDrawnStar size={32} />
                  </div>
                </div>
                <h4 className="text-ink font-display font-bold text-4xl mb-2">Yay! See you soon!</h4>
                <p className="text-ink/70 font-sans font-semibold text-lg max-w-md mx-auto">
                  We&apos;ll call you within 12 hours to confirm your tour.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <WaveDivider fill="#FFF9F2" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
