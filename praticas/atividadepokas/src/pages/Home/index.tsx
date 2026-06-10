import { PlayCircleIcon, StopCircleIcon } from 'lucide-react';
import { Container } from '../../components/Container';
import { Logo } from '../../components/Logo';
import { Menu } from '../../components/Menu';
import { CountDown } from '../../components/CountDown';
import { DefaultInput } from '../../components/DefaultInput';
import { Cycles } from '../../components/Cycles';
import { DefaultButton } from '../../components/DefaultButton';
import { Footer } from '../../components/Footer';
import { useAuthContext } from '../../context/auth/AuthContext';
import styles from './styles.module.css';

export function Home() {
  const { user, logout } = useAuthContext();

  return (
    <>
      {/* Barra de usuário */}
      <div className={styles.userBar}>
        <span className={styles.userGreeting}>
          Sessão ativa — <strong>{user?.username}</strong>
        </span>
        <button className={styles.logoutButton} onClick={logout} aria-label='Sair da conta'>
          Encerrar sessão
        </button>
      </div>

      {/* Cabeçalho editorial */}
      <div className={styles.mainHeader}>
        <div className={styles.headerTagline}>Método Pomodoro · Gestão de Tempo</div>
        <Container>
          <Logo />
        </Container>
        <div className={styles.headerIssue}>Sessão de Foco<br />Vol. I</div>
      </div>

      {/* Menu de navegação */}
      <Container>
        <Menu />
      </Container>

      {/* Conteúdo principal em grid */}
      <div className={styles.mainContent}>

        {/* Coluna timer */}
        <div className={styles.colTimer}>
          <CountDown />

          <div className={styles.progressWrap}>
            <div className={styles.progressBar}></div>
          </div>
          <div className={styles.progressLabel}>0% concluído</div>

          <form className='form' action='' style={{ marginTop: '3.2rem', width: '100%', maxWidth: '48rem' }}>
            <div className='formRow'>
              <DefaultInput
                labelText='Tarefa atual'
                id='taskInput'
                type='text'
                placeholder='No que você está trabalhando?'
              />
            </div>

            <div className='formRow'>
              <Cycles />
            </div>

            <div className='formRow' style={{ flexDirection: 'row', gap: '1.6rem' }}>
              <DefaultButton icon={<PlayCircleIcon />} color='green'>
                Iniciar
              </DefaultButton>
              <DefaultButton icon={<StopCircleIcon />} color='red'>
                Parar
              </DefaultButton>
            </div>
          </form>
        </div>

        {/* Divider */}
        <div className={styles.colDivider}></div>

        {/* Sidebar */}
        <div className={styles.colSidebar}>
          <div>
            <div className={styles.sidebarSectionTitle}>Sobre a Técnica</div>
            <div className={styles.sidebarQuote}>
              <blockquote>
                "Trabalhe com o tempo, não contra ele. Cada intervalo é uma oportunidade renovada de foco total."
              </blockquote>
              <cite>— Francesco Cirillo</cite>
            </div>
          </div>

          <div>
            <div className={styles.sidebarSectionTitle}>Ciclo Atual</div>
            <div className={styles.sidebarMeta}>
              <div>1 pomodoro = 25 min de foco</div>
              <div>Pausa curta a cada ciclo</div>
              <div>Pausa longa após 4 ciclos</div>
            </div>
          </div>
        </div>
      </div>

      <Container>
        <Footer />
      </Container>
    </>
  );
}
