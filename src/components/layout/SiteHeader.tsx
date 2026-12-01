import Link from 'next/link';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Archivo Galáctico, ir al inicio">
          <span className={styles.logo} aria-hidden="true">
            ✦
          </span>
          Archivo Galáctico
        </Link>
        <p className={styles.tagline}>Archivo de personajes de Star Wars</p>
      </div>
    </header>
  );
}
