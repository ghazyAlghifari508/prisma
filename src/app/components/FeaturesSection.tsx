'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle';
import AppImage from '@/components/ui/AppImage';

/* ─── Card data ─────────────────────────────────────── */

const featureCards = [
  {
    id: 'storyboard',
    number: '01',
    title: 'Project Storyboard.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    items: [
      'Visual shot sequencing and frame blocking',
      'Collaborative timeline for your entire crew',
      'Export storyboards to PDF or slide deck',
      'Version history across every revision',
    ],
  },
  {
    id: 'critiques',
    number: '02',
    title: 'Smart Critiques.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    items: [
      'AI-driven visual composition analysis',
      'Timestamped creative notes and annotations',
      'Integrations with Premiere, DaVinci, and Avid',
    ],
  },
  {
    id: 'immersion',
    number: '03',
    title: 'Immersion Capsule.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    items: [
      'One-tap notification silencing during sessions',
      'Curated ambient soundscapes for deep focus',
      'Syncs with your calendar for protected time blocks',
    ],
  },
];

/* ─── Sub-components ─────────────────────────────────── */

interface FeatureCardProps {
  card: (typeof featureCards)[0];
  index: number;
  parentInView: boolean;
}

function FeatureCard({ card, index, parentInView }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={parentInView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: (index + 1) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="rounded-2xl md:rounded-[1.5rem] p-6 sm:p-7 flex flex-col justify-between h-full"
      style={{ backgroundColor: '#212121' }}
    >
      {/* Top */}
      <div className="flex flex-col gap-5">
        {/* Icon */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden flex-shrink-0">
          <AppImage
            src={card.icon}
            alt={`${card.title} feature icon`}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Number + Title */}
        <div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
            {card.number}
          </span>
          <h3 className="text-primary font-medium text-lg sm:text-xl leading-tight">
            {card.title}
          </h3>
        </div>

        {/* Checklist */}
        <ul className="flex flex-col gap-3">
          {card.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Check className="text-primary w-4 h-4 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <span className="text-gray-400 text-xs sm:text-sm leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Learn more */}
      <div className="mt-6">
        <button className="group inline-flex items-center gap-2 text-primary text-xs sm:text-sm font-medium hover:opacity-70 transition-opacity duration-200">
          Learn more
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            style={{ transform: 'rotate(-45deg)' }}
            strokeWidth={2}
          />
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Video Card ─────────────────────────────────────── */

interface VideoCardProps {
  parentInView: boolean;
}

function VideoCard({ parentInView }: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={parentInView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative rounded-2xl md:rounded-[1.5rem] overflow-hidden h-[300px] sm:h-[360px] lg:h-full"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
        aria-label="Creative studio showcase video"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-6 left-6 right-6">
        <p className="font-medium text-lg sm:text-xl" style={{ color: '#E1E0CC' }}>
          Your creative canvas.
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ───────────────────────────────────── */

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const headerSegments = [
    {
      text: 'Studio-grade workflows for visionary creators.',
      className: 'text-primary font-normal',
    },
  ];

  const subSegments = [
    {
      text: 'Built for pure vision. Powered by art.',
      className: 'text-gray-500 font-normal',
    },
  ];

  return (
    <section
      id="features"
      className="min-h-screen bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 relative overflow-hidden"
    >
      {/* Noise background */}
      <div
        className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal mb-2">
            <WordsPullUpMultiStyle
              segments={headerSegments}
              containerClassName="text-center"
            />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal">
            <WordsPullUpMultiStyle
              segments={subSegments}
              containerClassName="text-center"
              delay={0.3}
            />
          </div>
        </div>

        {/* Card grid — BENTO AUDIT:
            Array has 4 cards: [VideoCard, Storyboard, SmartCritiques, ImmersionCapsule]
            Row 1 (lg): [col-1: VideoCard cs-1 rs-1] [col-2: Storyboard cs-1 rs-1] [col-3: SmartCritiques cs-1 rs-1] [col-4: ImmersionCapsule cs-1 rs-1]
            Mobile: stacked 1-col. md: 2-col. lg: 4-col uniform.
            Placed 4/4 cards ✓
        */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-3 lg:h-[480px]"
        >
          {/* col-1: VideoCard */}
          <VideoCard parentInView={isInView} />

          {/* col-2: Storyboard */}
          <FeatureCard card={featureCards[0]} index={0} parentInView={isInView} />

          {/* col-3: SmartCritiques */}
          <FeatureCard card={featureCards[1]} index={1} parentInView={isInView} />

          {/* col-4: ImmersionCapsule */}
          <FeatureCard card={featureCards[2]} index={2} parentInView={isInView} />
        </div>
      </div>
    </section>
  );
}