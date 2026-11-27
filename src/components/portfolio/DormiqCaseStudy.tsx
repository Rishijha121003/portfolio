import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { DORMIQ_CASE_STUDY, PROJECT_RECORDS } from '@/data/portfolio';
import styles from './DormiqCaseStudy.module.css';

interface DormiqCaseStudyProps {
  embedded?: boolean;
  onBackToProjects?: () => void;
}

/**
 * Shared DormiQ case study dossier rendered on /projects/dormiq.
 */
export function DormiqCaseStudy({
  embedded = false,
  onBackToProjects,
}: DormiqCaseStudyProps) {
  const dormiq = PROJECT_RECORDS[0]!;
  const HeadingTag = embedded ? 'h2' : 'h1';
  const SectionHeadingTag = embedded ? 'h3' : 'h2';

  const headerContent = (
    <>
      <div className={styles.topBar}>
        {onBackToProjects ? (
          <button
            type="button"
            className={styles.backLink}
            onClick={onBackToProjects}
          >
            <span aria-hidden="true">←</span>
            <span>Back to Projects</span>
          </button>
        ) : (
          <Link href="/projects" className={styles.backLink}>
            <span aria-hidden="true">←</span>
            <span>Back to Projects</span>
          </Link>
        )}

        <span className={styles.statusPill}>
          {dormiq.recognition ?? `${dormiq.status} · Case Study ${DORMIQ_CASE_STUDY.index}`}
        </span>
      </div>

      <div className={styles.heroGrid}>
        <div className={styles.heroMain}>
          <div className={styles.eyebrowRow}>
            <span>{`${DORMIQ_CASE_STUDY.index} · ${dormiq.category}`}</span>
            {dormiq.projectType ? <span>{dormiq.projectType}</span> : null}
          </div>
          <HeadingTag className={styles.title}>{DORMIQ_CASE_STUDY.title}</HeadingTag>
          <p className={styles.subtitle}>{DORMIQ_CASE_STUDY.subtitle}</p>
          <p className={styles.summary}>{dormiq.overview}</p>

          <ul className={styles.pillList} aria-label="DormiQ technology stack">
            {dormiq.technologies.map((tech) => (
              <li key={tech} className={styles.specPill}>
                {tech}
              </li>
            ))}
          </ul>

          {dormiq.githubUrl || dormiq.liveUrl ? (
            <div className={styles.externalLinks}>
              {dormiq.githubUrl ? (
                <a
                  href={dormiq.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  GitHub Repository ↗
                </a>
              ) : null}
              {dormiq.liveUrl ? (
                <a
                  href={dormiq.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  Live Demo ↗
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className={styles.thumbWrap}>
          <Image
            src={DORMIQ_CASE_STUDY.coverImage.src}
            alt={DORMIQ_CASE_STUDY.coverImage.alt}
            width={DORMIQ_CASE_STUDY.coverImage.width}
            height={DORMIQ_CASE_STUDY.coverImage.height}
            sizes="(max-width: 780px) 100vw, 320px"
            priority
            className={styles.thumbImage}
          />
        </div>
      </div>
    </>
  );

  const bodyContent = (
    <div className={styles.caseBodyStack}>
      <div className={styles.sectionsGrid}>
        {DORMIQ_CASE_STUDY.sections.map((section) => (
          <article key={section.code} className={styles.sectionCard}>
            <span className={styles.sectionCode}>{section.code}</span>
            <SectionHeadingTag className={styles.sectionHeading}>
              {section.title}
            </SectionHeadingTag>
            <p className={styles.sectionBody}>{section.body}</p>
          </article>
        ))}
      </div>

      <article className={styles.sectionCard}>
        <span className={styles.sectionCode}>08 · Verified Feature Checklist</span>
        <SectionHeadingTag className={styles.sectionHeading}>
          {dormiq.featuresHeading}
        </SectionHeadingTag>
        <ul className={styles.featureGrid}>
          {dormiq.features.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
      </article>
    </div>
  );

  if (embedded) {
    return (
      <div className={styles.embeddedWrap}>
        {headerContent}
        {bodyContent}
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.headerSection} aria-label="DormiQ Case Study Header">
        <Container>{headerContent}</Container>
      </section>
      <section className={styles.bodySection} aria-label="DormiQ Case Study Details">
        <Container>{bodyContent}</Container>
      </section>
    </div>
  );
}
