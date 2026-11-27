import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { SectionEdgeAccent } from '@/components/ui/EditorialAccent';
import styles from './HomeAbout.module.css';

export function HomeAbout() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="home-about-heading"
    >
      <SectionEdgeAccent side="left" />
      <Container>
        <div className={styles.grid}>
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

          <div className={styles.contentCol}>
            <div className={styles.eyebrowGroup}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <p className={styles.eyebrow}>WHO I AM?</p>
            </div>

            <h2 id="home-about-heading" className={styles.heading}>
              Developer. Builder.{' '}
              <span className={styles.headingItalic}>Learner.</span>
            </h2>

            <p className={styles.body}>
              I&apos;m Rishi Jha, a B.Tech Computer Science student with an
              interest in backend and full-stack development. I enjoy learning
              new technologies, exploring how software works, and solving
              problems through hands-on development. I&apos;m focused on building
              practical applications, strengthening my programming fundamentals,
              and growing as a software developer.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
