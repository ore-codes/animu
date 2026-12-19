import type { Metadata, Viewport } from 'next';
import { Klee_One, Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from 'next/font/google';
import type { ReactNode } from 'react';
import { VisitorStats } from '@/components/VisitorStats';
import './globals.css';

const display = Shippori_Mincho_B1({ weight: ['500', '700', '800'], subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Zen_Kaku_Gothic_New({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap' });
const note = Klee_One({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-note', display: 'swap' });

const shareTitle = 'Where did you leave off?';
const shareDescription = 'Describe an anime scene you half remember and Animu finds the episode, with no spoilers past it.';

// Shared result links use this same preview on purpose: naming the episode there could spoil it.
export const metadata: Metadata = {
  metadataBase: new URL('https://www.animu.net'),
  title: 'Animu: find which anime episode you left off at',
  description: 'Free anime episode finder. Describe a scene you half remember and Animu names the episode, with no spoilers past it.',
  openGraph: { type: 'website', siteName: 'Animu', title: shareTitle, description: shareDescription },
  twitter: { card: 'summary_large_image', title: shareTitle, description: shareDescription },
};

export const viewport: Viewport = { themeColor: '#F6EFE0' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${note.variable}`}>
      <body>
        {children}
        <VisitorStats />
      </body>
    </html>
  );
}
