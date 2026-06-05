'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = [
  { label: 'Our Story', href: '#about' },
  { label: 'Collective', href: '#collective' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Programs', href: '#programs' },
  { label: 'Inquiries', href: '#inquiries' },
];

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Vimeo', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Pattern 3: Vercel Horizontal Flow */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + brand */}
          <div className="flex items-center gap-2">
            <AppLogo
              size={28}
              iconName="SparklesIcon"
              className="text-primary"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
            <span
              className="font-medium text-base tracking-tight"
              style={{ color: '#E1E0CC' }}
            >
              Prisma
            </span>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
              {footerLinks?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.href}
                    className="text-[13px] sm:text-sm font-medium text-gray-500 hover:text-primary transition-colors duration-200 focus:outline-none focus:text-primary min-h-[44px] inline-flex items-center"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-4">
              {socialLinks?.map((link) => (
                <a
                  key={link?.label}
                  href={link?.href}
                  aria-label={link?.label}
                  className="text-[13px] sm:text-sm font-medium text-gray-500 hover:text-primary transition-colors duration-200 focus:outline-none focus:text-primary min-h-[44px] inline-flex items-center"
                >
                  {link?.label}
                </a>
              ))}
            </div>
            <span className="text-[13px] sm:text-sm text-gray-600 whitespace-nowrap">
              © 2026 Prisma Studio
            </span>
          </div>
        </div>

        {/* Bottom micro-row */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#privacy"
            className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors duration-200 focus:outline-none focus:text-primary"
          >
            Privacy Policy
          </a>
          <span className="hidden sm:block text-gray-700 text-xs">·</span>
          <a
            href="#terms"
            className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors duration-200 focus:outline-none focus:text-primary"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}