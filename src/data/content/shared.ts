import type { VerifiedImageAsset, SiteIdentity } from '@/types/portfolio';

/**
 * Verified local assets physically present in /public/images.
 */
export const VERIFIED_IMAGES = {
  aboutBuilder: {
    src: '/images/about-builder.jpg',
    width: 1200,
    height: 896,
    alt: 'Developer workspace monitor setup',
  },
  dormiqPreview: {
    src: '/images/dormiq-preview.jpg',
    width: 896,
    height: 1200,
    alt: 'DormiQ project visual preview',
  },
  assignflowPreview: {
    src: '/images/assignflow-preview.jpg',
    width: 1200,
    height: 896,
    alt: 'AssignFlow assignment grading and coursework workflow visual',
  },
  finoraPreview: {
    src: '/images/finora-preview.jpg',
    width: 1200,
    height: 896,
    alt: 'Finora personal finance and cashflow ledger visual',
  },
  cmsPreview: {
    src: '/images/cms-preview.jpg',
    width: 1200,
    height: 896,
    alt: 'Complaint Management System ticket queue workflow visual',
  },
  blogPreview: {
    src: '/images/blog-preview.jpg',
    width: 1200,
    height: 896,
    alt: 'Blog Project editorial publishing layout visual',
  },
  contactBg: {
    src: '/images/contact-bg.jpg',
    width: 1376,
    height: 768,
    alt: 'Atmospheric mountain ridge landscape',
  },
  heroWorkspace: {
    src: '/images/hero-workspace.jpg',
    width: 1200,
    height: 896,
    alt: 'Monochrome desk setup with RJ display',
  },
  rishiParticleSource: {
    src: '/images/rishi-particle-source.png',
    width: 400,
    height: 400,
    alt: 'Monochrome portrait source map for particle skeleton',
  },
} as const satisfies Record<string, VerifiedImageAsset>;

export const SITE_IDENTITY: SiteIdentity = {
  initials: 'RJ',
  firstName: 'RISHI',
  lastName: 'JHA',
  fullName: 'Rishi Jha',
  rolePlaceholder: 'Backend-Focused Full Stack Developer',
  availabilityPlaceholder: 'Open to backend & full-stack opportunities',
  portraitNote: 'Awaiting clean solo portrait',
};

