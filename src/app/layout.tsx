import type { Metadata } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { AppShell } from '@/components/layout/AppShell';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const PRODUCTION_SITE_URL = 'https://www.rishijhadev.me';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  title: {
    default: 'Rishi Jha — Backend-Focused Full Stack Developer',
    template: '%s | Rishi Jha',
  },
  description:
    'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects and case studies of Rishi Jha.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Rishi Jha Portfolio',
    title: 'Rishi Jha — Backend-Focused Full Stack Developer',
    description:
      'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects and case studies of Rishi Jha.',
    images: [
      {
        url: '/images/hero-workspace.jpg',
        width: 1200,
        height: 630,
        alt: 'Rishi Jha — Developer Workspace & Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rishi Jha — Backend-Focused Full Stack Developer',
    description:
      'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects and case studies of Rishi Jha.',
    images: ['/images/hero-workspace.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AppShell footer={<SiteFooter />}>{children}</AppShell>
      </body>
    </html>
  );
}
