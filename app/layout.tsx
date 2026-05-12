import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/layout/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pro-Kit Configurator | High-Spin Table Tennis',
  description:
    'Build your professional table tennis paddle. Configure blade and rubber combinations with real-time performance analytics.',
  keywords: ['table tennis', 'paddle builder', 'ping pong', 'equipment configurator'],
  openGraph: {
    title: 'Pro-Kit Configurator | High-Spin Table Tennis',
    description: 'Build your professional table tennis paddle.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
