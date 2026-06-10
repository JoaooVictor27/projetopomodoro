import styles from './styles.module.css';

export function Cycles() {
  return (
    <div className={styles.cycles}>
      <div className={styles.sectionTitle}>Ciclos da Sessão</div>

      <div className={styles.cycleDots}>
        <span className={`${styles.cycleDot} ${styles.workTime}`} title='Trabalho'></span>
        <span className={`${styles.cycleDot} ${styles.shortBreakTime}`} title='Pausa curta'></span>
        <span className={`${styles.cycleDot} ${styles.workTime}`} title='Trabalho'></span>
        <span className={`${styles.cycleDot} ${styles.shortBreakTime}`} title='Pausa curta'></span>
        <span className={`${styles.cycleDot} ${styles.workTime}`} title='Trabalho'></span>
        <span className={`${styles.cycleDot} ${styles.shortBreakTime}`} title='Pausa curta'></span>
        <span className={`${styles.cycleDot} ${styles.workTime}`} title='Trabalho'></span>
        <span className={`${styles.cycleDot} ${styles.longBreakTime}`} title='Pausa longa'></span>
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={styles.legendSwatch} style={{ background: 'var(--clay)' }}></div>
          Trabalho (25 min)
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendSwatch} style={{ background: 'var(--sage)' }}></div>
          Pausa curta (5 min)
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendSwatch} style={{ background: 'var(--charcoal)' }}></div>
          Pausa longa (15 min)
        </div>
      </div>
    </div>
  );
}
