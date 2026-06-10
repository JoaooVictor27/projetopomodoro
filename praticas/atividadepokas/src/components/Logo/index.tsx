import styles from './styles.module.css';

export function Logo() {
  return (
    <div className={styles.logo}>
      <a className={styles.logoLink} href='#'>
        <span className={styles.eyebrow}>◆ Cronômetro ◆</span>
        <span className={styles.name}>CHRONOS</span>
        <span className={styles.sub}>Pomodoro Timer</span>
      </a>
    </div>
  );
}
