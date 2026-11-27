import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import { JOURNEY_ENTRIES, JOURNEY_PAGE_DATA } from '@/data/portfolio';
import styles from './JourneyLedger.module.css';

interface JourneyLedgerProps {
  embedded?: boolean;
}

function isActiveStatus(status?: string): boolean {
  return (
    status === 'Pursuing' ||
    status === 'Active' ||
    status === 'Group Project' ||
    status === 'Direction'
  );
}

export function JourneyLedger({ embedded = false }: JourneyLedgerProps) {
  const { heading, subtitle } = JOURNEY_PAGE_DATA;
  const PageHeadingTag = embedded ? 'h2' : 'h1';
  const ItemHeadingTag = embedded ? 'h3' : 'h2';

  return (
    <div className={embedded ? styles.embeddedRoot : styles.pageWrapper}>
      <section className={styles.layoutSection} aria-labelledby="journey-page-heading">
        <Container>
          <div className={styles.splitGrid}>
            {/* Sticky Left Editorial Column (35%) */}
            <aside className={styles.stickyLeft}>
              <p className={styles.eyebrow}>Education &amp; Milestones</p>
              <PageHeadingTag id="journey-page-heading" className={styles.pageHeading}>
                {heading}
              </PageHeadingTag>
              <p className={styles.subtitle}>{subtitle}</p>
            </aside>

            {/* Open Vertical Timeline (65%, No Cards) */}
            <div className={styles.timelineColumn}>
              <ol className={styles.timelineAxis} aria-label="Chronological journey">
                {JOURNEY_ENTRIES.map((entry) => {
                  const active = isActiveStatus(entry.status);
                  return (
                    <li key={entry.index} className={styles.timelineItem}>
                      <span className={styles.timelineDot} aria-hidden="true" />

                      <div className={styles.entryHeader}>
                        <div className={styles.metaLeft}>
                          <span className={styles.indexTag}>{entry.index}</span>
                          <span className={styles.stageTag}>{entry.stageLabel}</span>
                          <span className={styles.period}>· {entry.period}</span>
                        </div>
                        <span
                          className={
                            active
                              ? `${styles.statusBadge} ${styles.statusActive}`
                              : styles.statusBadge
                          }
                        >
                          {entry.status}
                        </span>
                      </div>

                      <ItemHeadingTag className={styles.entryTitle}>
                        {entry.title}
                      </ItemHeadingTag>

                      <p className={styles.entrySubtitle}>{entry.subtitle}</p>
                      <p className={styles.entryDetail}>{entry.detail}</p>

                      {entry.tags && entry.tags.length > 0 ? (
                        <ul className={styles.tagList} aria-label={`${entry.title} topics`}>
                          {entry.tags.map((tag) => (
                            <li key={tag} className={styles.tagItem}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ol>

              <div className={styles.footerLinks}>
                <Link href="/projects/dormiq" className={styles.inlineAction}>
                  <span>Explore DormiQ Case Study</span>
                  <ArrowRightIcon size={15} />
                </Link>
                <Link href="/about" className={styles.inlineAction}>
                  <span>About Me</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
