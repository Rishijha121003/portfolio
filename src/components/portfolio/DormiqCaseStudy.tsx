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
 * Magazine Dossier & Technical Spec Sheet for DormiQ (/projects/dormiq).
 */
export function DormiqCaseStudy({
  embedded = false,
  onBackToProjects,
}: DormiqCaseStudyProps) {
  const dormiq = PROJECT_RECORDS[0]!;
  const nextProject = PROJECT_RECORDS[1] ?? PROJECT_RECORDS[0]!;
  const HeadingTag = embedded ? 'h2' : 'h1';
  const SectionHeadingTag = embedded ? 'h3' : 'h2';

  const content = (
    <>
      {/* 1. Top Action Bar */}
      <div className={styles.topBar}>
        {onBackToProjects ? (
          <button
            type="button"
            className={styles.backLink}
            onClick={onBackToProjects}
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Selected Projects</span>
          </button>
        ) : (
          <Link href="/#projects" className={styles.backLink}>
            <span aria-hidden="true">&larr;</span>
            <span>Back to Selected Projects</span>
          </Link>
        )}

        <span className={styles.statusTag}>
          {`CASE STUDY ${DORMIQ_CASE_STUDY.index} // ${dormiq.status.toUpperCase()}`}
        </span>
      </div>

      {/* 2. Editorial Dossier Header */}
      <header className={styles.dossierHeader}>
        <div className={styles.titleBackdropWrap}>
          <span className={styles.bgIndexNumeral} aria-hidden="true">
            {DORMIQ_CASE_STUDY.index}
          </span>
          <div className={styles.titleBlock}>
            <HeadingTag className={styles.title}>
              {DORMIQ_CASE_STUDY.title}
            </HeadingTag>
            <p className={styles.subtitle}>
              {dormiq.projectType
                ? `${dormiq.category} · ${dormiq.projectType}`
                : DORMIQ_CASE_STUDY.subtitle}
            </p>
          </div>
        </div>

        {dormiq.githubUrl || dormiq.liveUrl ? (
          <div className={styles.externalLinks}>
            {dormiq.githubUrl ? (
              <a
                href={dormiq.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                GitHub Repository &#8599;
              </a>
            ) : null}
            {dormiq.liveUrl ? (
              <a
                href={dormiq.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                Live Demo &#8599;
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* Horizontal Specification Strip */}
      <div className={styles.specStrip} aria-label="DormiQ specifications">
        <div className={styles.specCell}>
          <span className={styles.specLabel}>TECH STACK</span>
          <ul className={styles.pillList} aria-label="DormiQ technology stack">
            {dormiq.technologies.map((tech) => (
              <li key={tech} className={styles.specPill}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.specCell}>
          <span className={styles.specLabel}>PROJECT TYPE / SCOPE</span>
          <span className={styles.specValue}>
            {dormiq.origin ?? dormiq.projectType ?? dormiq.category}
          </span>
        </div>

        <div className={styles.specCell}>
          <span className={styles.specLabel}>STATUS</span>
          <span className={styles.specValue}>{dormiq.statusTag}</span>
        </div>
      </div>

      {/* 3. Two-Column Spec Grid (Media Left + Numbered Editorial Rows Right) */}
      <div className={styles.dossierGrid}>
        <div className={styles.mediaCol}>
          <div className={styles.thumbWrap}>
            <Image
              src={DORMIQ_CASE_STUDY.coverImage.src}
              alt={DORMIQ_CASE_STUDY.coverImage.alt}
              width={DORMIQ_CASE_STUDY.coverImage.width}
              height={DORMIQ_CASE_STUDY.coverImage.height}
              sizes="(max-width: 860px) 100vw, 420px"
              priority
              className={styles.thumbImage}
            />
          </div>
          <span className={styles.mediaCaption}>
            {`FIG. ${DORMIQ_CASE_STUDY.index} — ${DORMIQ_CASE_STUDY.title.toUpperCase()}`}
          </span>
        </div>

        <div className={styles.rowsCol}>
          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>01</span>
              <SectionHeadingTag className={styles.rowHeading}>
                Overview
              </SectionHeadingTag>
            </div>
            <p className={styles.rowBody}>{dormiq.overview}</p>
          </article>

          {DORMIQ_CASE_STUDY.sections.map((section, idx) => (
            <article key={section.code} className={styles.editorialRow}>
              <div className={styles.rowHeader}>
                <span className={styles.rowNumber}>{`0${idx + 2}`}</span>
                <SectionHeadingTag className={styles.rowHeading}>
                  {section.title}
                </SectionHeadingTag>
              </div>
              <p className={styles.rowBody}>{section.body}</p>
            </article>
          ))}

          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>
                {`0${DORMIQ_CASE_STUDY.sections.length + 2}`}
              </span>
              <SectionHeadingTag className={styles.rowHeading}>
                {dormiq.featuresHeading}
              </SectionHeadingTag>
            </div>
            <ul className={styles.twoColList}>
              {dormiq.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      {/* 4. Sequential Next Project Switcher */}
      {!embedded ? (
        <Link href={nextProject.detailRoute} className={styles.nextProjectBar}>
          <div className={styles.nextProjectLeft}>
            <span className={styles.nextProjectEyebrow}>
              NEXT PROJECT &rarr;
            </span>
            <div className={styles.nextProjectMeta}>
              <span className={styles.nextProjectIndex}>
                {nextProject.index}
              </span>
              <div>
                <h3 className={styles.nextProjectTitle}>
                  {nextProject.title}
                </h3>
                <span className={styles.nextProjectCategory}>
                  {nextProject.category}
                </span>
              </div>
            </div>
          </div>
          <span className={styles.nextProjectArrow} aria-hidden="true">
            &rarr;
          </span>
        </Link>
      ) : null}
    </>
  );

  if (embedded) {
    return <div className={styles.embeddedWrap}>{content}</div>;
  }

  return (
    <div className={styles.page}>
      <Container>{content}</Container>
    </div>
  );
}
