import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import styles from './HomeEducation.module.css';

interface TimelineEntry {
  kind: 'Education' | 'Training' | 'Group Project';
  title: string;
  institution: string;
  period: string;
  detail: string;
}

const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Sandip University',
    period: 'Final Year (4th Year)',
    detail:
      'Continuing my computer science studies after completing my diploma, with a focus on software development and backend systems.',
  },
  {
    kind: 'Education',
    title: 'Diploma in Computer Science Engineering',
    institution: 'Government Polytechnic Darbhanga',
    period: 'Completed · Lateral Entry',
    detail:
      'Built core programming fundamentals and hands-on coding experience after Class 12.',
  },
  {
    kind: 'Training',
    title: 'Campus Recruitment Training (CRT)',
    institution: 'Sandip University',
    period: '3-Month Programme',
    detail:
      'Completed a three-month structured training programme focused on collaborative project development and pitching.',
  },
  {
    kind: 'Group Project',
    title: 'DormiQ — Group Project',
    institution: 'Sandip University',
    period: 'CRT Programme',
    detail:
      'Collaborated in a group project to design and build the DormiQ hostel management web application.',
  },
];

export function HomeEducation() {
  return (
    <section
      id="journey"
      className={styles.section}
      aria-labelledby="home-education-heading"
    >
      <Container>
        <div className={styles.splitLayout}>
          <div className={styles.headerCol}>
            <div className={styles.eyebrowGroup}>
              <p className={styles.eyebrow}>Education &amp; Milestones</p>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <h2 id="home-education-heading" className={styles.heading}>
              Education &amp; <em>Journey</em>
            </h2>
            <p className={styles.intro}>
              Academic progression from Diploma fundamentals in Darbhanga to
              final-year B.Tech engineering and team project delivery.
            </p>
            <Link href="/journey" className={styles.journeyLink}>
              <span>View Full Journey</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <ol className={styles.timeline}>
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <li key={entry.title} className={styles.timelineItem}>
                <span className={styles.timelineDot} aria-hidden="true" />
                <div className={styles.entryTop}>
                  <div className={styles.metaLeft}>
                    <span className={styles.indexNum}>0{idx + 1}</span>
                    <span
                      className={
                        entry.kind === 'Group Project'
                          ? `${styles.kindBadge} ${styles.kindAchievement}`
                          : styles.kindBadge
                      }
                    >
                      {entry.kind}
                    </span>
                  </div>
                  <span className={styles.period}>{entry.period}</span>
                </div>

                <h3 className={styles.title}>{entry.title}</h3>
                <p className={styles.institution}>{entry.institution}</p>
                <p className={styles.detail}>{entry.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
