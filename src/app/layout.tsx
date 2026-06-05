import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Almarai } from 'next/font/google';
import '../styles/tailwind.css';
import { AuthProvider } from '@/components/AuthProvider';

const almarai = Almarai({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Prisma — Creative Studio for Visionary Artists',
  description:
    'Prisma is a worldwide network of visual artists, filmmakers and storytellers united by passion. Join the studio and unlock your creative potential.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={almarai.variable}>
      <body className={almarai.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
