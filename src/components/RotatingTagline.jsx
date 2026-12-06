/*
 * From Uiverse.io by kennyotsu - https://uiverse.io/kennyotsu/fresh-lizard-20
 * MIT License, Copyright (c) kennyotsu (kotsu)
 */
import styles from './RotatingTagline.module.css';

const DEFAULT_WORDS = ['Convert.', 'Rank.', 'Scale.', 'Perform.', 'Convert.'];

export default function RotatingTagline({
  prefix = 'Digital Growth, Built to',
  words = DEFAULT_WORDS,
  compact = false,
}) {
  return (
    <div className={`${styles.card} ${compact ? styles.cardCompact : ''}`}>
      <h1 className={styles.loader}>
        <span className={styles.prefix}>{prefix}</span>
        <span className={styles.words} aria-live="polite">
          {words.map((word, index) => (
            <span className={styles.word} key={`${word}-${index}`}>
              {word}
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}
