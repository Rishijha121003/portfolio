'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '@/components/ui/EditorialIcons';
import { CONTACT_PAGE_DATA } from '@/data/portfolio';
import styles from './ContactChannels.module.css';

interface ContactChannelsProps {
  embedded?: boolean;
}

export function ContactChannels({ embedded = false }: ContactChannelsProps) {
  const { intro, availabilityNote, recipientEmail, channels } = CONTACT_PAGE_DATA;
  const HeadingTag = embedded ? 'h2' : 'h1';

  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailChannel = channels.find((c) => c.icon === 'email');
  const linkedinChannel = channels.find((c) => c.icon === 'linkedin');
  const githubChannel = channels.find((c) => c.icon === 'github');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className={embedded ? styles.embeddedRoot : styles.pageWrapper}>
      <section className={styles.headerSection} aria-labelledby="contact-page-heading">
        <Container>
          <div className={styles.headerContent}>
            <p className={styles.eyebrow}>Contact</p>
            <HeadingTag id="contact-page-heading" className={styles.pageHeading}>
              Get in <em>Touch</em>
            </HeadingTag>
            <p className={styles.availability}>{availabilityNote}</p>
            <p className={styles.intro}>{intro}</p>
            <p className={styles.location}>Darbhanga, Bihar · India</p>
          </div>
        </Container>
      </section>

      <section className={styles.mainSection} aria-label="Direct contact channels">
        <Container>
          <div className={styles.channelsGrid}>
            {emailChannel ? (
              <div className={styles.channelCard}>
                <div className={styles.cardTop}>
                  <span className={styles.iconBox}>
                    <MailIcon size={18} />
                  </span>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
                <h2 className={styles.channelTitle}>Email</h2>
                <p className={styles.channelDesc}>
                  Direct email for backend or full-stack roles and inquiries.
                </p>
                <a href={emailChannel.href} className={styles.channelAction}>
                  <span>{emailChannel.statusLabel}</span>
                  <ArrowRightIcon size={15} />
                </a>
              </div>
            ) : null}

            {githubChannel ? (
              <div className={styles.channelCard}>
                <div className={styles.cardTop}>
                  <span className={styles.iconBox}>
                    <GitHubIcon size={18} />
                  </span>
                </div>
                <h2 className={styles.channelTitle}>GitHub</h2>
                <p className={styles.channelDesc}>
                  View source repositories, commits, and ongoing code exploration.
                </p>
                <a
                  href={githubChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.channelAction}
                >
                  <span>github.com/Rishijha121003</span>
                  <ArrowRightIcon size={15} />
                </a>
              </div>
            ) : null}

            {linkedinChannel ? (
              <div className={styles.channelCard}>
                <div className={styles.cardTop}>
                  <span className={styles.iconBox}>
                    <LinkedInIcon size={18} />
                  </span>
                </div>
                <h2 className={styles.channelTitle}>LinkedIn</h2>
                <p className={styles.channelDesc}>
                  Connect professionally for opportunities and collaborations.
                </p>
                <a
                  href={linkedinChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.channelAction}
                >
                  <span>linkedin.com/in/rishijha121003</span>
                  <ArrowRightIcon size={15} />
                </a>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </div>
  );
}
