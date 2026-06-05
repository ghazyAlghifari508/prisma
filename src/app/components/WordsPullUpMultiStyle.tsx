'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  containerClassName?: string;
  delay?: number;
}

export default function WordsPullUpMultiStyle({
  segments,
  containerClassName = '',
  delay = 0,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  // Flatten all words with their className
  const allWords: { word: string; className: string; segIndex: number }[] = [];
  segments.forEach((seg, segIndex) => {
    const words = seg.text.split(' ').filter(Boolean);
    words.forEach((word) => {
      allWords.push({ word, className: seg.className || '', segIndex });
    });
  });

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${containerClassName}`}
    >
      {allWords.map((item, i) => (
        <span
          key={i}
          className="overflow-hidden inline-block"
          style={{ verticalAlign: 'bottom' }}
        >
          <motion.span
            className={`inline-block ${item.className}`}
            initial={{ y: '110%', opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 1.1,
              delay: delay + i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {item.word}
            {/* Non-breaking space between words except last */}
            {i < allWords.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </div>
  );
}