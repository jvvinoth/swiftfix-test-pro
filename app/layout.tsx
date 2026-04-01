import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { siteContent } from '@/lib/siteContent';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  keywords: ['handyman service', 'home repair', 'plumbing', 'electrical', 'painting', 'carpentry', 'Kuala Lumpur', 'Malaysia', 'SwiftFix'],
  authors: [{ name: 'SwiftFix' }],
  openGraph: {
    title: siteContent.metadata.title,
    description: siteContent.metadata.description,
    type: 'website',
    locale: 'en_MY',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
