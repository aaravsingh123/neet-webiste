import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://neet-2027-countdown.vercel.app';

export const metadata: Metadata = {
  title: 'NEET 2027 Live Countdown',
  description:
    'Track the live countdown to the NEET 2027 exam with years, months, days, and total seconds remaining.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'NEET 2027 Live Countdown',
    description: 'Live NEET 2027 countdown with automatic server-side date updates.',
    url: siteUrl,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEET 2027 Live Countdown',
    description: 'Watch years, months, days, and total seconds left for NEET 2027.'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
