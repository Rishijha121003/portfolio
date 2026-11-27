'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionEdgeAccent } from '@/components/ui/EditorialAccent';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import styles from './HomeEducation.module.css';

interface JourneyMilestone {
  index: string;
  kind: 'Education';
  title: string;
  institution: string;
  period: string;
  detail: string;
}

const TIMELINE_ENTRIES: readonly JourneyMilestone[] = [
  {
    index: '01',
    kind: 'Education',
    title: 'Diploma in Computer Science Engineering',
    institution: 'Government Polytechnic Darbhanga',
    period: 'Completed · Lateral Entry',
    detail:
      'Built core programming fundamentals and hands-on coding experience after Class 12.',
  },
  {
    index: '02',
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Sandip University',
    period: 'Final Year · 4th Year',
    detail:
      'Continuing my computer science studies after completing my diploma, with a focus on software development and backend systems.',
  },
];

export function HomeEducation() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const hasHover = hoveredIndex !== null;
  const activeEntry =
    hoveredIndex !== null ? TIMELINE_ENTRIES[hoveredIndex] : null;
  const progressPercent =
    hoveredIndex !== null
      ? (hoveredIndex / (TIMELINE_ENTRIES.length - 1)) * 100
      : 0;

  return (
    <section
      id="journey"
      className={styles.section}
      aria-labelledby="home-education-heading"
    >
      <SectionEdgeAccent side="right" />
      <Container>
        <div className={styles.inner}>
          {/* Top Editorial Header Row */}
          <div className={styles.headerRow}>
            <div className={styles.headerText}>
              <div className={styles.eyebrowGroup}>
                <p className={styles.eyebrow}>EDUCATION</p>
                <span className={styles.eyebrowLine} aria-hidden="true" />
              </div>
              <h2 id="home-education-heading" className={styles.heading}>
                Academic{' '}
                <span className={styles.headingItalic}>Background</span>
              </h2>
              <p className={styles.intro}>
                Building core computer science foundations from Diploma through
                B.Tech, backed by hands-on training and collaborative project
                delivery.
              </p>
            </div>

            <Link href="/journey" className={styles.journeyLink}>
              <span>View Full Journey</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          {/* Desktop Fixed 4-Column Stepper + Dedicated Spotlight Stage (>= 768px) */}
          <div
            className={styles.desktopInteractiveZone}
            onMouseLeave={() => setHoveredIndex(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setHoveredIndex(null);
              }
            }}
          >
            <div className={styles.trackBg} aria-hidden="true">
              <div
                className={styles.trackFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className={styles.desktopGrid}>
              {TIMELINE_ENTRIES.map((entry, idx) => {
                const isHovered = hoveredIndex === idx;
                const isDimmed = hasHover && !isHovered;

                return (
                  <div
                    key={entry.index}
                    className={styles.stepColumn}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                  >
                    <div className={styles.nodeSlot}>
                      <button
                        type="button"
                        aria-expanded={isHovered}
                        aria-label={`Milestone ${entry.index}: ${entry.title}`}
                        onClick={() =>
                          setHoveredIndex((prev) => (prev === idx ? null : idx))
                        }
                        className={
                          isHovered
                            ? `${styles.nodeBtn} ${styles.nodeActive}`
                            : styles.nodeBtn
                        }
                      >
                        {entry.index}
                      </button>
                    </div>

                    <div
                      className={
                        isHovered
                          ? `${styles.columnCard} ${styles.columnCardHovered}`
                          : isDimmed
                            ? `${styles.columnCard} ${styles.columnCardDimmed}`
                            : styles.columnCard
                      }
                    >
                      <div className={styles.cardTopRow}>
                        <span
                          className={
                            isHovered
                              ? `${styles.milestoneIndex} ${styles.milestoneIndexActive}`
                              : styles.milestoneIndex
                          }
                        >
                          {entry.index}
                        </span>
                        <span
                          className={
                            isHovered
                              ? `${styles.durationPill} ${styles.durationPillActive}`
                              : styles.durationPill
                          }
                        >
                          {entry.period}
                        </span>
                      </div>

                      <h3
                        className={
                          isHovered
                            ? `${styles.milestoneTitle} ${styles.milestoneTitleActive}`
                            : styles.milestoneTitle
                        }
                      >
                        {entry.title}
                      </h3>
                      <p
                        className={
                          isHovered
                            ? `${styles.institution} ${styles.institutionActive}`
                            : styles.institution
                        }
                      >
                        {entry.institution}
                      </p>

                      <span
                        className={
                          isHovered
                            ? `${styles.downIndicator} ${styles.downIndicatorVisible}`
                            : styles.downIndicator
                        }
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dedicated Full-Width Horizontal Spotlight Bar */}
            <div
              className={
                activeEntry
                  ? `${styles.spotlightWrap} ${styles.spotlightWrapOpen}`
                  : styles.spotlightWrap
              }
              aria-live="polite"
            >
              <div className={styles.spotlightInner}>
                {activeEntry ? (
                  <div className={styles.spotlightBar}>
                    <div className={styles.spotlightLeft}>
                      <span className={styles.spotlightIndex}>
                        {activeEntry.index}
                      </span>
                      <div className={styles.spotlightMeta}>
                        <span className={styles.categoryLabel}>
                          {activeEntry.kind}
                        </span>
                        <span
                          className={`${styles.durationPill} ${styles.durationPillActive}`}
                        >
                          {activeEntry.period}
                        </span>
                      </div>
                    </div>

                    <div className={styles.spotlightRight}>
                      <h3 className={styles.spotlightTitle}>
                        {activeEntry.title}
                      </h3>
                      <p className={styles.spotlightInstitution}>
                        {activeEntry.institution}
                      </p>
                      <p className={styles.spotlightDetail}>
                        {activeEntry.detail}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Mobile Vertical Stepper (< 768px) */}
          <div className={styles.mobileStepper}>
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isOpen = hoveredIndex === idx;
              return (
                <div key={entry.index} className={styles.mobileStepRow}>
                  <div className={styles.mobileAxisCol}>
                    <button
                      type="button"
                      onClick={() =>
                        setHoveredIndex((prev) => (prev === idx ? null : idx))
                      }
                      aria-expanded={isOpen}
                      aria-label={`Milestone ${entry.index}: ${entry.title}`}
                      className={
                        isOpen
                          ? `${styles.nodeBtn} ${styles.nodeActive}`
                          : styles.nodeBtn
                      }
                    >
                      {entry.index}
                    </button>
                    {idx < TIMELINE_ENTRIES.length - 1 ? (
                      <span
                        className={
                          isOpen
                            ? `${styles.mobileLine} ${styles.mobileLineFilled}`
                            : styles.mobileLine
                        }
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>

                  <div className={styles.mobileContentCol}>
                    <button
                      type="button"
                      onClick={() =>
                        setHoveredIndex((prev) => (prev === idx ? null : idx))
                      }
                      className={
                        isOpen
                          ? `${styles.mobileCardBtn} ${styles.mobileCardBtnOpen}`
                          : styles.mobileCardBtn
                      }
                    >
                      <div className={styles.cardTopRow}>
                        {isOpen ? (
                          <span className={styles.categoryLabel}>
                            {entry.kind}
                          </span>
                        ) : (
                          <span className={styles.milestoneIndex}>
                            {entry.index}
                          </span>
                        )}
                        <span
                          className={
                            isOpen
                              ? `${styles.durationPill} ${styles.durationPillActive}`
                              : styles.durationPill
                          }
                        >
                          {entry.period}
                        </span>
                      </div>
                      <h3 className={styles.milestoneTitle}>{entry.title}</h3>
                      <p
                        className={
                          isOpen
                            ? `${styles.institution} ${styles.institutionActive}`
                            : styles.institution
                        }
                      >
                        {entry.institution}
                      </p>
                      {isOpen ? (
                        <p className={styles.spotlightDetail}>{entry.detail}</p>
                      ) : null}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
