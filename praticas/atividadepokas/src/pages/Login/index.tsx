import { LoginForm } from '../../components/LoginForm';
import styles from './styles.module.css';

export function Login() {
  return (
    <main className={styles.page} aria-label='Tela de login'>

      <div className={styles.masthead}>
        <div className={styles.mastheadLogo}>
          <div className={styles.mastheadName}>CHRONOS</div>
          <div className={styles.mastheadSub}>Técnica Pomodoro · Foco &amp; Produtividade</div>
        </div>
        <div className={styles.mastheadDate}>
          <div>Edição Pessoal</div>
          <div>Acesso Seguro</div>
        </div>
      </div>

      <div className={styles.body}>

        <div className={styles.decoLeft}>
          <div className={styles.decoHeadline}>FOCO<br />TOTAL</div>
          <div className={styles.decoRule}></div>
          <p className={styles.decoText}>
            Trabalho profundo em blocos cronometrados. A disciplina que transforma intenção em resultado.
          </p>
          <div className={styles.decoTimeBlock}>
            <div className={styles.decoTimeNumber}>25:00</div>
            <div className={styles.decoTimeLabel}>Duração padrão</div>
          </div>
        </div>

        <div className={styles.card} role='region' aria-label='Formulário de autenticação'>
          <div className={styles.cardHeader}>
            <div className={styles.cardEyebrow}>Acesso à Sessão</div>
            <h2 className={styles.cardTitle}>Bem-vindo de volta</h2>
            <p className={styles.cardSubtitle}>Entre para continuar sua sessão de foco</p>
          </div>
          <LoginForm />
        </div>

        <div></div>
      </div>

      <footer className={styles.footer}>
        <p className={styles.footerText}>Chronos Pomodoro · Foco e produtividade</p>
      </footer>
    </main>
  );
}
