import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CONTACT_PAGE_DATA, SITE_IDENTITY } from '@/data/portfolio';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const emailChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'email');
  const githubChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'github');
  const linkedinChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'linkedin');

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.wordmark}>
              {SITE_IDENTITY.fullName}
            </Link>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} {SITE_IDENTITY.fullName}
            </p>
          </div>

          <div className={styles.linksRow}>
            <nav className={styles.navGroup} aria-label="Footer Navigation">
              <Link href="/">Home</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/journey">Journey</Link>
              <Link href="/skills">Skills</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>

            <div className={styles.socialGroup} aria-label="External Profiles">
              {githubChannel ? (
                <a href={githubChannel.href} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              ) : null}
              {linkedinChannel ? (
                <a href={linkedinChannel.href} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              ) : null}
              {emailChannel ? <a href={emailChannel.href}>Email</a> : null}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
