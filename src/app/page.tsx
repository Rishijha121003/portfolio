import type { Metadata } from 'next';
import { HomeAbout } from '@/components/home/HomeAbout';
import { HomeConnect } from '@/components/home/HomeConnect';
import { HomeEducation } from '@/components/home/HomeEducation';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeProjects } from '@/components/home/HomeProjects';
import { HomeTechnologies } from '@/components/home/HomeTechnologies';

export const metadata: Metadata = {
  title: 'Backend-Focused Full Stack Developer',
  alternates: { canonical: '/' },
  description:
    'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects, case studies and journey of Rishi Jha.',
  openGraph: {
    title: 'Rishi Jha — Backend-Focused Full Stack Developer',
    description:
      'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects and case studies of Rishi Jha.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeProjects />
      <HomeTechnologies />
      <HomeAbout />
      <HomeEducation />
      <HomeConnect />
    </>
  );
}
