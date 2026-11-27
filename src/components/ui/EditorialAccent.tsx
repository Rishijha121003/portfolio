import styles from './EditorialAccent.module.css';

interface SectionEdgeAccentProps {
  side: 'left' | 'right';
}

export function SectionEdgeAccent({ side }: SectionEdgeAccentProps) {
  const isLeft = side === 'left';

  return (
    <div
      className={`${styles.decorLayer} ${isLeft ? styles.sideLeft : styles.sideRight}`}
      aria-hidden="true"
    >
      <span className={styles.circle} />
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
  );
}
