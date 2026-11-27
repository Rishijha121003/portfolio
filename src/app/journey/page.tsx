import type { Metadata } from 'next';
import { JourneyLedger } from '@/components/portfolio/JourneyLedger';

export const metadata: Metadata = {
  title: 'Journey',
  alternates: { canonical: '/journey' },
  description:
    'Rishi Jha chronological timeline: Class 12 curiosity, Government Polytechnic Darbhanga Diploma, Sandip University B.Tech, and DormiQ group project.',
  openGraph: {
    title: 'Journey | Rishi Jha',
    description:
      'Rishi Jha chronological timeline: Class 12 curiosity, Government Polytechnic Darbhanga Diploma, Sandip University B.Tech, and DormiQ group project.',
    type: 'website',
  },
};

export default function JourneyPage() {
  return <JourneyLedger />;
}
