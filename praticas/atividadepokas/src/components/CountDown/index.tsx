import styles from './styles.module.css';

export function CountDown() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>Tempo restante</div>
      <div className={styles.container}>25:00</div>
      <div className={styles.phase}>
        <span className={styles.phaseDot}></span>
        Sessão de Trabalho
      </div>
    </div>
  );
}
