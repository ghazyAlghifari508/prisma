'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    id: 'a',
    quote:
      'Working with Prisma felt like collaborating with someone who could see the film before a single frame was shot. The result was unlike anything we had made before.',
    name: 'Léa Fontaine',
    role: 'Executive Producer, Lumière Collective',
    year: '2024',
    size: 'large',
  },
  {
    id: 'b',
    quote:
      "They don't just execute a brief. They interrogate it, dismantle it, and hand you back something truer than what you asked for.",
    name: 'Ryo Tanaka',
    role: 'Creative Director, Void Films',
    year: '2023',
    size: 'small',
  },
  {
    id: 'c',
    quote: 'The color work alone changed how I think about storytelling. Every grade felt like a decision, not a correction.',
    name: 'Amara Osei',
    role: 'Director, Accra International Film Festival',
    year: '2024',
    size: 'small',
  },
  {
    id: 'd',
    quote: 'Prisma brought a stillness to the chaos of our production. Calm, precise, and completely uncompromising in the best possible way.',
    name: 'Dmitri Volkov',
    role: 'Cinematographer, Noir Studio Paris',
    year: '2025',
    size: 'medium',
  },
];

interface TestimonialCardProps {
  item: (typeof testimonials)[0];
  index: number;
  isInView: boolean;
}

function TestimonialCard({ item, index, isInView }: TestimonialCardProps) {
  const isLarge = item.size === 'large';
  const isMedium = item.size === 'medium';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative rounded-2xl md:rounded-[1.5rem] p-7 sm:p-8 flex flex-col justify-between overflow-hidden ${
        isLarge ? 'md:col-span-2 lg:col-span-2' : isMedium ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
      style={{ backgroundColor: '#0D0D0D', border: '1px solid rgba(222,219,200,0.06)' }}
    >
      {/* Quotation mark watermark */}
      <span
        className="absolute top-4 right-6 text-[80px] sm:text-[100px] font-serif leading-none select-none pointer-events-none"
        style={{ color: 'rgba(222,219,200,0.04)' }}
        aria-hidden="true"
      >
        "
      </span>

      {/* Year tag */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <span
          className="text-[10px] font-mono uppercase tracking-[0.2em]"
          style={{ color: 'rgba(222,219,200,0.25)' }}
        >
          {item.year}
        </span>
        {/* Thin decorative line */}
        <div
          className="flex-1 mx-4 h-px"
          style={{ backgroundColor: 'rgba(222,219,200,0.07)' }}
        />
      </div>

      {/* Quote */}
      <blockquote
        className={`relative z-10 font-normal leading-snug mb-8 ${
          isLarge
            ? 'text-xl sm:text-2xl md:text-3xl' :'text-base sm:text-lg md:text-xl'
        }`}
        style={{ color: '#E1E0CC' }}
      >
        "{item.quote}"
      </blockquote>

      {/* Attribution */}
      <div className="relative z-10 mt-auto">
        <div
          className="w-8 h-px mb-4"
          style={{ backgroundColor: 'rgba(222,219,200,0.3)' }}
        />
        <p className="text-sm font-medium" style={{ color: '#E1E0CC' }}>
          {item.name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'rgba(222,219,200,0.4)' }}>
          {item.role}
        </p>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-80px' });

  return (
    <section
      id="testimonials"
      ref={ref}
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 sm:mb-14 md:mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[10px] sm:text-xs font-medium uppercase tracking-widest mb-5"
              style={{ color: 'rgba(222,219,200,0.4)' }}
            >
              Voices
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.9] tracking-tight max-w-lg"
              style={{ color: '#E1E0CC' }}
            >
              What collaborators say.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm max-w-xs leading-relaxed"
            style={{ color: 'rgba(222,219,200,0.45)' }}
          >
            Relationships built on trust, craft, and a shared refusal to settle.
          </motion.p>
        </div>

        {/* Asymmetric grid:
            Row 1: [large: col-span-2] [small] [small]
            Row 2: [medium: col-span-2] (offset right)
        */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {/* Large card — spans 2 cols */}
          <TestimonialCard item={testimonials[0]} index={0} isInView={isInView} />

          {/* Two small cards */}
          <TestimonialCard item={testimonials[1]} index={1} isInView={isInView} />
          <TestimonialCard item={testimonials[2]} index={2} isInView={isInView} />

          {/* Medium card — spans 2 cols, offset */}
          <div className="hidden lg:block" aria-hidden="true" />
          <TestimonialCard item={testimonials[3]} index={3} isInView={isInView} />
        </div>
      </div>
    </section>
  );
}
