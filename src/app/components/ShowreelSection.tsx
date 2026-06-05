'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const stats = [
  { value: '340+', label: 'Projects completed', sub: 'across 28 countries' },
  { value: '17', label: 'Festival selections', sub: 'in the last two years' },
  { value: '9', label: 'Years of practice', sub: 'no shortcuts taken' },
  { value: '∞', label: 'Frames obsessed over', sub: 'and counting' },
];

const disciplines = [
  'Narrative Film',
  'Documentary',
  'Commercial',
  'Music Video',
  'Installation',
  'Photography',
  'Color Grading',
  'Sound Design',
];

export default function ShowreelSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, margin: '-60px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax for the large background text
  const bgTextY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  // Ticker scroll
  const tickerX = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 overflow-hidden relative"
    >
      {/* Parallax ghost text background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ y: bgTextY }}
        aria-hidden="true"
      >
        <span
          className="text-[18vw] sm:text-[16vw] font-medium tracking-tighter whitespace-nowrap leading-none"
          style={{ color: 'rgba(222,219,200,0.025)' }}
        >
          PRISMA
        </span>
      </motion.div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 sm:mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-medium uppercase tracking-widest mb-5"
            style={{ color: 'rgba(222,219,200,0.4)' }}
          >
            By the numbers
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.9] tracking-tight max-w-2xl"
            style={{ color: '#E1E0CC' }}
          >
            A decade of work that speaks for itself.
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ backgroundColor: 'rgba(222,219,200,0.07)' }}
        >
          {stats?.map((stat, i) => (
            <motion.div
              key={stat?.label}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: 'easeOut' }}
              className="flex flex-col justify-between p-7 sm:p-8 md:p-10"
              style={{ backgroundColor: '#000' }}
            >
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.9,
                  delay: i * 0.12 + 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-5xl sm:text-6xl md:text-7xl font-medium leading-none tracking-tight mb-4"
                style={{ color: '#E1E0CC' }}
              >
                {stat?.value}
              </motion.span>
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: 'rgba(222,219,200,0.7)' }}>
                  {stat?.label}
                </p>
                <p className="text-xs" style={{ color: 'rgba(222,219,200,0.3)' }}>
                  {stat?.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="my-14 sm:my-16 h-px w-full"
          style={{ backgroundColor: 'rgba(222,219,200,0.07)' }}
        />

        {/* Disciplines ticker */}
        <div className="overflow-hidden">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-medium uppercase tracking-widest mb-6"
            style={{ color: 'rgba(222,219,200,0.4)' }}
          >
            Disciplines
          </motion.p>

          <motion.div
            className="flex gap-3 sm:gap-4 flex-nowrap"
            style={{ x: tickerX }}
          >
            {[...disciplines, ...disciplines]?.map((d, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % disciplines?.length) * 0.06 }}
                className="flex-shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap"
                style={{
                  backgroundColor: 'rgba(222,219,200,0.06)',
                  color: 'rgba(222,219,200,0.6)',
                  border: '1px solid rgba(222,219,200,0.08)',
                }}
              >
                {d}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
