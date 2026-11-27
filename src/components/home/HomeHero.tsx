import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/components/ui/EditorialIcons';
import { CONTACT_PAGE_DATA, SITE_IDENTITY } from '@/data/portfolio';
import styles from './HomeHero.module.css';

export function HomeHero() {
  const githubChannel = CONTACT_PAGE_DATA.channels.find(
    (c) => c.icon === 'github'
  );
  const linkedinChannel = CONTACT_PAGE_DATA.channels.find(
    (c) => c.icon === 'linkedin'
  );

  return (
    <section id="home" className={styles.section} aria-labelledby="home-hero-heading">
      {/* Decorative Lavender-Blue Geometry */}
      <div className={styles.decorLayer} aria-hidden="true">
        <span className={styles.circleTopRight} />
        <span className={styles.circleBottomLeft} />
        <span className={styles.verticalRule} />
        <svg
          className={styles.sparkle}
          viewBox="0 0 32 32"
          width="24"
          height="24"
          fill="currentColor"
        >
          <path d="M16 0 C17.5 11.5 20.5 14.5 32 16 C20.5 17.5 17.5 20.5 16 32 C14.5 20.5 11.5 17.5 0 16 C11.5 14.5 14.5 11.5 16 0 Z" />
        </svg>
      </div>

      <Container>
        <div className={styles.grid}>
          {/* Left Column: Identity, Headline, Intro & CTAs */}
          <div className={styles.contentCol}>
            <div className={styles.eyebrowGroup}>
              <p className={styles.eyebrow}>{SITE_IDENTITY.rolePlaceholder}</p>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>

            <h1 id="home-hero-heading" className={styles.heading}>
              Rishi <em>Jha</em>
            </h1>

            <p className={styles.subtitle}>
              Building backend workflows and full-stack web applications.
            </p>

            <p className={styles.intro}>
              Computer Science undergraduate exploring how real-world web
              systems work under the hood—from backend logic in Python and
              FastAPI to clean frontend interfaces.
            </p>

            <div className={styles.ctaRow}>
              <Link href="/projects" className="btn-primary">
                <span>Explore Projects</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                <span>Contact Me</span>
              </Link>
            </div>

            <div className={styles.profileLinks} aria-label="Verified profiles">
              {githubChannel ? (
                <a
                  href={githubChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.profileLink}
                >
                  <GitHubIcon size={16} className={styles.profileIcon} />
                  <span>GitHub</span>
                </a>
              ) : null}

              {linkedinChannel ? (
                <a
                  href={linkedinChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.profileLink}
                >
                  <LinkedInIcon size={16} className={styles.profileIcon} />
                  <span>LinkedIn</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* Right Column: Laptop Portrait (original 1080x1446 aspect ratio preserved) */}
          <div className={styles.mediaCol}>
            <div className={styles.portraitFrame}>
              <Image
                src="/images/Focused Work in Mint Studio.png"
                alt="Rishi Jha working on a laptop"
                width={1080}
                height={1446}
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className={styles.portraitImg}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
