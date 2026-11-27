import type {
  RouteNavItem,
} from '@/types/portfolio';
import { SITE_IDENTITY, VERIFIED_IMAGES } from '@/data/content/shared';
import {
  DORMIQ_CASE_STUDY,
  getProjectBySlug,
  getProjectMarkdownLines,
  PROJECT_FILTER_CATEGORIES,
  PROJECT_RECORDS,
  PROJECTS_PAGE_DATA,
} from '@/data/content/projects';
import { ABOUT_PAGE_DATA } from '@/data/content/about';
import { JOURNEY_ENTRIES, JOURNEY_PAGE_DATA } from '@/data/content/journey';
import { SKILLS_PAGE_DATA } from '@/data/content/skills';
import { CONTACT_PAGE_DATA } from '@/data/content/contact';

export {
  SITE_IDENTITY,
  VERIFIED_IMAGES,
  PROJECT_FILTER_CATEGORIES,
  PROJECT_RECORDS,
  getProjectBySlug,
  getProjectMarkdownLines,
  PROJECTS_PAGE_DATA,
  DORMIQ_CASE_STUDY,
  ABOUT_PAGE_DATA,
  JOURNEY_ENTRIES,
  JOURNEY_PAGE_DATA,
  SKILLS_PAGE_DATA,
  CONTACT_PAGE_DATA,
};

export const PRIMARY_ROUTES: readonly RouteNavItem[] = [
  { index: '01', label: 'Home', href: '/', breadcrumbLabel: 'HOME' },
  { index: '02', label: 'About', href: '/about', breadcrumbLabel: 'ABOUT' },
  { index: '03', label: 'Projects', href: '/projects', breadcrumbLabel: 'PROJECTS' },
  { index: '04', label: 'Journey', href: '/journey', breadcrumbLabel: 'JOURNEY' },
  { index: '05', label: 'Skills', href: '/skills', breadcrumbLabel: 'SKILLS' },
  { index: '06', label: 'Contact', href: '/contact', breadcrumbLabel: 'CONTACT' },
];

export const FOOTER_STATUS_TEXT = 'Backend-Focused Full Stack Developer';
