'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionEdgeAccent } from '@/components/ui/EditorialAccent';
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
          loading="eager"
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
  const directionRef = useRef<'promote' | 'demote'>('promote');
  const [isPaused, setIsPaused] = useState(false);
  const isAnimatingRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const hasMountedRef = useRef(false);
  const featuredCardRef = useRef<HTMLDivElement | null>(null);
  const stackCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeProject = projects[activeIndex] ?? projects[0]!;

  // Exact circular queue order: Top (offset 1), Middle (offset 2), Bottom (offset 3)
  const stackProjects = [1, 2, 3]
    .filter((offset) => offset < projects.length)
    .map((offset) => {
      const idx = (activeIndex + offset) % projects.length;
      return { project: projects[idx]!, index: idx };
    });

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const triggerTransition = useCallback(
    (nextIndex: number, dir: 'promote' | 'demote') => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, 550);

      directionRef.current = dir;
      setActiveIndex((nextIndex + projects.length) % projects.length);
    },
    [projects.length]
  );

  // Upper Arrow (↑): Promote top right queue card into main left expanded stage
  const handlePromote = useCallback(() => {
    triggerTransition(activeIndex + 1, 'promote');
  }, [activeIndex, triggerTransition]);

  // Bottom Arrow (↓): Demote main left expanded card back into top of right queue
  const handleDemote = useCallback(() => {
    triggerTransition(activeIndex - 1, 'demote');
  }, [activeIndex, triggerTransition]);

  // Auto-advance every 5.5s when not paused; resets cleanly on manual navigation
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      directionRef.current = 'promote';
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, projects.length]);

  // Animate permanently-mounted card containers without remount flashing
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const dir = directionRef.current;
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const duration = 550;

    const mainEl = featuredCardRef.current;
    if (mainEl && typeof mainEl.animate === 'function') {
      mainEl.getAnimations?.().forEach((a) => a.cancel());
      if (dir === 'promote') {
        mainEl.animate(
          [
            {
              opacity: 0.75,
              transform: 'translate3d(42px, -12px, 0) scale(0.94)',
            },
            {
              opacity: 1,
              transform: 'translate3d(0, 0, 0) scale(1)',
            },
          ],
          { duration, easing, fill: 'both' }
        );
      } else {
        mainEl.animate(
          [
            {
              opacity: 0.8,
              transform: 'translate3d(0, 14px, 0)',
            },
            {
              opacity: 1,
              transform: 'translate3d(0, 0, 0)',
            },
          ],
          { duration, easing, fill: 'both' }
        );
      }
    }

    stackCardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl || typeof cardEl.animate !== 'function') return;
      cardEl.getAnimations?.().forEach((a) => a.cancel());

      if (dir === 'promote') {
        cardEl.animate(
          [
            { transform: 'translate3d(0, 22px, 0)' },
            { transform: 'translate3d(0, 0, 0)' },
          ],
          { duration, easing, fill: 'both' }
        );
      } else if (idx === 0) {
        cardEl.animate(
          [
            { transform: 'translate3d(-44px, 10px, 0) scale(1.06)' },
            { transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          { duration, easing, fill: 'both' }
        );
      } else {
        cardEl.animate(
          [
            { transform: 'translate3d(0, -22px, 0)' },
            { transform: 'translate3d(0, 0, 0)' },
          ],
          { duration, easing, fill: 'both' }
        );
      }
    });
  }, [activeIndex]);

  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="home-projects-heading"
    >
      <SectionEdgeAccent side="left" />
      <Container>
        <div className={styles.headerRow}>
          <div>
            <div className={styles.eyebrowGroup}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <p className={styles.eyebrow}>SELECTED WORK</p>
            </div>
            <h2 id="home-projects-heading" className={styles.heading}>
              Selected <span className={styles.headingItalic}>Projects</span>
            </h2>
          </div>
        </div>

        <div className={styles.showcaseFrame}>
          <div className={styles.showcaseMain}>
            {/* Left Featured Project Slot (permanently mounted) */}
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

            {/* Right Interactive Stack (3 permanently mounted queue slots) */}
            <div className={styles.rightStack} role="list" aria-label="More projects">
              {stackProjects.map(({ project, index }, stackPos) => (
                <button
                  key={stackPos}
                  ref={(el) => {
                    stackCardRefs.current[stackPos] = el;
                  }}
                  type="button"
                  onClick={() => triggerTransition(index, 'promote')}
                  className={styles.stackCard}
                  aria-label={`Promote ${project.title} to spotlight`}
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
                </button>
              ))}
            </div>

            {/* Far-Right Vertical Controls */}
            <div className={styles.controlRail} aria-label="Showcase controls">
              <button
                type="button"
                className={styles.railBtn}
                onClick={handlePromote}
                aria-label="Promote next project from queue"
                title="Promote next project"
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
                onClick={handleDemote}
                aria-label="Demote current project back to queue"
                title="Demote to queue"
              >
                ↓
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
