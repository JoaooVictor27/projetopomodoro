import { HistoryIcon, HouseIcon, SettingsIcon } from 'lucide-react';
import styles from './styles.module.css';

export function Menu() {
  return (
    <nav className={styles.menu}>
      <span className={styles.navLabel}>Navegar:</span>
      <a className={styles.menuLink} href='#'>
        <HouseIcon />
        Timer
      </a>
      <a className={styles.menuLink} href='#'>
        <HistoryIcon />
        Histórico
      </a>
      <a className={styles.menuLink} href='#'>
        <SettingsIcon />
        Ajustes
      </a>
    </nav>
  );
}
