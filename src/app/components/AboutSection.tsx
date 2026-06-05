'use client';

import React, { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle';

const ABOUT_TEXT =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.';

interface AnimatedLetterProps {
  char: string;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}

function AnimatedLetter({ char, index, total, scrollYProgress }: AnimatedLetterProps) {
  const charProgress = index / total;
  const opacity = useTransform(
    scrollYProgress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  );

  if (char === ' ') {
    return <span>&nbsp;</span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = ABOUT_TEXT.split('');

  const headingSegments = [
    {
      text: 'I am Marcus Chen,',
      className: 'font-normal text-primary',
    },
    {
      text: ' a self-taught director.',
      className: 'font-serif-italic text-primary',
    },
    {
      text:
        ' I have skills in color grading, visual effects, and narrative design.',
      className: 'font-normal text-primary',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-black py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Inner card */}
        <div
          className="rounded-2xl md:rounded-[2rem] px-6 sm:px-10 md:px-16 py-12 sm:py-16 md:py-20 text-center"
          style={{ backgroundColor: '#101010' }}
        >
          {/* Label */}
          <p className="text-primary text-[10px] sm:text-xs font-medium uppercase tracking-widest mb-8 sm:mb-10">
            Visual arts
          </p>

          {/* Mixed-style heading */}
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] mb-10 sm:mb-14">
            <WordsPullUpMultiStyle
              segments={headingSegments}
              containerClassName="text-center"
            />
          </div>

          {/* Scroll-linked character opacity paragraph */}
          <p
            className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#DEDBC8' }}
          >
            {chars.map((char, i) => (
              <AnimatedLetter
                key={i}
                char={char}
                index={i}
                total={chars.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}