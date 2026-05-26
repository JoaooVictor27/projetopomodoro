import styles from './styles.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <a href=''>Entenda a técnica pomodoro</a>
      <span className={styles.copy}>
        Chronos Pomodoro &copy; {new Date().getFullYear()} — Feito com disciplina
      </span>
    </footer>
  );
}
