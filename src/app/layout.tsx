import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/ui/CustomCursor';

const orbitron = Orbitron({
  variable: '--font-heading',
  subsets: ['latin'],
});

const rajdhani = Rajdhani({
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Lamborghini Huracan | The Super Trofeo Experience',
  description: 'A premium, scroll-driven showcase of the Lamborghini Huracan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${rajdhani.variable} antialiased bg-[#1a1a1a] text-white selection:bg-[#D4AF37] selection:text-black overflow-x-hidden`}>
        <CustomCursor />
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
