'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import { PROJECT_RECORDS } from '@/data/portfolio';
import type { ProjectRecord } from '@/types/portfolio';
import styles from './HomeProjects.module.css';

function ProjectVisual({
  project,
  compact = false,
}: {
  project: ProjectRecord;
  compact?: boolean;
}) {
  if (project.image) {
    return (
      <div className={compact ? styles.compactMedia : styles.featuredMedia}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={compact ? '110px' : '(max-width: 900px) 100vw, 340px'}
          className={styles.mediaImg}
        />
      </div>
    );
  }

  return (
    <div
      className={compact ? styles.compactPlaceholder : styles.featuredPlaceholder}
      aria-hidden="true"
    >
      <span className={styles.placeholderCode}>{project.index}</span>
      <span className={styles.placeholderMonogram}>
        {project.title
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 3)
          .toUpperCase()}
      </span>
    </div>
  );
}

export function HomeProjects() {
  const projects = PROJECT_RECORDS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const featuredCardRef = useRef<HTMLDivElement | null>(null);
  const stackCardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pendingFlipRectRef = useRef<DOMRect | null>(null);
  const transitionDirRef = useRef<'next' | 'prev' | 'select'>('next');

  const activeProject = projects[activeIndex] ?? projects[0]!;

  // Show the next 3 projects in the right-hand stack
  const stackProjects = Array.from({ length: Math.min(3, projects.length - 1) }, (_, i) => {
    const idx = (activeIndex + 1 + i) % projects.length;
    return { project: projects[idx]!, index: idx };
  });

  const selectProject = useCallback(
    (nextIndex: number, dir: 'next' | 'prev' | 'select', sourceSlug?: string) => {
      const sourceEl = sourceSlug ? stackCardRefs.current[sourceSlug] : null;
      if (sourceEl && sourceEl.isConnected) {
        pendingFlipRectRef.current = sourceEl.getBoundingClientRect();
      } else {
        pendingFlipRectRef.current = null;
      }
      transitionDirRef.current = dir;
      setActiveIndex((nextIndex + projects.length) % projects.length);
    },
    [projects.length]
  );

  const handleNext = useCallback(() => {
    const nextIdx = (activeIndex + 1) % projects.length;
    selectProject(nextIdx, 'next', projects[nextIdx]?.slug);
  }, [activeIndex, projects, selectProject]);

  const handlePrev = useCallback(() => {
    const prevIdx = (activeIndex - 1 + projects.length) % projects.length;
    selectProject(prevIdx, 'prev');
  }, [activeIndex, projects.length, selectProject]);

  // Auto-advance every 5.5s when not paused
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      handleNext();
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, handleNext]);

  // FLIP morph + directional stack animation when active project changes
  useLayoutEffect(() => {
    const el = featuredCardRef.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      pendingFlipRectRef.current = null;
      return;
    }

    const fromRect = pendingFlipRectRef.current;
    pendingFlipRectRef.current = null;

    if (typeof el.getAnimations === 'function') {
      el.getAnimations().forEach((anim) => anim.cancel());
    }

    if (fromRect && typeof el.animate === 'function') {
      const toRect = el.getBoundingClientRect();
      const dx = fromRect.left - toRect.left;
      const dy = fromRect.top - toRect.top;
      const sx = fromRect.width / Math.max(toRect.width, 1);
      const sy = fromRect.height / Math.max(toRect.height, 1);

      el.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
            opacity: 0.72,
          },
          {
            transformOrigin: 'top left',
            transform: 'translate(0px, 0px) scale(1, 1)',
            opacity: 1,
          },
        ],
        {
          duration: 480,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }
      );
    } else if (typeof el.animate === 'function') {
      const offsetY = transitionDirRef.current === 'prev' ? -28 : 28;
      el.animate(
        [
          { opacity: 0.35, transform: `translateY(${offsetY}px) scale(0.97)` },
          { opacity: 1, transform: 'translateY(0px) scale(1)' },
        ],
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }
      );
    }

    // Staggered directional slide on the right stack cards
    const stackOffset = transitionDirRef.current === 'prev' ? -20 : 20;
    stackProjects.forEach(({ project }, idx) => {
      const cardEl = stackCardRefs.current[project.slug];
      if (!cardEl || typeof cardEl.animate !== 'function') return;
      if (typeof cardEl.getAnimations === 'function') {
        cardEl.getAnimations().forEach((anim) => anim.cancel());
      }
      cardEl.animate(
        [
          { opacity: 0.45, transform: `translateY(${stackOffset}px)` },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        {
          duration: 360,
          delay: idx * 45,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        }
      );
    });
  }, [activeIndex, stackProjects]);

  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="home-projects-heading"
    >
      <Container>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>Selected Work</p>
            <h2 id="home-projects-heading" className={styles.heading}>
              Selected <em>Projects</em>
            </h2>
          </div>

          <Link href="/projects" className={styles.viewAllLink}>
            <span>View All Projects</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className={styles.showcaseFrame}>
          <div className={styles.showcaseMain}>
            {/* Left Featured Project Slot */}
            <div ref={featuredCardRef} className={styles.featuredCard}>
              <div className={styles.featuredContent}>
                <span className={styles.featuredCategory}>
                  {activeProject.category}
                </span>

                <h3 className={styles.featuredTitle}>{activeProject.title}</h3>

                <p className={styles.featuredDescription}>
                  {activeProject.shortDescription}
                </p>

                <div className={styles.featuredActions}>
                  <Link href={activeProject.detailRoute} className={styles.viewBtn}>
                    <span>View Project</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>

                <span className={styles.featuredMeta}>
                  {`${activeProject.index} · ${activeProject.projectType ?? activeProject.status}`}
                </span>
              </div>

              <ProjectVisual project={activeProject} />
            </div>

            {/* Right Interactive Stack */}
            <div className={styles.rightStack} role="list" aria-label="More projects">
              {stackProjects.map(({ project }) => (
                <Link
                  key={project.id}
                  ref={(el) => {
                    stackCardRefs.current[project.slug] = el;
                  }}
                  href={project.detailRoute}
                  className={styles.stackCard}
                  aria-label={`${project.title} — View Project`}
                >
                  <div className={styles.stackText}>
                    <div className={styles.stackTop}>
                      <span className={styles.stackCategory}>
                        {project.category}
                      </span>
                    </div>
                    <h4 className={styles.stackTitle}>{project.title}</h4>
                    <p className={styles.stackDescription}>
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className={styles.stackRight}>
                    <span className={styles.stackArrow} aria-hidden="true">
                      ↗
                    </span>
                    <ProjectVisual project={project} compact />
                  </div>
                </Link>
              ))}
            </div>

            {/* Far-Right Vertical Controls */}
            <div className={styles.controlRail} aria-label="Showcase controls">
              <button
                type="button"
                className={styles.railBtn}
                onClick={handlePrev}
                aria-label="Previous project"
                title="Previous project"
              >
                ↑
              </button>
              <button
                type="button"
                className={styles.railBtn}
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
                aria-pressed={isPaused}
                title={isPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
              >
                {isPaused ? '▶' : '⏸'}
              </button>
              <button
                type="button"
                className={styles.railBtn}
                onClick={handleNext}
                aria-label="Next project"
                title="Next project"
              >
                ↓
              </button>
            </div>
          </div>

          <Link href="/projects" className={styles.exploreBar}>
            <span>Explore all {projects.length} projects</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
