import { Container } from '@/components/ui/Container';
import { PROJECT_RECORDS, SKILLS_PAGE_DATA } from '@/data/portfolio';
import styles from './HomeTechnologies.module.css';

interface TechCategoryRow {
  label: 'Languages' | 'Backend' | 'Frontend' | 'Databases' | 'Tools';
  items: readonly string[];
}

const CATEGORY_ORDER: readonly TechCategoryRow['label'][] = [
  'Languages',
  'Backend',
  'Frontend',
  'Databases',
  'Tools',
];

function classifyTechnology(tech: string): TechCategoryRow['label'] {
  const t = tech.toLowerCase();
  if (['python', 'java', 'sql', 'javascript', 'typescript'].includes(t)) {
    return 'Languages';
  }
  if (
    [
      'fastapi',
      'flask',
      'django',
      'spring boot',
      'rest api',
      'rest apis',
      'rest api development',
      'jwt cookie authentication',
    ].includes(t)
  ) {
    return 'Backend';
  }
  if (['html', 'css', 'html & css', 'vanilla javascript', 'jinja2'].includes(t)) {
    return 'Frontend';
  }
  if (
    [
      'postgresql',
      'sqlite',
      'postgresql / sqlite',
      'sqlalchemy',
      'sqlalchemy 2.0',
      'alembic',
      'mongodb',
    ].includes(t)
  ) {
    return 'Databases';
  }
  return 'Tools';
}

function normalizeDisplayName(raw: string): string[] {
  switch (raw) {
    case 'PostgreSQL / SQLite':
      return ['PostgreSQL', 'SQLite'];
    case 'Git & GitHub':
      return ['Git', 'GitHub'];
    case 'REST API Development':
      return ['REST APIs'];
    case 'SQLAlchemy 2.0':
      return ['SQLAlchemy'];
    case 'Vanilla JavaScript':
      return ['JavaScript'];
    case 'HTML & CSS':
      return ['HTML', 'CSS'];
    case 'Separate Frontend Repo':
      return [];
    default:
      return [raw];
  }
}

function buildCategoryRows(): readonly TechCategoryRow[] {
  const buckets = new Map<TechCategoryRow['label'], Set<string>>(
    CATEGORY_ORDER.map((label) => [label, new Set<string>()])
  );

  // Pull verified technologies from both SKILLS_PAGE_DATA and PROJECT_RECORDS
  const allRawItems: string[] = [
    ...SKILLS_PAGE_DATA.categories.flatMap((c) => c.items.map((i) => i.name)),
    ...PROJECT_RECORDS.flatMap((p) => p.technologies),
  ];

  for (const raw of allRawItems) {
    const category = classifyTechnology(raw);
    const names = normalizeDisplayName(raw);
    for (const name of names) {
      buckets.get(category)!.add(name);
    }
  }

  return CATEGORY_ORDER.map((label) => ({
    label,
    items: Array.from(buckets.get(label)!),
  }));
}

const TECH_ROWS = buildCategoryRows();

export function HomeTechnologies() {
  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="home-skills-heading"
    >
      {/* Decorative Background Geometry */}
      <div className={styles.decorLayer} aria-hidden="true">
        <span className={styles.circleTopRight} />
        <span className={styles.circleBottomRight} />
        <span className={styles.verticalRule} />
        <svg
          className={styles.sparkle}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="currentColor"
        >
          <path d="M16 0 C17.5 11.5 20.5 14.5 32 16 C20.5 17.5 17.5 20.5 16 32 C14.5 20.5 11.5 17.5 0 16 C11.5 14.5 14.5 11.5 16 0 Z" />
        </svg>
      </div>

      <Container>
        <div className={styles.posterInner}>
          <div className={styles.topMetaRow}>
            <div className={styles.eyebrowGroup}>
              <span className={styles.eyebrow}>TECHNOLOGIES</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <span className={styles.sectionCounter}>01 / 06</span>
          </div>

          <header className={styles.header}>
            <h2 id="home-skills-heading" className={styles.heading}>
              Skills &amp;
              <br />
              <span className={styles.headingAccent}>Technologies</span>
            </h2>
            <p className={styles.subtitle}>
              Tools and technologies I work with across projects and my learning
              journey.
            </p>
          </header>

          <div className={styles.rowsList} role="list" aria-label="Technology categories">
            {TECH_ROWS.map((row) => (
              <div key={row.label} className={styles.categoryRow} role="listitem">
                <span className={styles.categoryPill}>{row.label}</span>
                <span className={styles.rowArrow} aria-hidden="true">
                  &gt;
                </span>
                <ul className={styles.techItems} aria-label={`${row.label} technologies`}>
                  {row.items.map((tech, idx) => (
                    <li key={tech} className={styles.techItem}>
                      <span>{tech}</span>
                      {idx < row.items.length - 1 ? (
                        <span className={styles.pipe} aria-hidden="true">
                          |
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
