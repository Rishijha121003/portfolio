import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import styles from './HomeAbout.module.css';

export function HomeAbout() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="home-about-heading"
    >
      <Container>
        <div className={styles.grid}>
          <div className={styles.contentCol}>
            <div className={styles.eyebrowGroup}>
              <p className={styles.eyebrow}>About</p>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <h2 id="home-about-heading" className={styles.heading}>
              Developer. Builder. <em>Learner.</em>
            </h2>

            <p className={styles.lead}>
              From Darbhanga, Bihar — building practical backend systems through
              steady, hands-on engineering.
            </p>

            <p className={styles.body}>
              Getting my first personal laptop in the third year of my Diploma
              at Government Polytechnic Darbhanga turned curiosity into daily
              coding and debugging practice, leading me into my final year of
              B.Tech CSE at Sandip University.
            </p>

            <p className={styles.body}>
              Today I focus on clean API design, relational data modeling, and
              dependable full-stack web interfaces.
            </p>

            <div className={styles.metaFooter}>
              <ul className={styles.metaRow} aria-label="Quick background highlights">
                <li>B.Tech CSE · Sandip University</li>
                <li>Hometown · Darbhanga, Bihar</li>
                <li>Focus · Backend &amp; APIs</li>
              </ul>

              <div className={styles.linksRow}>
                <Link href="/about" className={styles.journeyLink}>
                  <span>Read Full Story</span>
                  <ArrowRightIcon size={14} />
                </Link>
                <Link href="/journey" className={styles.secondaryLink}>
                  <span>Explore Journey</span>
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.mediaCol}>
            <div className={styles.portraitFrame}>
              <Image
                src="/images/Relaxed Portrait on Mint Backdrop.png"
                alt="Rishi Jha seated portrait"
                width={1080}
                height={1446}
                sizes="(max-width: 820px) 100vw, 340px"
                className={styles.portraitImg}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
