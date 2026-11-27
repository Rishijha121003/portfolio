'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import {
  PROJECT_FILTER_CATEGORIES,
  PROJECT_RECORDS,
  PROJECTS_PAGE_DATA,
} from '@/data/portfolio';
import type {
  ProjectFilterCategory,
  ProjectRecord,
  ProjectSlug,
} from '@/types/portfolio';
import styles from './ProjectsShowcase.module.css';

interface ProjectsShowcaseProps {
  embedded?: boolean;
  onOpenProject?: (slug: ProjectSlug) => void;
}

const CATEGORY_SHORT_LABELS: Record<ProjectFilterCategory, string> = {
  All: 'All',
  'Full Stack': 'Full Stack',
  Backend: 'Backend',
  'Personal Projects': 'Personal',
  'Learning / Training': 'Learning',
};

function ProjectActionButton({
  project,
  label,
  onOpenProject,
  className,
}: {
  project: ProjectRecord;
  label: string;
  onOpenProject?: (slug: ProjectSlug) => void;
  className?: string;
}) {
  if (onOpenProject) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => onOpenProject(project.slug)}
      >
        <span>{label}</span>
        <span className={styles.linkArrow} aria-hidden="true">
          →
        </span>
      </button>
    );
  }

  return (
    <Link href={project.detailRoute} className={className}>
      <span>{label}</span>
      <span className={styles.linkArrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}

function getStatusClassName(status: ProjectRecord['status']): string {
  if (status === 'Completed' || status === 'Core Implemented') {
    return `${styles.statusBadge} ${styles.statusDone}`;
  }
  return `${styles.statusBadge} ${styles.statusProgress}`;
}

export function ProjectsShowcase({
  embedded = false,
  onOpenProject,
}: ProjectsShowcaseProps = {}) {
  const { intro, developmentNote } = PROJECTS_PAGE_DATA;
  const HeadingTag = embedded ? 'h2' : 'h1';
  const CardHeadingTag = embedded ? 'h3' : 'h2';

  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return PROJECT_RECORDS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' ||
        project.filterCategories.includes(activeCategory);
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      const haystack = [
        project.title,
        project.previousName ?? '',
        project.category,
        project.shortDescription,
        project.origin ?? '',
        project.recognition ?? '',
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const countForCategory = (cat: ProjectFilterCategory): number => {
    if (cat === 'All') return PROJECT_RECORDS.length;
    return PROJECT_RECORDS.filter((p) => p.filterCategories.includes(cat)).length;
  };

  const searchBar = (
    <div className={styles.searchBox}>
      <svg
        className={styles.searchIcon}
        viewBox="0 0 16 16"
        width="14"
        height="14"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.4" />
        <path d="m10.7 10.7 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={searchQuery}
        aria-label="Search projects"
        placeholder="Search by title or tech..."
        className={styles.searchInput}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {searchQuery ? (
        <button
          type="button"
          className={styles.searchClearBtn}
          onClick={() => setSearchQuery('')}
          aria-label="Clear search query"
        >
          Clear
        </button>
      ) : null}
    </div>
  );

  const projectsStream = (
    <>
      {filteredProjects.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>No matching projects found.</p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : null}

      {filteredProjects.length > 0 ? (
        <div className={styles.cardsGrid}>
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={styles.projectCard}
              aria-labelledby={`project-heading-${project.slug}`}
            >
              {project.image ? (
                <div className={styles.cardMedia}>
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(max-width: 900px) 100vw, 540px"
                    className={styles.cardMediaImg}
                  />
                </div>
              ) : null}

              <div className={styles.cardTop}>
                <div className={styles.cardMetaRow}>
                  <div className={styles.cardMetaLeft}>
                    <span className={styles.indexLabel}>{project.index}</span>
                    <span className={styles.categoryLabel}>{project.category}</span>
                  </div>
                  <span className={getStatusClassName(project.status)}>
                    {project.status}
                  </span>
                </div>

                <div className={styles.cardTitleBlock}>
                  <CardHeadingTag
                    id={`project-heading-${project.slug}`}
                    className={styles.cardTitle}
                  >
                    {project.title}
                  </CardHeadingTag>
                  {project.projectType || project.origin ? (
                    <p className={styles.cardSubMeta}>
                      {[project.projectType, project.origin].filter(Boolean).join(' · ')}
                    </p>
                  ) : null}
                </div>

                <p className={styles.cardDescription}>{project.shortDescription}</p>
              </div>

              <div className={styles.cardBottom}>
                {project.technologies.length > 0 ? (
                  <ul
                    className={styles.techList}
                    aria-label={`${project.title} technologies`}
                  >
                    {project.technologies.slice(0, 5).map((tech) => (
                      <li key={tech} className={styles.techPill}>
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 5 ? (
                      <li className={styles.techPillMuted}>
                        {`+${project.technologies.length - 5}`}
                      </li>
                    ) : null}
                  </ul>
                ) : (
                  <p className={styles.techFallbackNote}>
                    {project.technologiesNote}
                  </p>
                )}

                <div className={styles.cardActions}>
                  <ProjectActionButton
                    project={project}
                    label={project.slug === 'dormiq' ? 'View Case Study' : 'View Details'}
                    onOpenProject={onOpenProject}
                    className={styles.primaryAction}
                  />

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryAction}
                    >
                      GitHub ↗
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryAction}
                    >
                      Live Demo ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      <aside className={styles.disclosureBox} aria-label={developmentNote.heading}>
        <span className={styles.disclosureLabel}>{developmentNote.heading}</span>
        <p className={styles.disclosureCopy}>{developmentNote.summary}</p>
      </aside>
    </>
  );

  if (embedded) {
    return (
      <div className={styles.embeddedAppRoot}>
        <div className={styles.embeddedToolbar}>
          <HeadingTag id="projects-page-heading" className={styles.embeddedHeading}>
            {intro.heading}
          </HeadingTag>
          {searchBar}
        </div>
        <div className={styles.projectsStream}>{projectsStream}</div>
      </div>
    );
  }

  return (
    <div>
      <section
        className={styles.headerSection}
        aria-labelledby="projects-page-heading"
      >
        <Container>
          <div className={styles.headerStack}>
            <span className={styles.eyebrow}>{intro.eyebrow}</span>
            <HeadingTag id="projects-page-heading" className={styles.pageHeading}>
              My <em>Projects</em>
            </HeadingTag>
            <p className={styles.subtitleCopy}>{intro.subtitle}</p>
          </div>
        </Container>
      </section>

      <section className={styles.directorySection} aria-label="Projects directory">
        <Container>
          <div className={styles.filterToolbar}>
            <div
              className={styles.filterPills}
              role="group"
              aria-label="Filter projects by category"
            >
              {PROJECT_FILTER_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? `${styles.filterBtn} ${styles.filterBtnActive}`
                        : styles.filterBtn
                    }
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{CATEGORY_SHORT_LABELS[category]}</span>
                    <span className={styles.filterCount}>
                      {countForCategory(category)}
                    </span>
                  </button>
                );
              })}
            </div>
            {searchBar}
          </div>

          <div className={styles.projectsStream}>{projectsStream}</div>
        </Container>
      </section>
    </div>
  );
}
