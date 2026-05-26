import styles from './styles.module.css';

type LoginActionsProps = {
  onRegisterClick: () => void;
  onRecoverClick: () => void;
  isSubmitting: boolean;
};

export function LoginActions({
  onRegisterClick,
  onRecoverClick,
  isSubmitting,
}: LoginActionsProps) {
  return (
    <div className={styles.actions}>
      <button type='submit' className={styles.submitBtn} disabled={isSubmitting}>
        {isSubmitting ? 'Verificando...' : 'Iniciar Sessão →'}
      </button>
      <div className={styles.secondaryRow}>
        <button type='button' className={styles.textBtn} onClick={onRegisterClick}>
          Criar conta
        </button>
        <button type='button' className={styles.textBtn} onClick={onRecoverClick}>
          Esqueci a senha
        </button>
      </div>
    </div>
  );
}
