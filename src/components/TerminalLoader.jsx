/*
 * From Uiverse.io by jeremyssocial - https://uiverse.io/jeremyssocial/ugly-bullfrog-62
 * MIT License, Copyright (c) jeremyssocial (nr.bln)
 */
import styles from './TerminalLoader.module.css';

export default function TerminalLoader({ title = 'Status', text = 'Loading...' }) {
  return (
    <div className={styles.terminalLoader} role="status" aria-live="polite">
      <div className={styles.terminalHeader}>
        <div className={styles.terminalTitle}>{title}</div>
        <div className={styles.terminalControls} aria-hidden="true">
          <div className={`${styles.control} ${styles.close}`}></div>
          <div className={`${styles.control} ${styles.minimize}`}></div>
          <div className={`${styles.control} ${styles.maximize}`}></div>
        </div>
      </div>
      <div className={styles.text}>{text}</div>
    </div>
  );
}
