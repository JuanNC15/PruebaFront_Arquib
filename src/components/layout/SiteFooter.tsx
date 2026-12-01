import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>
        Datos de{' '}
        <a href="https://swapi-graphql.netlify.app/graphql" target="_blank" rel="noreferrer">
          SWAPI GraphQL
        </a>
        . Proyecto de fans, sin relación con Lucasfilm.
      </p>
    </footer>
  );
}
