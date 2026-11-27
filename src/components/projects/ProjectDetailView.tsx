import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { getProjectBySlug, PROJECT_RECORDS } from '@/data/portfolio';
import type { ProjectSlug } from '@/types/portfolio';
import styles from '@/components/portfolio/DormiqCaseStudy.module.css';

interface ProjectDetailViewProps {
  slug: ProjectSlug;
  embedded?: boolean;
  onBackToProjects?: () => void;
}

/**
 * Magazine Dossier & Technical Spec Sheet for AssignFlow, Finora, Grively, and Blog Project.
 */
export function ProjectDetailView({
  slug,
  embedded = false,
  onBackToProjects,
}: ProjectDetailViewProps) {
  const project = getProjectBySlug(slug);
  if (!project) return null;

  const currentIdx = PROJECT_RECORDS.findIndex((p) => p.slug === slug);
  const nextProject =
    PROJECT_RECORDS[(currentIdx + 1) % PROJECT_RECORDS.length] ??
    PROJECT_RECORDS[0]!;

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
          {`CASE STUDY ${project.index} // ${project.status.toUpperCase()}`}
        </span>
      </div>

      {/* 2. Editorial Dossier Header */}
      <header className={styles.dossierHeader}>
        <div className={styles.titleBackdropWrap}>
          <span className={styles.bgIndexNumeral} aria-hidden="true">
            {project.index}
          </span>
          <div className={styles.titleBlock}>
            <HeadingTag className={styles.title}>{project.title}</HeadingTag>
            <p className={styles.subtitle}>
              {project.projectType
                ? `${project.category} · ${project.projectType}`
                : project.category}
            </p>
          </div>
        </div>

        {project.githubUrl || project.liveUrl ? (
          <div className={styles.externalLinks}>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                GitHub Repository &#8599;
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                Live Demo &#8599;
              </a>
            ) : null}
          </div>
        ) : project.linksOmittedReason ? (
          <p className={styles.linksOmitted}>{project.linksOmittedReason}</p>
        ) : null}
      </header>

      {/* Horizontal Specification Strip */}
      <div className={styles.specStrip} aria-label="Project specifications">
        <div className={styles.specCell}>
          <span className={styles.specLabel}>TECH STACK</span>
          {project.technologies.length > 0 ? (
            <ul
              className={styles.pillList}
              aria-label={`${project.title} technologies`}
            >
              {project.technologies.map((tech) => (
                <li key={tech} className={styles.specPill}>
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <span className={styles.specValue}>
              {project.technologiesNote ?? 'In planning'}
            </span>
          )}
        </div>

        <div className={styles.specCell}>
          <span className={styles.specLabel}>PROJECT TYPE / SCOPE</span>
          <span className={styles.specValue}>
            {project.origin ?? project.projectType ?? project.category}
          </span>
        </div>

        <div className={styles.specCell}>
          <span className={styles.specLabel}>STATUS</span>
          <span className={styles.specValue}>{project.statusTag}</span>
        </div>
      </div>

      {/* 3. Two-Column Spec Grid (Media Left + Numbered Editorial Rows Right) */}
      <div className={styles.dossierGrid}>
        {project.image ? (
          <div className={styles.mediaCol}>
            <div className={styles.thumbWrap}>
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                sizes="(max-width: 860px) 100vw, 420px"
                priority
                className={styles.thumbImage}
              />
            </div>
            <span className={styles.mediaCaption}>
              {`FIG. ${project.index} — ${project.title.toUpperCase()}`}
            </span>
          </div>
        ) : null}

        <div className={styles.rowsCol}>
          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>01</span>
              <SectionHeadingTag className={styles.rowHeading}>
                Overview
              </SectionHeadingTag>
            </div>
            <p className={styles.rowBody}>{project.overview}</p>
            {project.technologiesNote ? (
              <p className={styles.rowNote}>{project.technologiesNote}</p>
            ) : null}
          </article>

          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>02</span>
              <SectionHeadingTag className={styles.rowHeading}>
                Problem Statement
              </SectionHeadingTag>
            </div>
            <p className={styles.rowBody}>{project.problemOrPurpose}</p>
          </article>

          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>03</span>
              <SectionHeadingTag className={styles.rowHeading}>
                {project.featuresHeading}
              </SectionHeadingTag>
            </div>
            <ul className={styles.twoColList}>
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </article>

          <article className={styles.editorialRow}>
            <div className={styles.rowHeader}>
              <span className={styles.rowNumber}>04</span>
              <SectionHeadingTag className={styles.rowHeading}>
                My Role &amp; Development
              </SectionHeadingTag>
            </div>
            <p className={styles.rowBody}>{project.contribution}</p>
            <ul className={styles.editorialList}>
              {project.contributionBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          {project.plannedVersions && project.plannedVersions.length > 0 ? (
            <article className={styles.editorialRow}>
              <div className={styles.rowHeader}>
                <span className={styles.rowNumber}>05</span>
                <SectionHeadingTag className={styles.rowHeading}>
                  Completed vs. Planned Versions
                </SectionHeadingTag>
              </div>
              <div className={styles.subSectionStack}>
                {project.plannedVersions.map((track) => (
                  <div key={track.version} className={styles.subBlock}>
                    <span className={styles.subBlockTitle}>
                      {`${track.version} · ${track.stage}`}
                    </span>
                    <ul className={styles.editorialList}>
                      {track.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ) : null}

          {project.technicalHighlights &&
          project.technicalHighlights.length > 0 ? (
            <article className={styles.editorialRow}>
              <div className={styles.rowHeader}>
                <span className={styles.rowNumber}>05</span>
                <SectionHeadingTag className={styles.rowHeading}>
                  Implementation &amp; Engineering Notes
                </SectionHeadingTag>
              </div>
              <ul className={styles.editorialList}>
                {project.technicalHighlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ) : null}

          {project.architectureNotes && project.architectureNotes.length > 0 ? (
            <article className={styles.editorialRow}>
              <div className={styles.rowHeader}>
                <span className={styles.rowNumber}>05</span>
                <SectionHeadingTag className={styles.rowHeading}>
                  Repository &amp; System Structure
                </SectionHeadingTag>
              </div>
              <ul className={styles.editorialList}>
                {project.architectureNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
          ) : null}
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
