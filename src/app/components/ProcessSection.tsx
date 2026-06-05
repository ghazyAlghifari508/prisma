'use client';

import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    number: '01',
    label: 'Conceive',
    description:
      'Every frame begins as a feeling. We sit with the idea until it has weight — a texture, a temperature, a reason to exist.',
    accent: 'Ideation & Research',
  },
  {
    number: '02',
    label: 'Construct',
    description:
      'Storyboards become blueprints. Locations are scouted not for convenience but for truth. Every element earns its place.',
    accent: 'Pre-Production',
  },
  {
    number: '03',
    label: 'Capture',
    description:
      'On set, instinct leads. We chase the light that was never planned, the performance that breaks the script open.',
    accent: 'Production',
  },
  {
    number: '04',
    label: 'Crystallise',
    description:
      'In the edit suite, the film finds its soul. Color, sound, and silence are shaped until nothing can be added or removed.',
    accent: 'Post-Production',
  },
];

interface StepCardProps {
  step: (typeof steps)[0];
  index: number;
  isInView: boolean;
}

function StepCard({ step, index, isInView }: StepCardProps) {
  const isLarge = index === 0 || index === 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative rounded-2xl md:rounded-[1.5rem] p-7 sm:p-8 flex flex-col justify-between overflow-hidden ${
        isLarge ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
      style={{ backgroundColor: '#101010', minHeight: '280px' }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(222,219,200,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(222,219,200,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="flex items-start justify-between relative z-10">
        <span
          className="text-[10px] font-mono uppercase tracking-[0.2em]"
          style={{ color: 'rgba(222,219,200,0.35)' }}
        >
          {step.accent}
        </span>
        <span
          className="text-[10px] font-mono"
          style={{ color: 'rgba(222,219,200,0.2)' }}
        >
          {step.number}
        </span>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 mt-auto pt-10">
        <h3
          className={`font-medium leading-none tracking-tight mb-4 ${
            isLarge
              ? 'text-4xl sm:text-5xl md:text-6xl' :'text-3xl sm:text-4xl md:text-5xl'
          }`}
          style={{ color: '#E1E0CC' }}
        >
          {step.label}
        </h3>
        <p
          className="text-xs sm:text-sm leading-relaxed max-w-xs"
          style={{ color: 'rgba(222,219,200,0.5)' }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.6], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-medium uppercase tracking-widest mb-5"
            style={{ color: 'rgba(222,219,200,0.4)' }}
          >
            How we work
          </motion.p>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.9] tracking-tight max-w-lg"
              style={{ color: '#E1E0CC' }}
            >
              From raw idea to finished film.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm max-w-xs leading-relaxed"
              style={{ color: 'rgba(222,219,200,0.45)' }}
            >
              Four deliberate phases. No shortcuts. No compromises. Just the work.
            </motion.p>
          </div>

          {/* Animated divider line */}
          <div className="mt-8 h-px w-full overflow-hidden" style={{ backgroundColor: 'rgba(222,219,200,0.08)' }}>
            <motion.div
              className="h-full"
              style={{ width: lineWidth, backgroundColor: 'rgba(222,219,200,0.25)' }}
            />
          </div>
        </div>

        {/* Bento grid: 4 cols on lg, 2 on md, 1 on sm */}
        {/* Layout: [large: col-span-2] [small] [small] [large: col-span-2] */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
