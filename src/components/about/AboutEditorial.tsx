import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@/components/ui/EditorialIcons';
import { ABOUT_PAGE_DATA, SITE_IDENTITY } from '@/data/portfolio';
import styles from './AboutEditorial.module.css';

interface AboutEditorialProps {
  embedded?: boolean;
}

export function AboutEditorial({ embedded = false }: AboutEditorialProps = {}) {
  const {
    workspaceImage,
    workspaceCaption,
    personBehindCode,
    howItStarted,
    beyondTechnology,
    whereHeading,
    beliefSection,
  } = ABOUT_PAGE_DATA;

  const PageHeadingTag = embedded ? 'h2' : 'h1';
  const SectionHeadingTag = embedded ? 'h3' : 'h2';

  return (
    <div className={embedded ? styles.embeddedRoot : styles.pageWrapper}>
      {/* Page Header */}
      <section className={styles.headerSection} aria-labelledby="about-page-heading">
        <Container>
          <div className={styles.headerContent}>
            <p className={styles.eyebrow}>Biography &amp; Background</p>
            <PageHeadingTag id="about-page-heading" className={styles.pageHeading}>
              About {SITE_IDENTITY.fullName}
            </PageHeadingTag>
            <p className={styles.subtitle}>
              B.Tech Computer Science Engineering student at Sandip University
              (4th Year), Darbhanga, Bihar — focused on backend development with
              Python, FastAPI, Flask, and PostgreSQL.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection} aria-label="Personal story and timeline">
        <Container>
          <div className={styles.flow}>
            {/* 1. Person Behind the Code + Workspace */}
            <div className={styles.splitGrid}>
              <article className={styles.card} aria-labelledby={personBehindCode.id}>
                <p className={styles.sectionMeta}>{personBehindCode.index} · Origin</p>
                <SectionHeadingTag id={personBehindCode.id} className={styles.sectionHeading}>
                  {personBehindCode.heading}
                </SectionHeadingTag>
                <div className={styles.proseGroup}>
                  {personBehindCode.paragraphs.map((text) => (
                    <p key={text} className={styles.proseParagraph}>
                      {text}
                    </p>
                  ))}
                </div>
              </article>

              <figure className={styles.mediaCard}>
                <div className={styles.imageWrap}>
                  <Image
                    src={workspaceImage.src}
                    alt={workspaceImage.alt}
                    width={workspaceImage.width}
                    height={workspaceImage.height}
                    sizes="(max-width: 860px) 100vw, 440px"
                    className={styles.workspaceImg}
                  />
                </div>
                <figcaption className={styles.mediaCaption}>{workspaceCaption}</figcaption>
              </figure>
            </div>

            {/* 2. How It Started + Academic Progression */}
            <article className={styles.card} aria-labelledby={howItStarted.id}>
              <p className={styles.sectionMeta}>{howItStarted.index} · Progression</p>
              <SectionHeadingTag id={howItStarted.id} className={styles.sectionHeading}>
                {howItStarted.heading}
              </SectionHeadingTag>

              <div className={styles.proseGroup}>
                {howItStarted.paragraphs.map((text) => (
                  <p key={text} className={styles.proseParagraph}>
                    {text}
                  </p>
                ))}
              </div>

              <ol className={styles.timelineGrid}>
                {howItStarted.timeline.map((item) => (
                  <li key={item.step} className={styles.timelineItem}>
                    <span className={styles.timelineStep}>{item.step}</span>
                    <h3 className={styles.timelineStage}>{item.stage}</h3>
                    <p className={styles.timelineSummary}>{item.summary}</p>
                  </li>
                ))}
              </ol>
            </article>

            {/* 3. Beyond Technology & Where I'm Heading */}
            <div className={styles.twoColGrid}>
              <article className={styles.card} aria-labelledby={beyondTechnology.id}>
                <p className={styles.sectionMeta}>{beyondTechnology.index} · Interests</p>
                <SectionHeadingTag id={beyondTechnology.id} className={styles.sectionHeading}>
                  {beyondTechnology.heading}
                </SectionHeadingTag>
                <div className={styles.proseGroup}>
                  {beyondTechnology.paragraphs.map((text) => (
                    <p key={text} className={styles.proseParagraph}>
                      {text}
                    </p>
                  ))}
                </div>
                <div className={styles.tagRow} aria-label="Personal interests">
                  {beyondTechnology.hobbies.map((hobby) => (
                    <span key={hobby} className={styles.tag}>
                      {hobby}
                    </span>
                  ))}
                </div>
              </article>

              <article className={styles.card} aria-labelledby={whereHeading.id}>
                <p className={styles.sectionMeta}>{whereHeading.index} · Direction</p>
                <SectionHeadingTag id={whereHeading.id} className={styles.sectionHeading}>
                  {whereHeading.heading}
                </SectionHeadingTag>
                <div className={styles.proseGroup}>
                  {whereHeading.paragraphs.map((text) => (
                    <p key={text} className={styles.proseParagraph}>
                      {text}
                    </p>
                  ))}
                </div>
              </article>
            </div>

            {/* 4. Belief / Principle */}
            <article className={styles.principleCard} aria-labelledby={beliefSection.id}>
              <p className={styles.sectionMeta}>{beliefSection.index} · Approach</p>
              <SectionHeadingTag id={beliefSection.id} className={styles.sectionHeading}>
                {beliefSection.heading}
              </SectionHeadingTag>
              <div className={styles.proseGroup}>
                {beliefSection.leadParagraphs.map((text) => (
                  <p key={text} className={styles.proseParagraph}>
                    {text}
                  </p>
                ))}
              </div>
              <blockquote className={styles.quote}>
                &ldquo;{beliefSection.quote}&rdquo;
              </blockquote>
              <p className={styles.proseParagraph}>{beliefSection.supportingText}</p>
            </article>

            {/* Bottom Navigation */}
            <div className={styles.ctaBar}>
              <div>
                <h3 className={styles.ctaTitle}>Continue Exploring</h3>
                <p className={styles.ctaSubtitle}>
                  Review my projects, academic journey, or get in touch directly.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <Link href="/projects" className="btn-primary">
                  <span>View Projects</span>
                  <ArrowRightIcon size={15} />
                </Link>
                <Link href="/journey" className="btn-secondary">
                  <span>View Journey</span>
                </Link>
                <Link href="/contact" className="btn-secondary">
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
