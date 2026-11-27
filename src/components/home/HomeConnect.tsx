import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '@/components/ui/EditorialIcons';
import { CONTACT_PAGE_DATA } from '@/data/portfolio';
import styles from './HomeConnect.module.css';

export function HomeConnect() {
  const emailChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'email');
  const linkedinChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'linkedin');
  const githubChannel = CONTACT_PAGE_DATA.channels.find((c) => c.icon === 'github');

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="home-contact-heading"
    >
      <Container>
        <div className={styles.headerRow}>
          <div className={styles.headerText}>
            <div className={styles.eyebrowGroup}>
              <p className={styles.eyebrow}>Contact</p>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <h2 id="home-contact-heading" className={styles.heading}>
              Let&apos;s <em>Connect</em>
            </h2>
            <p className={styles.availability}>{CONTACT_PAGE_DATA.availabilityNote}</p>
            <p className={styles.intro}>{CONTACT_PAGE_DATA.intro}</p>
            <p className={styles.location}>Darbhanga, Bihar · India</p>
          </div>

          <Link href="/contact" className="btn-primary">
            <span>Send a Message</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className={styles.channelsGrid}>
          {emailChannel ? (
            <a href={emailChannel.href} className={styles.channelCard}>
              <div className={styles.channelTop}>
                <span className={styles.iconBox}>
                  <MailIcon size={18} />
                </span>
                <ArrowRightIcon size={16} className={styles.arrow} />
              </div>
              <span className={styles.channelLabel}>Email</span>
              <span className={styles.channelValue}>{emailChannel.statusLabel}</span>
            </a>
          ) : null}

          {githubChannel ? (
            <a
              href={githubChannel.href}
              target="_blank"
              rel="noreferrer"
              className={styles.channelCard}
            >
              <div className={styles.channelTop}>
                <span className={styles.iconBox}>
                  <GitHubIcon size={18} />
                </span>
                <ArrowRightIcon size={16} className={styles.arrow} />
              </div>
              <span className={styles.channelLabel}>GitHub</span>
              <span className={styles.channelValue}>github.com/Rishijha121003</span>
            </a>
          ) : null}

          {linkedinChannel ? (
            <a
              href={linkedinChannel.href}
              target="_blank"
              rel="noreferrer"
              className={styles.channelCard}
            >
              <div className={styles.channelTop}>
                <span className={styles.iconBox}>
                  <LinkedInIcon size={18} />
                </span>
                <ArrowRightIcon size={16} className={styles.arrow} />
              </div>
              <span className={styles.channelLabel}>LinkedIn</span>
              <span className={styles.channelValue}>linkedin.com/in/rishijha121003</span>
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
