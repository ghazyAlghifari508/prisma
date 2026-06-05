'use client';

import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import WordsPullUp from './WordsPullUp';

const navItems = [
  { label: 'Our story', href: '#about' },
  { label: 'Collective', href: '#collective' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Programs', href: '#programs' },
  { label: 'Inquiries', href: '#inquiries' },
];

export default function HeroSection() {
  return (
    <section className="h-screen p-4 md:p-6 relative">
      {/* Inner container */}
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />

        {/* Noise overlay */}
        <div
          className="noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none z-10"
          aria-hidden="true"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Floating pill navbar */}
        <nav
          className="absolute top-0 left-1/2 -translate-x-1/2 z-30"
          aria-label="Main navigation"
        >
          <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8">
            <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[10px] sm:text-xs md:text-sm font-medium transition-colors duration-200 whitespace-nowrap"
                    style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color = '#E1E0CC')
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        'rgba(225, 224, 204, 0.8)')
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hero content — bottom aligned */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-4 md:px-8 pb-4 md:pb-6">
          <div className="grid grid-cols-12 items-end gap-4">
            {/* Giant heading — left 8 columns */}
            <div className="col-span-12 lg:col-span-8">
              <WordsPullUp
                text="Prisma"
                className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] block"
                style={{ color: '#E1E0CC' }}
                showAsterisk
              />
            </div>

            {/* Right column — description + CTA */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 pb-2 lg:pb-6">
              <DescriptionBlock />
              <CTAButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DescriptionBlock() {
  const { motion, useInView } = require('framer-motion');
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-primary/70 text-xs sm:text-sm md:text-base"
      style={{ lineHeight: 1.2 }}
    >
      Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by
      place, status or labels but by passion and hunger to unlock potential through our unique
      perspectives.
    </motion.p>
  );
}

function CTAButton() {
  const { motion, useInView } = require('framer-motion');
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href="/login">
        <button className="group inline-flex items-center gap-2 hover:gap-3 transition-all duration-300 bg-primary rounded-full pl-5 pr-1 py-1 sm:pl-6 sm:pr-1.5">
          <span
            className="font-medium text-sm sm:text-base"
            style={{ color: '#000000' }}
          >
            Join the lab
          </span>
          <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
            <ArrowRight className="w-4 h-4 text-primary" strokeWidth={2} />
          </span>
        </button>
      </Link>
    </motion.div>
  );
}